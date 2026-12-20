(function () {
  'use strict';

  const STORAGE_KEYS = {
    CART_STATE: 'mrtech_cart_state',
    CART: 'mrtech_cart',
    WISHLIST: 'mrtech_wishlist',
    WISHLIST_GUEST: 'mrtech_wishlist_guest',
    USER: 'mrtech_user',
    REMEMBERED_ID: 'mrtech_remembered_id',
    USERS: 'mrtech_users',
    ORDERS: 'mrtech_orders',
    STOCK_OVERRIDES: 'mrtech_stock',
    REVIEWS: 'mrtech_reviews',
    QUESTIONS: 'mrtech_questions',
    COUPON: 'mrtech_coupon',
    MESSAGES: 'mrtech_messages',
    NEWSLETTER: 'mrtech_newsletter',
    LOGIN_ATTEMPTS: 'mrtech_login_attempts',
    OTP_TOKENS: 'mrtech_otp_tokens'
  };

  const COUPONS = {
    'TECH10': { code: 'TECH10', type: 'percent', value: 10, maxDiscount: 5000000, label: '۱۰٪ تخفیف ویژه mr.teechnology' },
    'MR.TEECHNOLOGY20': { code: 'mr.teechnology20', type: 'percent', value: 20, maxDiscount: 8000000, label: '۲۰٪ تخفیف جشنواره تکنولوژی' },
    'WELCOME15': { code: 'WELCOME15', type: 'percent', value: 15, maxDiscount: 4000000, label: '۱۵٪ تخفیف خوش‌آمدگویی' },
    'FREESHIP': { code: 'FREESHIP', type: 'shipping', value: 100, maxDiscount: 500000, label: 'ارسال رایگان اکسپرس' }
  };

  const WIN_PREFIX = 'MRTECH_ENV_V3:';
  const IS_FILE_PROTOCOL = window.location.protocol === 'file:';
  const CURRENT_PATH = window.location.pathname || '';
  const listeners = new Set();

  function notify() {
    listeners.forEach(fn => {
      try { fn(); } catch (e) { console.error('State listener error:', e); }
    });
    try {
      window.dispatchEvent(new CustomEvent('mrtech:statechange'));
    } catch (_) {}
  }

  function escapeHTML(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function formatPrice(num) {
    const val = Math.max(0, Math.round(Number(num) || 0));
    return val.toLocaleString('fa-IR');
  }

  function toFaDigits(str) {
    const fa = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
    return String(str).replace(/\d/g, d => fa[d]);
  }

  function toEnDigits(str) {
    return String(str || '')
      .replace(/[۰-۹]/g, d => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(d)))
      .replace(/[٠-٩]/g, d => String('٠١٢٣٤٥٦٧٨٩'.indexOf(d)));
  }

  function normalizeText(str) {
    return toEnDigits(str)
      .toLowerCase()
      .replace(/ي/g, 'ی')
      .replace(/ك/g, 'ک')
      .replace(/[\u200c\u200f\u00a0]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
  }

  // ==================== UNIVERSAL REVISION-BASED PERSISTENCE (v3) ====================
  // Uses monotonic revision + timestamp envelopes across localStorage, sessionStorage,
  // and window.name so mutations (including deletions/logout tombstones) NEVER get
  // overwritten by stale per-file localStorage on file:/// in Firefox/Safari.
  const Persistence = {
    _mem: {},
    _lsUsable: null,

    _canUseLS() {
      if (this._lsUsable !== null) return this._lsUsable;
      try {
        const k = '__mrtech_ls_probe__';
        localStorage.setItem(k, '1');
        localStorage.removeItem(k);
        this._lsUsable = true;
      } catch (_) {
        this._lsUsable = false;
      }
      return this._lsUsable;
    },

    _readWinBag() {
      try {
        if (typeof window.name === 'string' && window.name.startsWith(WIN_PREFIX)) {
          const parsed = JSON.parse(window.name.slice(WIN_PREFIX.length));
          if (parsed && typeof parsed === 'object' && parsed.entries) return parsed;
        }
      } catch (_) {}
      return { lastPath: '', entries: { ...this._mem } };
    },

    _writeWinBag(bag) {
      this._mem = { ...(bag.entries || {}) };
      try {
        window.name = WIN_PREFIX + JSON.stringify(bag);
      } catch (_) {}
    },

    _isEnvelope(obj) {
      return Boolean(obj && typeof obj === 'object' && obj.__v === 3 && Number.isFinite(Number(obj.rev)));
    },

    _wrapLegacy(rawVal) {
      return { __v: 3, rev: 0, ts: 0, value: rawVal };
    },

    _parseLayer(raw) {
      if (raw === null || raw === undefined || raw === '') return null;
      try {
        const parsed = JSON.parse(raw);
        return this._isEnvelope(parsed) ? parsed : this._wrapLegacy(parsed);
      } catch (_) {
        return null;
      }
    },

    initPageSync() {
      const lsOk = this._canUseLS();
      const bag = this._readWinBag();
      let lsKeyCount = 0;
      if (lsOk) {
        try {
          for (let i = 0; i < localStorage.length; i++) {
            const k = localStorage.key(i);
            if (k && k.startsWith('mrtech_')) lsKeyCount++;
          }
        } catch (_) {}
      }

      // If user explicitly cleared localStorage (either on http(s) where LS is shared,
      // or on file:/// and refreshed the exact same HTML file), respect the clear!
      const clearedOnHttp = !IS_FILE_PROTOCOL && lsOk && lsKeyCount === 0;
      const clearedSameFile = IS_FILE_PROTOCOL && lsOk && lsKeyCount === 0 && bag.lastPath === CURRENT_PATH;

      if (clearedOnHttp || clearedSameFile) {
        try {
          for (let i = sessionStorage.length - 1; i >= 0; i--) {
            const k = sessionStorage.key(i);
            if (k && k.startsWith('mrtech_')) sessionStorage.removeItem(k);
          }
        } catch (_) {}
        this._writeWinBag({ lastPath: CURRENT_PATH, entries: {} });
        return;
      }

      bag.lastPath = CURRENT_PATH;
      this._writeWinBag(bag);
    },

    _readEnvelope(key) {
      const candidates = [];

      if (this._canUseLS()) {
        try {
          const envLs = this._parseLayer(localStorage.getItem(key));
          if (envLs) candidates.push({ src: 'ls', env: envLs });
        } catch (_) {}
      }

      // On file:/// or when localStorage is unavailable, reconcile with sessionStorage & window.name
      if (IS_FILE_PROTOCOL || !this._canUseLS()) {
        try {
          const envSs = this._parseLayer(sessionStorage.getItem(key));
          if (envSs) candidates.push({ src: 'ss', env: envSs });
        } catch (_) {}

        const bag = this._readWinBag();
        const winEnv = bag.entries && bag.entries[key];
        if (this._isEnvelope(winEnv)) {
          candidates.push({ src: 'win', env: winEnv });
        }
      }

      if (!candidates.length) return null;

      candidates.sort((a, b) => {
        const revDiff = Number(b.env.rev) - Number(a.env.rev);
        if (revDiff !== 0) return revDiff;
        return Number(b.env.ts) - Number(a.env.ts);
      });

      const winner = candidates[0].env;

      // Sync winning revision back to all layers so stale layers are healed immediately
      const needsSync = candidates.some(c => c.env.rev !== winner.rev || c.env.ts !== winner.ts) ||
        ((IS_FILE_PROTOCOL || !this._canUseLS()) && candidates.length < 3);
      if (needsSync) {
        this._writeEnvelope(key, winner);
      }

      return winner;
    },

    _writeEnvelope(key, env) {
      const serialized = JSON.stringify(env);
      if (this._canUseLS()) {
        try { localStorage.setItem(key, serialized); } catch (_) {}
      }
      try { sessionStorage.setItem(key, serialized); } catch (_) {}
      const bag = this._readWinBag();
      bag.lastPath = CURRENT_PATH;
      bag.entries = bag.entries || {};
      bag.entries[key] = env;
      this._writeWinBag(bag);
    },

    get(key, fallback) {
      const env = this._readEnvelope(key);
      if (!env) return fallback;
      return env.value === undefined || env.value === null ? fallback : env.value;
    },

    has(key) {
      const env = this._readEnvelope(key);
      return Boolean(env && env.value !== null && env.value !== undefined);
    },

    set(key, val, silent = false, isSeed = false) {
      const existing = this._readEnvelope(key);
      if (isSeed && existing && existing.rev > 0) {
        return;
      }
      const nextRev = isSeed ? 0 : ((existing ? Number(existing.rev) : 0) + 1);
      const nextTs = isSeed ? 0 : Math.max(Date.now(), (existing ? Number(existing.ts) : 0) + 1);
      const env = { __v: 3, rev: nextRev, ts: nextTs, value: val };
      this._writeEnvelope(key, env);
      if (!silent) notify();
    },

    remove(key, silent = false) {
      // Write a null tombstone with incremented rev so deletions propagate across file:/// pages
      this.set(key, null, silent, false);
    }
  };

  // ==================== SINGLE-SOURCE-OF-TRUTH VERSIONED CART STORAGE ====================
  const CartStorage = {
    STATE_KEY: STORAGE_KEYS.CART_STATE,

    _sanitizeItems(items) {
      if (!Array.isArray(items)) return [];
      const baseProds = window.MrTeechnology_PRODUCTS || [];
      const prodMap = new Map(baseProds.map(p => [Number(p.id), p]));
      const merged = [];
      items.forEach(item => {
        if (!item || typeof item !== 'object') return;
        const id = Number(item.productId !== undefined ? item.productId : item.id);
        if (!Number.isFinite(id)) return;
        const prod = prodMap.get(id);
        if (prodMap.size > 0 && !prod) return;
        const qty = Math.max(0, Math.floor(Number(item.qty) || 0));
        if (qty <= 0) return;
        const maxQty = prod ? Math.max(1, Math.min(50, prod.stock > 0 ? prod.stock : 50)) : 50;
        const variant = String(item.variant || (prod && prod.variants && prod.variants[0]) || 'استاندارد').trim();
        const existing = merged.find(m => m.productId === id && m.variant === variant);
        if (existing) {
          existing.qty = Math.min(maxQty, existing.qty + qty);
        } else {
          merged.push({ productId: id, variant, qty: Math.min(maxQty, qty) });
        }
      });
      return merged;
    },

    _defaultState() {
      return {
        version: 3,
        activeOwner: 'guest',
        carts: { guest: [] }
      };
    },

    readState() {
      const saved = Persistence.get(this.STATE_KEY, null);
      if (!saved || typeof saved !== 'object' || !saved.carts) {
        return this._defaultState();
      }
      const normalizedCarts = { guest: this._sanitizeItems(saved.carts.guest || []) };
      Object.keys(saved.carts).forEach(ownerKey => {
        if (ownerKey !== 'guest') {
          normalizedCarts[ownerKey] = this._sanitizeItems(saved.carts[ownerKey]);
        }
      });
      return {
        version: 3,
        activeOwner: String(saved.activeOwner || 'guest'),
        carts: normalizedCarts
      };
    },

    writeState(mutatorFn, silent = false) {
      const current = this.readState();
      const draft = {
        version: 3,
        activeOwner: current.activeOwner,
        carts: {}
      };
      Object.keys(current.carts).forEach(k => {
        draft.carts[k] = this._sanitizeItems(current.carts[k]);
      });
      if (!draft.carts.guest) draft.carts.guest = [];

      mutatorFn(draft);

      Object.keys(draft.carts).forEach(k => {
        draft.carts[k] = this._sanitizeItems(draft.carts[k]);
      });

      const activeItems = draft.carts[draft.activeOwner] || [];
      Persistence.set(STORAGE_KEYS.CART, activeItems, true);
      Persistence.set(this.STATE_KEY, draft, silent);
      return draft;
    }
  };

  // ==================== SYNCHRONOUS CLIENT-SIDE DEMO HASH ====================
  // Note: Front-End demo only; not a replacement for server-side authentication.
  function simpleHashPass(pass) {
    const str = String(pass || '');
    let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
    for (let i = 0; i < str.length; i++) {
      const ch = str.charCodeAt(i);
      h1 = Math.imul(h1 ^ ch, 2654435761);
      h2 = Math.imul(h2 ^ ch, 1597334677);
    }
    h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
    h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
    return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
  }

  function verifyPasswordSync(password, storedHash) {
    if (!storedHash) return false;
    return simpleHashPass(password) === storedHash;
  }

  function ensureSeedData() {
    if (!Persistence.has(STORAGE_KEYS.USERS)) {
      Persistence.set(STORAGE_KEYS.USERS, [
        {
          id: 'usr_demo_1',
          firstName: 'آریا',
          lastName: 'علی‌زاده',
          mobile: '09123456789',
          email: 'demo@mrteechnology.ir',
          aliasEmail: 'demo@techzone.ir',
          role: 'customer',
          passHash: simpleHashPass('Tech@1234'),
          addresses: [
            {
              id: 'addr_1',
              title: 'دفتر مرکزی / منزل',
              province: 'تهران',
              city: 'تهران',
              postalCode: '1417613151',
              address: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، ساختمان فناوری mr.teechnology، طبقه ۴'
            }
          ],
          createdAt: '۱۴۰۵/۰۸/۱۰'
        }
      ], true, true);
    }

    if (!Persistence.has(STORAGE_KEYS.ORDERS)) {
      const sampleProd = (window.MrTeechnology_PRODUCTS || [])[8] || {
        id: 9,
        name_fa: 'لپ‌تاپ گیمینگ ایسوس ROG Strix G16',
        price: 74990000,
        image: 'assets/products/ASUS_ROG_Strix_G16_Gaming_Laptop.png'
      };
      Persistence.set(STORAGE_KEYS.ORDERS, [
        {
          orderCode: 'TZ-2026-1001',
          userId: 'usr_demo_1',
          userScope: '09123456789',
          customerName: 'آریا علی‌زاده',
          mobile: '09123456789',
          email: 'demo@mrteechnology.ir',
          province: 'تهران',
          city: 'تهران',
          postalCode: '1417613151',
          address: 'تهران، خیابان ولیعصر، بالاتر از میدان ونک، ساختمان فناوری mr.teechnology',
          shippingMethod: 'پست پیشتاز ویژه',
          paymentMethod: 'درگاه پرداخت اینترنتی شاپرک (شبیه‌ساز نمایشی)',
          status: 'در حال ارسال به مقصد',
          statusStep: 3,
          createdAt: '۱۴۰۵/۰۹/۱۲ - ۱۴:۳۰',
          items: [
            {
              productId: sampleProd.id,
              name_fa: sampleProd.name_fa,
              image: sampleProd.image,
              variant: 'مشکی مات - 16GB / 1TB',
              unitPrice: sampleProd.price,
              qty: 1
            }
          ],
          subtotal: sampleProd.price,
          discount: 0,
          shippingCost: 0,
          total: sampleProd.price
        }
      ], true, true);
    }
  }

  function userScopeId(userObj) {
    if (!userObj || typeof userObj !== 'object') return '';
    return String(userObj.mobile || userObj.email || userObj.id || '').trim().toLowerCase();
  }

  function wishlistScopeKey(userObj = null) {
    const u = userObj || getCurrentUser();
    const id = userScopeId(u);
    return id ? `mrtech_wishlist_user_${id}` : STORAGE_KEYS.WISHLIST_GUEST;
  }

  function getProducts() {
    const base = window.MrTeechnology_PRODUCTS || [];
    const overrides = Persistence.get(STORAGE_KEYS.STOCK_OVERRIDES, {});
    return base.map(p => ({
      ...p,
      stock: overrides[p.id] !== undefined ? overrides[p.id] : p.stock
    }));
  }

  function getProductById(id) {
    const numId = Number(id);
    return getProducts().find(p => p.id === numId) || null;
  }

  function getProductBySlug(slug) {
    return getProducts().find(p => p.slug === slug) || null;
  }

  function getCurrentUser() {
    const user = Persistence.get(STORAGE_KEYS.USER, null);
    if (!user || typeof user !== 'object' || (!user.mobile && !user.email && !user.firstName)) {
      return null;
    }
    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    const fresh = users.find(u =>
      u.id === user.id ||
      (user.email && u.email && u.email.toLowerCase() === user.email.toLowerCase()) ||
      (user.mobile && u.mobile === user.mobile)
    );
    if (fresh) {
      const safe = { ...fresh, isAuthenticated: true };
      delete safe.passHash;
      return safe;
    }
    return user;
  }

  function setSessionUser(user) {
    if (!user) {
      logout(true);
      return;
    }
    const ownerId = userScopeId(user) || 'guest';
    const sessionUser = { ...user, isAuthenticated: true };
    delete sessionUser.passHash;

    CartStorage.writeState(draft => {
      const guestItems = draft.carts.guest || [];
      const existingUserItems = draft.carts[ownerId] || [];

      if (draft.activeOwner === 'guest' && ownerId !== 'guest' && guestItems.length > 0) {
        const merged = [...existingUserItems];
        guestItems.forEach(gItem => {
          const prod = getProductById(gItem.productId);
          const maxStock = prod && prod.stock > 0 ? prod.stock : 50;
          const found = merged.find(uItem => uItem.productId === gItem.productId && uItem.variant === gItem.variant);
          if (found) {
            found.qty = Math.min(maxStock, found.qty + gItem.qty);
          } else {
            merged.push({ ...gItem, qty: Math.min(maxStock, gItem.qty) });
          }
        });
        draft.carts[ownerId] = merged;
        draft.carts.guest = [];
      } else if (!draft.carts[ownerId]) {
        draft.carts[ownerId] = [];
      }

      draft.activeOwner = ownerId;
    }, true);

    const guestWish = Persistence.get(STORAGE_KEYS.WISHLIST_GUEST, []);
    const uWishKey = wishlistScopeKey(sessionUser);
    const existingUserWish = Persistence.get(uWishKey, []);
    const mergedWish = [...new Set([
      ...(Array.isArray(existingUserWish) ? existingUserWish : []),
      ...(Array.isArray(guestWish) ? guestWish : [])
    ].map(Number))];

    if (Array.isArray(guestWish) && guestWish.length > 0) {
      Persistence.set(STORAGE_KEYS.WISHLIST_GUEST, [], true);
    }

    Persistence.set(uWishKey, mergedWish, true);
    Persistence.set(STORAGE_KEYS.WISHLIST, mergedWish, true);
    Persistence.set(STORAGE_KEYS.USER, sessionUser, false);
  }

  function logout(shouldNotify = true) {
    const prevUser = getCurrentUser();
    const prevOwner = userScopeId(prevUser);

    Persistence.remove(STORAGE_KEYS.USER, true);
    Persistence.remove(STORAGE_KEYS.COUPON, true);

    CartStorage.writeState(draft => {
      const currentOwner = prevOwner || draft.activeOwner || 'guest';
      const currentItems = draft.carts[currentOwner] || [];
      if (currentOwner !== 'guest') {
        draft.carts.guest = [...currentItems];
      }
      draft.activeOwner = 'guest';
    }, true);

    const guestWish = Persistence.get(STORAGE_KEYS.WISHLIST_GUEST, []);
    Persistence.set(STORAGE_KEYS.WISHLIST, Array.isArray(guestWish) ? guestWish : [], true);

    if (shouldNotify) notify();
  }

  function registerUser({ firstName, lastName, mobile, email, password, province = '', city = '', postalCode = '', address = '' }) {
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanMobile = toEnDigits(String(mobile || '').trim());
    const users = Persistence.get(STORAGE_KEYS.USERS, []);

    if (cleanEmail && users.some(u => (u.email && u.email.toLowerCase() === cleanEmail) || (u.aliasEmail && u.aliasEmail.toLowerCase() === cleanEmail))) {
      return { ok: false, error: 'این ایمیل قبلاً در سیستم ثبت شده است. لطفاً وارد حساب خود شوید.' };
    }
    if (users.some(u => u.mobile === cleanMobile)) {
      return { ok: false, error: 'این شماره موبایل قبلاً ثبت شده است. لطفاً وارد حساب خود شوید.' };
    }

    const addresses = [];
    if (address && address.trim().length >= 5) {
      addresses.push({
        id: 'addr_' + Date.now(),
        title: 'نشانی پیش‌فرض',
        province: (province || 'تهران').trim(),
        city: (city || 'تهران').trim(),
        postalCode: toEnDigits(postalCode || '').trim(),
        address: address.trim()
      });
    }

    const newUser = {
      id: 'usr_' + Date.now(),
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      mobile: cleanMobile,
      email: cleanEmail,
      role: 'customer',
      passHash: simpleHashPass(password),
      addresses,
      createdAt: new Date().toLocaleDateString('fa-IR')
    };

    const nextUsers = [...users, newUser];
    Persistence.set(STORAGE_KEYS.USERS, nextUsers, true);
    Persistence.set(STORAGE_KEYS.REMEMBERED_ID, cleanMobile || cleanEmail, true);
    setSessionUser(newUser);
    return { ok: true, user: getCurrentUser() };
  }

  function loginUser({ identifier, password, rememberMe = true }) {
    const rawId = toEnDigits(String(identifier || '').trim());
    const key = rawId.toLowerCase();
    const attempts = Persistence.get(STORAGE_KEYS.LOGIN_ATTEMPTS, {});
    const rec = attempts[key] || { count: 0, lockedUntil: 0 };

    if (rec.lockedUntil && Date.now() < rec.lockedUntil) {
      const mins = Math.ceil((rec.lockedUntil - Date.now()) / 60000);
      return { ok: false, error: `تعداد تلاش‌های ناموفق بیش از حد مجاز است. لطفاً ${toFaDigits(mins)} دقیقه دیگر تلاش کنید.` };
    }

    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    const user = users.find(u =>
      (u.email && u.email.toLowerCase() === key) ||
      (u.aliasEmail && u.aliasEmail.toLowerCase() === key) ||
      (u.mobile && u.mobile === rawId)
    );
    const valid = user ? verifyPasswordSync(password, user.passHash) : false;

    if (!valid) {
      rec.count = (rec.count || 0) + 1;
      if (rec.count >= 5) {
        rec.lockedUntil = Date.now() + 5 * 60 * 1000;
        rec.count = 0;
      }
      attempts[key] = rec;
      Persistence.set(STORAGE_KEYS.LOGIN_ATTEMPTS, attempts, true);
      return { ok: false, error: 'اطلاعات ورود نادرست است. ایمیل/موبایل یا رمز عبور را بررسی کنید.' };
    }

    delete attempts[key];
    Persistence.set(STORAGE_KEYS.LOGIN_ATTEMPTS, attempts, true);
    Persistence.set(STORAGE_KEYS.REMEMBERED_ID, rememberMe ? rawId : '', true);

    setSessionUser(user);
    return { ok: true, user: getCurrentUser() };
  }

  function getRememberedId() {
    return Persistence.get(STORAGE_KEYS.REMEMBERED_ID, '') || '';
  }

  function requestPasswordReset(identifier) {
    const rawId = toEnDigits(String(identifier || '').trim());
    const key = rawId.toLowerCase();
    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    const user = users.find(u =>
      (u.email && u.email.toLowerCase() === key) ||
      (u.aliasEmail && u.aliasEmail.toLowerCase() === key) ||
      (u.mobile && u.mobile === rawId)
    );
    if (!user) {
      return { ok: false, error: 'حساب کاربری با این مشخصات یافت نشد.' };
    }
    const otp = String(Math.floor(100000 + Math.random() * 900000));
    const tokens = Persistence.get(STORAGE_KEYS.OTP_TOKENS, {});
    tokens[user.id] = { otp, expiresAt: Date.now() + 15 * 60 * 1000 };
    Persistence.set(STORAGE_KEYS.OTP_TOKENS, tokens, true);
    return { ok: true, userId: user.id, demoOtp: otp };
  }

  function confirmPasswordReset(userId, otp, newPassword) {
    const tokens = Persistence.get(STORAGE_KEYS.OTP_TOKENS, {});
    const entry = tokens[userId];
    if (!entry || Date.now() > entry.expiresAt || entry.otp !== toEnDigits(String(otp || '').trim())) {
      return { ok: false, error: 'کد تأیید نامعتبر است یا منقضی شده است (اعتبار ۱۵ دقیقه).' };
    }
    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === userId);
    if (idx === -1) return { ok: false, error: 'کاربر یافت نشد.' };
    users[idx].passHash = simpleHashPass(newPassword);
    Persistence.set(STORAGE_KEYS.USERS, users, true);
    delete tokens[userId];
    Persistence.set(STORAGE_KEYS.OTP_TOKENS, tokens, true);
    return { ok: true };
  }

  function updateProfile({ firstName, lastName, mobile, email }) {
    const current = getCurrentUser();
    if (!current) return { ok: false, error: 'لطفاً ابتدا وارد حساب کاربری شوید.' };
    const cleanFirst = String(firstName || '').trim();
    const cleanLast = String(lastName || '').trim();
    const cleanEmail = String(email || '').trim().toLowerCase();
    const cleanMobile = toEnDigits(String(mobile || '').trim());

    if (cleanFirst.length < 2 || cleanLast.length < 2) {
      return { ok: false, error: 'نام و نام خانوادگی باید حداقل ۲ کاراکتر باشد.' };
    }
    if (!/^09\d{9}$/.test(cleanMobile)) {
      return { ok: false, error: 'شماره موبایل باید ۱۱ رقم و با 09 شروع شود.' };
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleanEmail)) {
      return { ok: false, error: 'فرمت ایمیل وارد شده صحیح نیست.' };
    }

    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    if (users.some(u => u.id !== current.id && u.email && u.email.toLowerCase() === cleanEmail)) {
      return { ok: false, error: 'این ایمیل توسط کاربر دیگری استفاده شده است.' };
    }
    if (users.some(u => u.id !== current.id && u.mobile === cleanMobile)) {
      return { ok: false, error: 'این شماره موبایل توسط کاربر دیگری استفاده شده است.' };
    }

    const idx = users.findIndex(u => u.id === current.id);
    if (idx === -1) return { ok: false, error: 'کاربر یافت نشد.' };

    const oldOwner = userScopeId(users[idx]);
    users[idx] = {
      ...users[idx],
      firstName: cleanFirst,
      lastName: cleanLast,
      mobile: cleanMobile,
      email: cleanEmail
    };
    const newOwner = userScopeId(users[idx]);

    // Keep user's cart & wishlist mapped if mobile/email changed
    if (oldOwner && newOwner && oldOwner !== newOwner) {
      CartStorage.writeState(draft => {
        draft.carts[newOwner] = draft.carts[oldOwner] || [];
        delete draft.carts[oldOwner];
        draft.activeOwner = newOwner;
      }, true);
      const oldWish = Persistence.get(`mrtech_wishlist_user_${oldOwner}`, []);
      Persistence.set(`mrtech_wishlist_user_${newOwner}`, oldWish, true);
    }

    Persistence.set(STORAGE_KEYS.USERS, users, true);
    const sessionUser = { ...users[idx], isAuthenticated: true };
    delete sessionUser.passHash;
    Persistence.set(STORAGE_KEYS.USER, sessionUser, false);
    return { ok: true, user: sessionUser };
  }

  function changePassword(oldPassword, newPassword) {
    const current = getCurrentUser();
    if (!current) return { ok: false, error: 'نشست کاربری معتبر نیست.' };
    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === current.id);
    if (idx === -1) return { ok: false, error: 'کاربر یافت نشد.' };
    if (!verifyPasswordSync(oldPassword, users[idx].passHash)) {
      return { ok: false, error: 'رمز عبور فعلی اشتباه است.' };
    }
    users[idx].passHash = simpleHashPass(newPassword);
    Persistence.set(STORAGE_KEYS.USERS, users, true);
    return { ok: true };
  }

  function addAddress(addr) {
    const current = getCurrentUser();
    if (!current) return { ok: false, error: 'نیاز به ورود به حساب کاربری' };
    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === current.id);
    if (idx === -1) return { ok: false, error: 'کاربر یافت نشد.' };
    const newAddr = {
      id: 'addr_' + Date.now(),
      title: String(addr.title || '').trim(),
      province: String(addr.province || '').trim(),
      city: String(addr.city || '').trim(),
      postalCode: toEnDigits(String(addr.postalCode || '').trim()),
      address: String(addr.address || '').trim()
    };
    users[idx].addresses = users[idx].addresses || [];
    users[idx].addresses.push(newAddr);
    Persistence.set(STORAGE_KEYS.USERS, users, true);
    const sessionUser = { ...users[idx], isAuthenticated: true };
    delete sessionUser.passHash;
    Persistence.set(STORAGE_KEYS.USER, sessionUser, false);
    return { ok: true, address: newAddr };
  }

  function removeAddress(addrId) {
    const current = getCurrentUser();
    if (!current) return;
    const users = Persistence.get(STORAGE_KEYS.USERS, []);
    const idx = users.findIndex(u => u.id === current.id);
    if (idx !== -1) {
      users[idx].addresses = (users[idx].addresses || []).filter(a => a.id !== addrId);
      Persistence.set(STORAGE_KEYS.USERS, users, true);
      const sessionUser = { ...users[idx], isAuthenticated: true };
      delete sessionUser.passHash;
      Persistence.set(STORAGE_KEYS.USER, sessionUser, false);
    }
  }

  function getActiveCartItems() {
    const user = getCurrentUser();
    const owner = userScopeId(user) || 'guest';
    const state = CartStorage.readState();
    return [...(state.carts[owner] || [])];
  }

  function saveActiveCart(items) {
    const user = getCurrentUser();
    const owner = userScopeId(user) || 'guest';
    CartStorage.writeState(draft => {
      draft.activeOwner = owner;
      draft.carts[owner] = Array.isArray(items) ? [...items] : [];
    });
  }

  function addToCart(productId, qty = 1, variant = null) {
    const prod = getProductById(productId);
    if (!prod) return { ok: false, error: 'محصول یافت نشد.' };
    if (prod.stock <= 0) return { ok: false, error: 'موجودی این محصول به اتمام رسیده است.' };

    const addCount = Math.max(1, Math.floor(Number(qty) || 1));
    const items = getActiveCartItems();
    const chosenVariant = String(variant || (prod.variants && prod.variants[0]) || 'استاندارد').trim();
    const existing = items.find(i => i.productId === prod.id && i.variant === chosenVariant);

    if (existing) {
      if (existing.qty + addCount > prod.stock) {
        existing.qty = prod.stock;
        saveActiveCart(items);
        return { ok: true, warning: `حداکثر موجودی انبار (${toFaDigits(prod.stock)} عدد) در سبد خرید شما ثبت شد.` };
      }
      existing.qty += addCount;
    } else {
      items.push({
        productId: prod.id,
        variant: chosenVariant,
        qty: Math.min(prod.stock, addCount)
      });
    }

    saveActiveCart(items);
    return { ok: true };
  }

  function updateCartQty(productId, variant, newQty) {
    const prod = getProductById(productId);
    if (!prod) return { ok: false };
    const cleanVar = String(variant || '').trim();
    let items = getActiveCartItems();
    let warning = '';

    if (newQty <= 0) {
      items = items.filter(i => !(i.productId === Number(productId) && (!cleanVar || i.variant === cleanVar)));
    } else {
      const target = items.find(i => i.productId === Number(productId) && (!cleanVar || i.variant === cleanVar));
      if (target) {
        if (Number(newQty) > prod.stock) {
          target.qty = prod.stock;
          warning = `حداکثر موجودی انبار (${toFaDigits(prod.stock)} عدد) است.`;
        } else {
          target.qty = Math.max(1, Math.floor(Number(newQty)));
        }
      }
    }
    saveActiveCart(items);
    return { ok: true, warning };
  }

  function removeFromCart(productId, variant) {
    const cleanVar = variant === null || variant === undefined ? null : String(variant).trim();
    const items = getActiveCartItems().filter(i => !(i.productId === Number(productId) && (cleanVar === null || i.variant === cleanVar)));
    saveActiveCart(items);
  }

  function clearCart() {
    Persistence.remove(STORAGE_KEYS.COUPON, true);
    saveActiveCart([]);
  }

  function applyCoupon(code) {
    const clean = toEnDigits(String(code || '').trim()).toUpperCase();
    if (!clean) {
      Persistence.remove(STORAGE_KEYS.COUPON, false);
      return { ok: false, error: 'لطفاً کد تخفیف را وارد کنید.' };
    }
    const found = COUPONS[clean];
    if (!found) {
      return { ok: false, error: 'کد تخفیف وارد شده معتبر نیست.' };
    }
    Persistence.set(STORAGE_KEYS.COUPON, found, false);
    return { ok: true, coupon: found };
  }

  function removeCoupon() {
    Persistence.remove(STORAGE_KEYS.COUPON, false);
  }

  function getCartSummary(shippingMethodCost = null) {
    const rawItems = getActiveCartItems();
    const enriched = [];
    let subtotal = 0;
    let originalTotal = 0;
    let totalCount = 0;

    rawItems.forEach(item => {
      const prod = getProductById(item.productId);
      if (!prod) return;
      const maxAvail = prod.stock > 0 ? prod.stock : 1;
      const safeQty = Math.min(Math.max(1, Number(item.qty) || 1), maxAvail);
      const lineTotal = prod.price * safeQty;
      const lineOrig = prod.original_price * safeQty;
      subtotal += lineTotal;
      originalTotal += lineOrig;
      totalCount += safeQty;
      enriched.push({
        ...item,
        qty: safeQty,
        product: prod,
        lineTotal
      });
    });

    const productSavings = Math.max(0, originalTotal - subtotal);
    const activeCoupon = Persistence.get(STORAGE_KEYS.COUPON, null);
    let couponDiscount = 0;
    if (activeCoupon && subtotal > 0 && activeCoupon.type === 'percent') {
      couponDiscount = Math.min(activeCoupon.maxDiscount, Math.round(subtotal * activeCoupon.value / 100));
    }

    let shippingCost = 0;
    if (subtotal > 0) {
      if (activeCoupon && activeCoupon.type === 'shipping') {
        shippingCost = 0;
      } else if (shippingMethodCost !== null) {
        shippingCost = Number(shippingMethodCost);
      } else {
        shippingCost = subtotal >= 15000000 ? 0 : 180000;
      }
    }

    const total = Math.max(0, subtotal - couponDiscount + shippingCost);

    return {
      items: enriched,
      totalCount,
      subtotal,
      productSavings,
      activeCoupon,
      couponDiscount,
      shippingCost,
      total
    };
  }

  function getWishlistIds() {
    const user = getCurrentUser();
    if (user) {
      const scoped = Persistence.get(wishlistScopeKey(user), null);
      if (Array.isArray(scoped)) return scoped.map(Number);
    }
    const guest = Persistence.get(STORAGE_KEYS.WISHLIST_GUEST, null);
    if (Array.isArray(guest)) return guest.map(Number);
    const direct = Persistence.get(STORAGE_KEYS.WISHLIST, []);
    return Array.isArray(direct) ? direct.map(Number) : [];
  }

  function isInWishlist(productId) {
    return getWishlistIds().includes(Number(productId));
  }

  function toggleWishlist(productId) {
    const id = Number(productId);
    const user = getCurrentUser();
    let list = getWishlistIds().slice();
    let added = false;
    if (list.includes(id)) {
      list = list.filter(x => x !== id);
      added = false;
    } else {
      list.push(id);
      added = true;
    }
    Persistence.set(wishlistScopeKey(user), list, true);
    Persistence.set(STORAGE_KEYS.WISHLIST, list, false);
    return added;
  }

  function placeOrder(payload) {
    const summary = getCartSummary(payload.shippingCost);
    if (!summary.items.length) {
      return { ok: false, error: 'سبد خرید شما خالی است.' };
    }

    const overrides = Persistence.get(STORAGE_KEYS.STOCK_OVERRIDES, {});
    for (const item of summary.items) {
      const fresh = getProductById(item.productId);
      if (!fresh || fresh.stock < item.qty) {
        return { ok: false, error: `موجودی کالای «${item.product.name_fa}» کافی نیست.` };
      }
    }

    for (const item of summary.items) {
      const fresh = getProductById(item.productId);
      overrides[item.productId] = Math.max(0, fresh.stock - item.qty);
    }
    Persistence.set(STORAGE_KEYS.STOCK_OVERRIDES, overrides, true);

    const user = getCurrentUser();
    const orderCode = 'TZ-2026-' + Math.floor(1000 + Math.random() * 9000);
    const order = {
      orderCode,
      userId: user ? user.id : 'guest',
      userScope: user ? userScopeId(user) : 'guest',
      customerName: payload.fullName.trim(),
      mobile: toEnDigits(payload.mobile.trim()),
      email: payload.email.trim(),
      province: payload.province,
      city: payload.city.trim(),
      postalCode: toEnDigits(payload.postalCode.trim()),
      address: payload.address.trim(),
      note: (payload.note || '').trim(),
      shippingMethod: payload.shippingMethod,
      paymentMethod: payload.paymentMethod,
      status: 'ثبت آزمایشی — در حال آماده‌سازی انبار',
      statusStep: 2,
      createdAt: new Date().toLocaleDateString('fa-IR') + ' - ' + new Date().toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' }),
      items: summary.items.map(i => ({
        productId: i.productId,
        name_fa: i.product.name_fa,
        image: i.product.image,
        variant: i.variant,
        unitPrice: i.product.price,
        qty: i.qty
      })),
      subtotal: summary.subtotal,
      discount: summary.couponDiscount,
      shippingCost: summary.shippingCost,
      total: summary.total
    };

    const orders = Persistence.get(STORAGE_KEYS.ORDERS, []);
    const nextOrders = [order, ...orders];
    Persistence.set(STORAGE_KEYS.ORDERS, nextOrders, true);

    clearCart();
    return { ok: true, order };
  }

  function getUserOrders() {
    const user = getCurrentUser();
    if (!user) return [];
    const scope = userScopeId(user);
    const orders = Persistence.get(STORAGE_KEYS.ORDERS, []);
    return orders.filter(o => o.userId === user.id || (scope && o.userScope === scope));
  }

  function findOrderByCode(code, contact = '') {
    const cleanCode = toEnDigits(String(code || '').trim()).toUpperCase();
    const cleanContact = toEnDigits(String(contact || '').trim()).toLowerCase();
    const orders = Persistence.get(STORAGE_KEYS.ORDERS, []);
    return orders.find(o => {
      if (o.orderCode.toUpperCase() !== cleanCode) return false;
      if (!cleanContact) return true;
      return (o.mobile && o.mobile.toLowerCase() === cleanContact) || (o.email && o.email.toLowerCase() === cleanContact);
    }) || null;
  }

  function getProductReviews(productId) {
    const all = Persistence.get(STORAGE_KEYS.REVIEWS, {});
    const custom = all[productId] || [];
    const defaults = [
      {
        id: 'rev_def_1',
        author: 'امیرحسین رضایی',
        rating: 5,
        date: '۱۴۰۵/۰۸/۲۴',
        verified: true,
        comment: 'کیفیت ساخت و بسته‌بندی فوق‌العاده بود. ارسال هم طبق زمان‌بندی انجام شد و عملکرد محصول کاملاً مطابق مشخصات درج‌شده است.'
      },
      {
        id: 'rev_def_2',
        author: 'سارا محمدی',
        rating: 5,
        date: '۱۴۰۵/۰۹/۰۳',
        verified: true,
        comment: 'از خرید از mr.teechnology کاملاً راضی هستم. گارانتی معتبر و پشتیبانی سریع باعث شد با خیال راحت سفارش بدم.'
      }
    ];
    return [...custom, ...defaults];
  }

  function addProductReview(productId, { author, rating, comment }) {
    const all = Persistence.get(STORAGE_KEYS.REVIEWS, {});
    all[productId] = all[productId] || [];
    all[productId].unshift({
      id: 'rev_' + Date.now(),
      author: author.trim(),
      rating: Math.min(5, Math.max(1, Number(rating) || 5)),
      date: new Date().toLocaleDateString('fa-IR'),
      verified: Boolean(getCurrentUser()),
      comment: comment.trim()
    });
    Persistence.set(STORAGE_KEYS.REVIEWS, all, false);
  }

  function getProductQuestions(productId) {
    const all = Persistence.get(STORAGE_KEYS.QUESTIONS, {});
    const custom = all[productId] || [];
    const defaults = [
      {
        id: 'qa_def_1',
        author: 'مهدی کریمی',
        question: 'آیا این محصول دارای گارانتی معتبر و مهلت تست فیزیکی است؟',
        answer: 'بله، تمامی محصولات mr.teechnology با گارانتی معتبر شرکتی و ۷ روز ضمانت بازگشت کالا در صورت مغایرت فنی ارائه می‌شوند.',
        date: '۱۴۰۵/۰۸/۱۸'
      }
    ];
    return [...custom, ...defaults];
  }

  function addProductQuestion(productId, { author, question }) {
    const all = Persistence.get(STORAGE_KEYS.QUESTIONS, {});
    all[productId] = all[productId] || [];
    all[productId].unshift({
      id: 'qa_' + Date.now(),
      author: author.trim(),
      question: question.trim(),
      answer: 'پرسش شما ثبت شد. کارشناسان فنی mr.teechnology به‌زودی پاسخ را منتشر خواهند کرد.',
      date: new Date().toLocaleDateString('fa-IR')
    });
    Persistence.set(STORAGE_KEYS.QUESTIONS, all, false);
  }

  function submitContactMessage({ name, email, phone, subject, message }) {
    const list = Persistence.get(STORAGE_KEYS.MESSAGES, []);
    const ticketCode = 'SUP-' + Math.floor(10000 + Math.random() * 90000);
    list.unshift({
      ticketCode,
      name: name.trim(),
      email: email.trim(),
      phone: toEnDigits(String(phone || '').trim()),
      subject: subject.trim(),
      message: message.trim(),
      createdAt: new Date().toLocaleDateString('fa-IR')
    });
    Persistence.set(STORAGE_KEYS.MESSAGES, list, true);
    return { ok: true, ticketCode };
  }

  function subscribeNewsletter(email) {
    const clean = String(email || '').trim().toLowerCase();
    const list = Persistence.get(STORAGE_KEYS.NEWSLETTER, []);
    if (list.includes(clean)) {
      return { ok: false, error: 'این ایمیل قبلاً در خبرنامه عضو شده است.' };
    }
    list.push(clean);
    Persistence.set(STORAGE_KEYS.NEWSLETTER, list, true);
    return { ok: true };
  }

  function syncAllLayers() {
    Persistence.initPageSync();
    ensureSeedData();
    CartStorage.readState();
    getCurrentUser();
    getWishlistIds();
  }

  Persistence.initPageSync();
  ensureSeedData();
  CartStorage.readState();

  window.MrTeechnologyState = {
    STORAGE_KEYS,
    subscribe: fn => { listeners.add(fn); return () => listeners.delete(fn); },
    syncNow: syncAllLayers,
    escapeHTML,
    formatPrice,
    toFaDigits,
    toEnDigits,
    normalizeText,
    getProducts,
    getProductById,
    getProductBySlug,
    getCurrentUser,
    getRememberedId,
    registerUser,
    loginUser,
    logout,
    requestPasswordReset,
    confirmPasswordReset,
    updateProfile,
    changePassword,
    addAddress,
    removeAddress,
    addToCart,
    updateCartQty,
    removeFromCart,
    clearCart,
    applyCoupon,
    removeCoupon,
    getCartSummary,
    getWishlistIds,
    isInWishlist,
    toggleWishlist,
    placeOrder,
    getUserOrders,
    findOrderByCode,
    getProductReviews,
    addProductReview,
    getProductQuestions,
    addProductQuestion,
    submitContactMessage,
    subscribeNewsletter
  };
})();
