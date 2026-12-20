/**
 * mr.teechnology — Input Validation, Persian Text Normalization & XSS Sanitization (validation.js)
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  var PERSIAN_DIGITS = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  var ARABIC_DIGITS  = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];

  var Validation = {
    toEnglishDigits: function (str) {
      if (str === null || str === undefined) return '';
      var s = String(str);
      for (var i = 0; i < 10; i++) {
        s = s.split(PERSIAN_DIGITS[i]).join(String(i));
        s = s.split(ARABIC_DIGITS[i]).join(String(i));
      }
      return s;
    },

    toPersianDigits: function (str) {
      if (str === null || str === undefined) return '';
      var s = String(str);
      return s.replace(/\d/g, function (d) {
        return PERSIAN_DIGITS[Number(d)];
      });
    },

    formatPrice: function (amount) {
      var num = Math.max(0, Math.round(Number(amount) || 0));
      var withCommas = num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
      return this.toPersianDigits(withCommas) + ' تومان';
    },

    formatNumber: function (num) {
      var n = Math.round(Number(num) || 0);
      return this.toPersianDigits(n.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ','));
    },

    normalizeText: function (str) {
      if (!str) return '';
      var s = this.toEnglishDigits(String(str));
      s = s
        .replace(/ي/g, 'ی')
        .replace(/ك/g, 'ک')
        .replace(/ة/g, 'ه')
        .replace(/أ|إ|آ/g, 'ا')
        .replace(/[\u064B-\u065F\u0670]/g, '')
        .replace(/\u200c/g, ' ')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
      return s;
    },

    escapeHTML: function (str) {
      if (str === null || str === undefined) return '';
      return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
    },

    isValidEmail: function (email) {
      var clean = this.toEnglishDigits(String(email || '')).trim().toLowerCase();
      return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(clean);
    },

    isValidIranMobile: function (mobile) {
      var clean = this.toEnglishDigits(String(mobile || '')).replace(/[\s\-]/g, '');
      return /^09\d{9}$/.test(clean);
    },

    normalizeIdentifier: function (raw) {
      var clean = this.toEnglishDigits(String(raw || '')).trim();
      if (clean.indexOf('@') !== -1) {
        return { type: 'email', value: clean.toLowerCase(), valid: this.isValidEmail(clean) };
      }
      var digits = clean.replace(/[\s\-]/g, '');
      return { type: 'mobile', value: digits, valid: this.isValidIranMobile(digits) };
    },

    isValidPostalCode: function (code) {
      var clean = this.toEnglishDigits(String(code || '')).replace(/[\s\-]/g, '');
      return /^\d{10}$/.test(clean);
    },

    showFieldError: function (inputEl, errorEl, message) {
      if (inputEl) {
        if (message) inputEl.classList.add('is-invalid');
        else inputEl.classList.remove('is-invalid');
      }
      if (errorEl) {
        errorEl.textContent = message || '';
      }
    },

    clearFormErrors: function (formEl) {
      if (!formEl) return;
      var invalids = formEl.querySelectorAll('.is-invalid');
      for (var i = 0; i < invalids.length; i++) {
        invalids[i].classList.remove('is-invalid');
      }
      var errors = formEl.querySelectorAll('.field-error');
      for (var j = 0; j < errors.length; j++) {
        errors[j].textContent = '';
      }
    }
  };

  MrTechStore.Validation = Validation;
})(window);
