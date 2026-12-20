/**
 * mr.teechnology — Revision-Based 3-Layer Persistence Engine (storage.js)
 * Works seamlessly across http(s) and file:/// (including Firefox isolated origins)
 * Layers: localStorage + sessionStorage + window.name (MRTECH_STATE_V3:)
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  var WINDOW_NAME_PREFIX = 'MRTECH_STATE_V3:';
  var ORIGIN_PROBE_KEY = 'store_origin_probe';
  var SESSION_PROBE_KEY = 'mrtech_session_origin_seen';
  var SCHEMA_VERSION = 3;

  var KEYS = {
    PRODUCTS: 'store_products',
    CART_STATE: 'store_cart_state',
    WISHLIST: 'store_wishlist',
    DEMO_ACCOUNTS: 'store_demo_accounts',
    DEMO_USER: 'store_demo_user',
    DEMO_SESSION: 'store_demo_session',
    DEMO_ORDERS: 'store_demo_orders',
    COUPON: 'store_coupon',
    SETTINGS: 'store_settings'
  };

  var maxSeenRev = 0;

  function safeParse(raw) {
    if (!raw || typeof raw !== 'string') return null;
    try {
      return JSON.parse(raw);
    } catch (e) {
      return null;
    }
  }

  function safeStringify(obj) {
    try {
      return JSON.stringify(obj);
    } catch (e) {
      return null;
    }
  }

  function isValidEnvelope(env) {
    return (
      env &&
      typeof env === 'object' &&
      env.__v === SCHEMA_VERSION &&
      typeof env.rev === 'number' &&
      !isNaN(env.rev)
    );
  }

  function readWindowNameMap() {
    try {
      var raw = global.name || '';
      if (raw.indexOf(WINDOW_NAME_PREFIX) !== 0) return {};
      var parsed = safeParse(raw.slice(WINDOW_NAME_PREFIX.length));
      return parsed && typeof parsed === 'object' ? parsed : {};
    } catch (e) {
      return {};
    }
  }

  function writeWindowNameMap(map) {
    try {
      var serialized = safeStringify(map);
      if (serialized !== null) {
        global.name = WINDOW_NAME_PREFIX + serialized;
      }
    } catch (e) {
      // Ignore quota/security restrictions
    }
  }

  function readLayer(storageObj, key) {
    try {
      if (!storageObj) return null;
      var env = safeParse(storageObj.getItem(key));
      return isValidEnvelope(env) ? env : null;
    } catch (e) {
      return null;
    }
  }

  function writeLayer(storageObj, key, env) {
    try {
      if (!storageObj) return;
      var serialized = safeStringify(env);
      if (serialized !== null) {
        storageObj.setItem(key, serialized);
      }
    } catch (e) {
      // QuotaExceededError or SecurityError
    }
  }

  function scanHighestRev() {
    var highest = maxSeenRev;
    var wnMap = readWindowNameMap();
    Object.keys(wnMap).forEach(function (k) {
      if (isValidEnvelope(wnMap[k]) && wnMap[k].rev > highest) {
        highest = wnMap[k].rev;
      }
    });
    try {
      for (var i = 0; i < global.sessionStorage.length; i++) {
        var sk = global.sessionStorage.key(i);
        var sEnv = readLayer(global.sessionStorage, sk);
        if (sEnv && sEnv.rev > highest) highest = sEnv.rev;
      }
    } catch (e) {}
    try {
      for (var j = 0; j < global.localStorage.length; j++) {
        var lk = global.localStorage.key(j);
        var lEnv = readLayer(global.localStorage, lk);
        if (lEnv && lEnv.rev > highest) highest = lEnv.rev;
      }
    } catch (e) {}
    maxSeenRev = highest;
    return highest;
  }

  function nextRevision() {
    var currentMax = scanHighestRev();
    maxSeenRev = currentMax + 1;
    return maxSeenRev;
  }

  function syncEnvelopeToAllLayers(key, env) {
    writeLayer(global.localStorage, key, env);
    writeLayer(global.sessionStorage, key, env);
    var wnMap = readWindowNameMap();
    wnMap[key] = env;
    writeWindowNameMap(wnMap);
    try {
      global.localStorage.setItem(ORIGIN_PROBE_KEY, '1');
      global.sessionStorage.setItem(SESSION_PROBE_KEY, global.location.pathname || 'root');
    } catch (e) {}
  }

  var Persistence = {
    KEYS: KEYS,

    /**
     * Runs on page load: detects explicit localStorage wipe on same origin
     * while preserving cross-file state on file:/// navigation.
     */
    initPageSync: function () {
      try {
        var currentPath = global.location.pathname || 'root';
        var seenPath = global.sessionStorage.getItem(SESSION_PROBE_KEY);
        var hasProbe = global.localStorage.getItem(ORIGIN_PROBE_KEY) === '1';
        if (seenPath === currentPath && !hasProbe && global.localStorage.length === 0) {
          // User explicitly cleared site data on this origin
          global.sessionStorage.clear();
          global.name = '';
          maxSeenRev = 0;
        }
        global.localStorage.setItem(ORIGIN_PROBE_KEY, '1');
        global.sessionStorage.setItem(SESSION_PROBE_KEY, currentPath);
      } catch (e) {}
      scanHighestRev();
    },

    getEnvelope: function (key) {
      var lEnv = readLayer(global.localStorage, key);
      var sEnv = readLayer(global.sessionStorage, key);
      var wnMap = readWindowNameMap();
      var wEnv = isValidEnvelope(wnMap[key]) ? wnMap[key] : null;

      var candidates = [lEnv, sEnv, wEnv].filter(Boolean);
      if (candidates.length === 0) return null;

      candidates.sort(function (a, b) {
        if (b.rev !== a.rev) return b.rev - a.rev;
        return (b.ts || 0) - (a.ts || 0);
      });

      var winner = candidates[0];
      if (winner.rev > maxSeenRev) {
        maxSeenRev = winner.rev;
      }
      // Heal older layers with the winning revision
      syncEnvelopeToAllLayers(key, winner);
      return winner;
    },

    get: function (key, defaultValue) {
      var env = this.getEnvelope(key);
      if (!env || env.tombstone === true || env.value === null || env.value === undefined) {
        return defaultValue;
      }
      return env.value;
    },

    set: function (key, value) {
      var env = {
        __v: SCHEMA_VERSION,
        rev: nextRevision(),
        ts: Date.now(),
        tombstone: false,
        value: value
      };
      syncEnvelopeToAllLayers(key, env);
      return env;
    },

    remove: function (key) {
      var env = {
        __v: SCHEMA_VERSION,
        rev: nextRevision(),
        ts: Date.now(),
        tombstone: true,
        value: null
      };
      syncEnvelopeToAllLayers(key, env);
      return env;
    }
  };

  MrTechStore.Persistence = Persistence;
})(window);
