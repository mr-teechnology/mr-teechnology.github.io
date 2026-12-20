/**
 * mr.teechnology — Demo Authentication, Registration & Profile State Manager (auth.js)
 * Strictly Client-Side Demo Simulation:
 * - Synchronous deterministic password hash (no crypto.subtle dependency on file:///)
 * - Zero automatic redirects (prevents infinite redirect loops)
 * - Instant Tombstone logout & cross-page sync
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  /**
   * Synchronous FNV-1a + DJB2 multi-round hash for demo password verification.
   * Never stores raw plaintext passwords in localStorage.
   */
  function syncHashPassword(password, salt) {
    var input = String(salt || 'mrtech_v3') + '::' + String(password || '');
    var h1 = 0x811c9dc5;
    var h2 = 5381;
    for (var i = 0; i < input.length; i++) {
      var c = input.charCodeAt(i);
      h1 ^= c;
      h1 = Math.imul(h1, 0x01000193);
      h2 = ((h2 << 5) + h2) ^ c;
    }
    return 'demo_h3_' + (h1 >>> 0).toString(16) + '_' + (h2 >>> 0).toString(16);
  }

  var DEMO_ACCOUNT_ID = 'user-demo-sara';

  function getSeededDemoAccount() {
    return {
      id: DEMO_ACCOUNT_ID,
      fullName: 'سارا محمدی',
      email: 'demo@mrteechnology.ir',
      mobile: '09123456789',
      city: 'تهران',
      postalCode: '1967843115',
      address: 'تهران، خیابان فرشته، پلاک ۲۴، واحد ۸',
      passwordHash: syncHashPassword('Demo@1234', DEMO_ACCOUNT_ID),
      createdAt: '۱۴۰۵/۰۱/۱۵',
      isDemoPreset: true
    };
  }

  var Auth = {
    DEMO_CREDENTIALS: {
      email: 'demo@mrteechnology.ir',
      mobile: '09123456789',
      password: 'Demo@1234',
      fullName: 'سارا محمدی'
    },

    init: function () {
      var Persistence = MrTechStore.Persistence;
      var accounts = Persistence.get(Persistence.KEYS.DEMO_ACCOUNTS, null);
      if (!Array.isArray(accounts) || accounts.length === 0) {
        Persistence.set(Persistence.KEYS.DEMO_ACCOUNTS, [getSeededDemoAccount()]);
      } else {
        // Ensure preset demo account always remains available
        var hasPreset = accounts.some(function (a) { return a && a.id === DEMO_ACCOUNT_ID; });
        if (!hasPreset) {
          accounts.unshift(getSeededDemoAccount());
          Persistence.set(Persistence.KEYS.DEMO_ACCOUNTS, accounts);
        }
      }
    },

    getAccounts: function () {
      var Persistence = MrTechStore.Persistence;
      var accounts = Persistence.get(Persistence.KEYS.DEMO_ACCOUNTS, []);
      return Array.isArray(accounts) ? accounts : [];
    },

    getSession: function () {
      var Persistence = MrTechStore.Persistence;
      var session = Persistence.get(Persistence.KEYS.DEMO_SESSION, null);
      if (!session || session.isLoggedIn !== true || !session.userId) {
        return { isLoggedIn: false, userId: null, sessionStatus: 'guest' };
      }
      return session;
    },

    isLoggedIn: function () {
      var session = this.getSession();
      return session.isLoggedIn === true && Boolean(this.getCurrentUser());
    },

    getCurrentUser: function () {
      var session = this.getSession();
      if (!session.isLoggedIn || !session.userId) return null;
      var accounts = this.getAccounts();
      for (var i = 0; i < accounts.length; i++) {
        if (accounts[i].id === session.userId) {
          var safeUser = Object.assign({}, accounts[i]);
          delete safeUser.passwordHash;
          return safeUser;
        }
      }
      return null;
    },

    register: function (payload) {
      var Validation = MrTechStore.Validation;
      var Persistence = MrTechStore.Persistence;

      var fullName = String(payload.fullName || '').trim();
      var ident = Validation.normalizeIdentifier(payload.identifier);
      var password = String(payload.password || '');

      if (fullName.length < 3) {
        return { ok: false, field: 'fullName', message: 'نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد.' };
      }
      if (!ident.valid) {
        return { ok: false, field: 'identifier', message: 'لطفاً یک ایمیل معتبر یا شماره موبایل ۱۱ رقمی (با شروع 09) وارد کنید.' };
      }
      if (password.length < 6) {
        return { ok: false, field: 'password', message: 'رمز عبور باید حداقل ۶ کاراکتر باشد.' };
      }

      var accounts = this.getAccounts();
      var duplicate = accounts.some(function (acc) {
        if (ident.type === 'email' && acc.email && acc.email.toLowerCase() === ident.value) return true;
        if (ident.type === 'mobile' && acc.mobile && acc.mobile === ident.value) return true;
        return false;
      });

      if (duplicate) {
        return {
          ok: false,
          field: 'identifier',
          message: ident.type === 'email'
            ? 'این ایمیل قبلاً در سیستم آزمایشی ثبت شده است.'
            : 'این شماره موبایل قبلاً در سیستم آزمایشی ثبت شده است.'
        };
      }

      var newId = 'user-' + Date.now();
      var newAccount = {
        id: newId,
        fullName: fullName,
        email: ident.type === 'email' ? ident.value : '',
        mobile: ident.type === 'mobile' ? ident.value : '',
        city: '',
        postalCode: '',
        address: '',
        passwordHash: syncHashPassword(password, newId),
        createdAt: '۱۴۰۵/۰۹/۱۵',
        isDemoPreset: false
      };

      accounts.push(newAccount);
      Persistence.set(Persistence.KEYS.DEMO_ACCOUNTS, accounts);
      this._activateSession(newAccount);

      return { ok: true, user: this.getCurrentUser() };
    },

    login: function (identifierRaw, passwordRaw) {
      var Validation = MrTechStore.Validation;
      var ident = Validation.normalizeIdentifier(identifierRaw);
      var password = String(passwordRaw || '');

      if (!ident.valid) {
        return { ok: false, field: 'identifier', message: 'فرمت ایمیل یا شماره موبایل واردشده معتبر نیست.' };
      }
      if (!password) {
        return { ok: false, field: 'password', message: 'لطفاً رمز عبور خود را وارد کنید.' };
      }

      var accounts = this.getAccounts();
      var matched = null;
      for (var i = 0; i < accounts.length; i++) {
        var acc = accounts[i];
        if (ident.type === 'email' && acc.email && acc.email.toLowerCase() === ident.value) {
          matched = acc;
          break;
        }
        if (ident.type === 'mobile' && acc.mobile && acc.mobile === ident.value) {
          matched = acc;
          break;
        }
      }

      if (!matched) {
        return { ok: false, field: 'identifier', message: 'حساب کاربری با این مشخصات یافت نشد. ابتدا ثبت‌نام کنید یا از حساب نمونه استفاده نمایید.' };
      }

      var computedHash = syncHashPassword(password, matched.id);
      if (computedHash !== matched.passwordHash) {
        return { ok: false, field: 'password', message: 'رمز عبور واردشده نادرست است.' };
      }

      this._activateSession(matched);
      return { ok: true, user: this.getCurrentUser() };
    },

    _activateSession: function (account) {
      var Persistence = MrTechStore.Persistence;
      var safeProfile = Object.assign({}, account);
      delete safeProfile.passwordHash;

      Persistence.set(Persistence.KEYS.DEMO_USER, safeProfile);
      Persistence.set(Persistence.KEYS.DEMO_SESSION, {
        isLoggedIn: true,
        userId: account.id,
        sessionStatus: 'authenticated_demo',
        loginAt: Date.now()
      });

      // Merge guest cart into authenticated user's cart
      if (MrTechStore.Cart && typeof MrTechStore.Cart.mergeGuestCartToUser === 'function') {
        MrTechStore.Cart.mergeGuestCartToUser(account.id);
      }
    },

    updateProfile: function (updates) {
      var Validation = MrTechStore.Validation;
      var Persistence = MrTechStore.Persistence;
      var current = this.getCurrentUser();
      if (!current) return { ok: false, message: 'ابتدا وارد حساب کاربری شوید.' };

      var fullName = String(updates.fullName || '').trim();
      var email = Validation.toEnglishDigits(String(updates.email || '')).trim().toLowerCase();
      var mobile = Validation.toEnglishDigits(String(updates.mobile || '')).replace(/[\s\-]/g, '');
      var city = String(updates.city || '').trim();
      var postalCode = Validation.toEnglishDigits(String(updates.postalCode || '')).replace(/[\s\-]/g, '');
      var address = String(updates.address || '').trim();

      if (fullName.length < 3) {
        return { ok: false, field: 'fullName', message: 'نام و نام خانوادگی باید حداقل ۳ کاراکتر باشد.' };
      }
      if (email && !Validation.isValidEmail(email)) {
        return { ok: false, field: 'email', message: 'فرمت ایمیل معتبر نیست.' };
      }
      if (mobile && !Validation.isValidIranMobile(mobile)) {
        return { ok: false, field: 'mobile', message: 'شماره موبایل باید ۱۱ رقم و با 09 شروع شود.' };
      }
      if (!email && !mobile) {
        return { ok: false, field: 'mobile', message: 'حداقل یکی از فیلدهای ایمیل یا موبایل باید تکمیل شود.' };
      }
      if (postalCode && !Validation.isValidPostalCode(postalCode)) {
        return { ok: false, field: 'postalCode', message: 'کد پستی باید ۱۰ رقم بدون خط تیره باشد.' };
      }

      var accounts = this.getAccounts();
      // Check duplicates against other accounts
      for (var i = 0; i < accounts.length; i++) {
        if (accounts[i].id === current.id) continue;
        if (email && accounts[i].email && accounts[i].email.toLowerCase() === email) {
          return { ok: false, field: 'email', message: 'این ایمیل قبلاً توسط حساب دیگری ثبت شده است.' };
        }
        if (mobile && accounts[i].mobile && accounts[i].mobile === mobile) {
          return { ok: false, field: 'mobile', message: 'این شماره موبایل قبلاً توسط حساب دیگری ثبت شده است.' };
        }
      }

      for (var j = 0; j < accounts.length; j++) {
        if (accounts[j].id === current.id) {
          accounts[j].fullName = fullName;
          accounts[j].email = email;
          accounts[j].mobile = mobile;
          accounts[j].city = city;
          accounts[j].postalCode = postalCode;
          accounts[j].address = address;
          Persistence.set(Persistence.KEYS.DEMO_ACCOUNTS, accounts);

          var safeUser = Object.assign({}, accounts[j]);
          delete safeUser.passwordHash;
          Persistence.set(Persistence.KEYS.DEMO_USER, safeUser);
          return { ok: true, user: safeUser };
        }
      }
      return { ok: false, message: 'خطا در به‌روزرسانی پروفایل.' };
    },

    logout: function () {
      var Persistence = MrTechStore.Persistence;
      // Record Tombstones so logout propagates across all pages and layers
      Persistence.remove(Persistence.KEYS.DEMO_SESSION);
      Persistence.remove(Persistence.KEYS.DEMO_USER);
    },

    deleteDemoAccount: function () {
      var Persistence = MrTechStore.Persistence;
      var current = this.getCurrentUser();
      if (!current) return false;
      var accounts = this.getAccounts().filter(function (acc) {
        return acc.id !== current.id || acc.isDemoPreset;
      });
      Persistence.set(Persistence.KEYS.DEMO_ACCOUNTS, accounts);
      this.logout();
      return true;
    }
  };

  MrTechStore.Auth = Auth;
})(window);
