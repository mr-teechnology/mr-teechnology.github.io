/**
 * mr.teechnology — Wishlist State Manager (wishlist.js)
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  var Wishlist = {
    getIds: function () {
      var Persistence = MrTechStore.Persistence;
      var Products = MrTechStore.Products;
      var raw = Persistence.get(Persistence.KEYS.WISHLIST, []);
      if (!Array.isArray(raw)) return [];
      var seen = {};
      var valid = [];
      raw.forEach(function (id) {
        if (typeof id === 'string' && !seen[id] && Products.getById(id)) {
          seen[id] = true;
          valid.push(id);
        }
      });
      return valid;
    },

    has: function (productId) {
      return this.getIds().indexOf(productId) !== -1;
    },

    toggle: function (productId) {
      var Persistence = MrTechStore.Persistence;
      var Products = MrTechStore.Products;
      var prod = Products.getById(productId);
      if (!prod) return { ok: false };

      var ids = this.getIds();
      var idx = ids.indexOf(productId);
      var added = false;

      if (idx !== -1) {
        ids.splice(idx, 1);
        added = false;
      } else {
        ids.unshift(productId);
        added = true;
      }

      Persistence.set(Persistence.KEYS.WISHLIST, ids);
      return { ok: true, added: added, product: prod };
    },

    remove: function (productId) {
      var Persistence = MrTechStore.Persistence;
      var ids = this.getIds().filter(function (id) { return id !== productId; });
      Persistence.set(Persistence.KEYS.WISHLIST, ids);
    },

    clear: function () {
      var Persistence = MrTechStore.Persistence;
      Persistence.set(Persistence.KEYS.WISHLIST, []);
    },

    getProducts: function () {
      var Products = MrTechStore.Products;
      return this.getIds().map(function (id) {
        return Products.getById(id);
      }).filter(Boolean);
    },

    getCount: function () {
      return this.getIds().length;
    }
  };

  MrTechStore.Wishlist = Wishlist;
})(window);
