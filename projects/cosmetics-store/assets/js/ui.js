/**
 * mr.teechnology — Unified Shell, Cards, Mini Cart Drawer, Live Search & Modals (ui.js)
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  var FALLBACK_SVG = "data:image/svg+xml;utf8," + encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">' +
    '<rect width="240" height="240" rx="20" fill="#FCF8F5"/>' +
    '<circle cx="120" cy="105" r="42" fill="#F2E4E3" stroke="#C98F9B" stroke-width="2"/>' +
    '<text x="120" y="175" font-family="sans-serif" font-size="14" fill="#762D46" text-anchor="middle" font-weight="bold">mr.teechnology</text>' +
    '</svg>'
  );

  function getCurrentPageFile() {
    var path = (global.location.pathname || '').split('/').pop() || 'index.html';
    return path.toLowerCase();
  }

  var UI = {
    FALLBACK_SVG: FALLBACK_SVG,

    renderHeaderAndFooter: function () {
      var page = getCurrentPageFile();
      var headerHost = document.getElementById('site-header-host');
      var footerHost = document.getElementById('site-footer-host');

      if (headerHost) {
        headerHost.innerHTML =
          '<div class="top-bar" id="top-announcement-bar">' +
            '<div class="top-bar-inner">' +
              '<span class="top-bar-badge" aria-hidden="true">✦</span>' +
              '<span>تخفیف ویژه تا ۵۰٪ فقط تا پایان هفته — ارسال رایگان سفارش‌های بالای ۱,۵۰۰,۰۰۰ تومان</span>' +
              '<button type="button" class="top-bar-close" id="close-top-bar-btn" aria-label="بستن نوار اطلاع‌رسانی">×</button>' +
            '</div>' +
          '</div>' +
          '<header class="site-header" id="main-site-header">' +
            '<div class="header-inner">' +
              '<div class="header-nav-wrap">' +
                '<button type="button" class="mobile-menu-btn" id="open-mobile-nav-btn" aria-label="باز کردن منوی موبایل" aria-expanded="false">' +
                  '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>' +
                '</button>' +
                '<nav class="main-nav" aria-label="منوی اصلی فروشگاه">' +
                  '<a href="index.html" class="nav-link ' + (page === 'index.html' || page === '' ? 'active' : '') + '">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/></svg>' +
                    '<span>صفحه اصلی</span>' +
                  '</a>' +
                  '<div class="nav-dropdown" id="products-nav-dropdown">' +
                    '<a href="products.html" class="nav-link ' + (page === 'products.html' || page === 'product.html' ? 'active' : '') + '">' +
                      '<span>محصولات</span>' +
                      '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><polyline points="6 9 12 15 18 9"/></svg>' +
                    '</a>' +
                    '<div class="nav-dropdown-menu" role="menu">' +
                      '<a href="products.html" class="dropdown-item" role="menuitem"><strong>همه محصولات (۱۹ کالا)</strong><span>←</span></a>' +
                      '<div class="dropdown-divider"></div>' +
                      '<a href="products.html?category=lipstick" class="dropdown-item" role="menuitem"><span>رژ لب (جامد و مایع)</span><span>←</span></a>' +
                      '<a href="products.html?category=foundation" class="dropdown-item" role="menuitem"><span>کرم پودر و کانسیلر</span><span>←</span></a>' +
                      '<a href="products.html?category=mascara" class="dropdown-item" role="menuitem"><span>ریمل حجم‌دهنده و بلندکننده</span><span>←</span></a>' +
                      '<a href="products.html?category=powder" class="dropdown-item" role="menuitem"><span>پنکیک و پودر فیکس</span><span>←</span></a>' +
                      '<div class="dropdown-divider"></div>' +
                      '<a href="products.html?discount=1" class="dropdown-item" role="menuitem" style="color:var(--brand-primary);font-weight:700;"><span>پیشنهادهای شگفت‌انگیز</span><span>٪</span></a>' +
                    '</div>' +
                  '</div>' +
                  '<a href="about.html" class="nav-link ' + (page === 'about.html' ? 'active' : '') + '">درباره ما</a>' +
                  '<a href="contact.html" class="nav-link ' + (page === 'contact.html' ? 'active' : '') + '">تماس با ما</a>' +
                '</nav>' +
              '</div>' +

              '<a href="index.html" class="brand-logo" aria-label="صفحه اصلی فروشگاه mr.teechnology">' +
                '<span class="brand-crown" aria-hidden="true">' +
                  '<svg width="22" height="14" viewBox="0 0 24 16" fill="currentColor"><path d="M2 14L0 3l6.5 5L12 1l5.5 7L24 3l-2 11H2zm1 2h18v-1.5H3V16z"/></svg>' +
                '</span>' +
                 '<span class="brand-wordmark">mr.teechnology</span>' +
                 '<span class="brand-tagline-en">mr.teechnology</span>' +
              '</a>' +

              '<div class="header-actions">' +
                '<div class="header-search-wrap" id="desktop-search-wrap">' +
                  '<span class="header-search-icon" aria-hidden="true">' +
                    '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>' +
                  '</span>' +
                  '<input type="search" id="desktop-live-search" class="header-search-input" placeholder="جستجو در فروشگاه..." autocomplete="off" aria-label="جستجو در محصولات">' +
                  '<div class="live-search-results" id="desktop-search-results" role="region" aria-label="نتایج جستجو"></div>' +
                '</div>' +

                '<a href="login.html" class="icon-action-btn" id="header-account-btn" title="حساب کاربری">' +
                  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>' +
                  '<span class="header-user-name" id="header-user-label" style="display:none;"></span>' +
                '</a>' +

                '<a href="wishlist.html" class="icon-action-btn" aria-label="لیست علاقه‌مندی‌ها" title="علاقه‌مندی‌ها">' +
                  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>' +
                  '<span class="icon-badge badge-accent" id="header-wishlist-badge">۰</span>' +
                '</a>' +

                '<button type="button" class="icon-action-btn" id="open-mini-cart-btn" aria-label="مشاهده سبد خرید" title="سبد خرید">' +
                  '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>' +
                  '<span class="icon-badge" id="header-cart-badge">۰</span>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</header>';
      }

      if (footerHost) {
        footerHost.innerHTML =
          '<section class="trust-strip" aria-label="مزایای خرید از mr.teechnology">' +
            '<div class="container">' +
              '<div class="trust-grid">' +
                '<div class="trust-item">' +
                  '<div class="trust-icon-box" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg></div>' +
                  '<div><div class="trust-title">ارسال سریع به سراسر کشور</div><div class="trust-sub">تحویل اکسپرس و بسته‌بندی ایمن</div></div>' +
                '</div>' +
                '<div class="trust-item">' +
                  '<div class="trust-icon-box" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg></div>' +
                  '<div><div class="trust-title">پرداخت امن و مطمئن</div><div class="trust-sub">شبیه‌سازی فرآیند سفارش نمایشی</div></div>' +
                '</div>' +
                '<div class="trust-item">' +
                  '<div class="trust-icon-box" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg></div>' +
                  '<div><div class="trust-title">۷ روز ضمانت بازگشت</div><div class="trust-sub">تضمین اصالت تمامی برندها</div></div>' +
                '</div>' +
                '<div class="trust-item">' +
                  '<div class="trust-icon-box" aria-hidden="true"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 18v-6a9 9 0 0 1 18 0v6"/><path d="M21 19a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3zM3 19a2 2 0 0 0 2 2h1a2 2 0 0 0 2-2v-3a2 2 0 0 0-2-2H3z"/></svg></div>' +
                  '<div><div class="trust-title">پشتیبانی ۲۴ ساعته</div><div class="trust-sub">مشاوره تخصصی انتخاب رنگ و بافت</div></div>' +
                '</div>' +
              '</div>' +
            '</div>' +
          '</section>' +

          '<div class="newsletter-bar">' +
            '<div class="container newsletter-inner">' +
              '<div class="newsletter-label">' +
                '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>' +
                '<span>با عضویت در خبرنامه، از جدیدترین تخفیف‌ها باخبر شوید!</span>' +
              '</div>' +
              '<form class="newsletter-form" id="footer-newsletter-form" novalidate>' +
                '<label for="newsletter-email-input" class="sr-only">ایمیل خود را وارد کنید</label>' +
                '<input type="email" id="newsletter-email-input" placeholder="ایمیل خود را وارد کنید..." required>' +
                '<button type="submit">عضویت</button>' +
              '</form>' +
            '</div>' +
          '</div>' +

          '<footer class="site-footer">' +
            '<div class="container">' +
              '<div class="footer-grid">' +
                '<div class="footer-brand">' +
                  '<a href="index.html" class="brand-logo">' +
                    '<span class="brand-wordmark">mr.teechnology</span>' +
                    '<span class="brand-tagline-en">mr.teechnology</span>' +
                  '</a>' +
                  '<p class="footer-desc">زیبایی، الهام زندگیست... با مجموعه‌ای اصیل از برترین برندهای آرایشی جهان، درخشش طبیعی خود را دوچندان کنید.</p>' +
                '</div>' +
                '<div>' +
                  '<h3 class="footer-col-title">خدمات مشتریان</h3>' +
                  '<ul class="footer-links">' +
                    '<li><a href="about.html#faq">پشتیبانی و راهنمای خرید</a></li>' +
                    '<li><a href="about.html#terms">شرایط و قوانین استفاده</a></li>' +
                    '<li><a href="about.html#privacy">حریم خصوصی کاربران</a></li>' +
                    '<li><a href="profile.html">پیگیری سفارش‌های آزمایشی</a></li>' +
                  '</ul>' +
                '</div>' +
                '<div>' +
                  '<h3 class="footer-col-title">دسترسی سریع</h3>' +
                  '<ul class="footer-links">' +
                    '<li><a href="index.html">صفحه اصلی</a></li>' +
                    '<li><a href="products.html">فروشگاه محصولات</a></li>' +
                    '<li><a href="wishlist.html">لیست علاقه‌مندی‌ها</a></li>' +
                    '<li><a href="about.html">درباره ما</a></li>' +
                    '<li><a href="contact.html">تماس با ما</a></li>' +
                  '</ul>' +
                '</div>' +
                '<div>' +
                  '<h3 class="footer-col-title">ما را دنبال کنید:</h3>' +
                  '<div class="social-links">' +
                    '<a href="contact.html" class="social-btn" aria-label="اینستاگرام"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="2" width="20" height="20" rx="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg></a>' +
                    '<a href="contact.html" class="social-btn" aria-label="تلگرام"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg></a>' +
                    '<a href="contact.html" class="social-btn" aria-label="یوتیوب"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z"/><polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02"/></svg></a>' +
                  '</div>' +
                  '<p style="font-size:0.8rem;margin-top:14px;opacity:0.8;">نسخه نمایشی Front-End — بدون پرداخت واقعی</p>' +
                '</div>' +
              '</div>' +
              '<div class="footer-bottom">' +
                '© ۱۴۰۵ فروشگاه زیبایی لوکس mr.teechnology — تمامی حقوق محفوظ است.' +
              '</div>' +
            '</div>' +
          '</footer>';
      }

      this.ensureGlobalOverlays();
      this.bindShellEvents();
    },

    ensureGlobalOverlays: function () {
      if (!document.getElementById('mrtech-mini-cart-drawer')) {
        var wrapper = document.createElement('div');
        wrapper.innerHTML =
          /* Mobile Nav Drawer */
          '<div class="mobile-drawer-backdrop" id="mobile-nav-backdrop"></div>' +
          '<aside class="mobile-drawer" id="mobile-nav-drawer" aria-label="منوی موبایل">' +
            '<div class="mobile-drawer-header">' +
              '<span class="brand-wordmark" style="font-size:1.35rem;">mr.teechnology</span>' +
              '<button type="button" class="icon-action-btn" id="close-mobile-nav-btn" aria-label="بستن منو">✕</button>' +
            '</div>' +
            '<div class="mobile-search-box">' +
              '<input type="search" id="mobile-live-search" placeholder="جستجو در محصولات..." aria-label="جستجو در موبایل">' +
              '<div class="live-search-results" id="mobile-search-results" style="position:static;width:100%;margin-top:6px;"></div>' +
            '</div>' +
            '<nav class="mobile-nav-list">' +
              '<a href="index.html">صفحه اصلی</a>' +
              '<a href="products.html">همه محصولات</a>' +
              '<a href="products.html?category=lipstick">رژ لب</a>' +
              '<a href="products.html?category=foundation">کرم پودر</a>' +
              '<a href="products.html?category=mascara">ریمل</a>' +
              '<a href="products.html?category=powder">پنکیک</a>' +
              '<a href="wishlist.html">علاقه‌مندی‌ها</a>' +
              '<a href="cart.html">سبد خرید</a>' +
              '<a href="profile.html" id="mobile-account-link">حساب کاربری / ورود</a>' +
              '<a href="about.html">درباره ما</a>' +
              '<a href="contact.html">تماس با ما</a>' +
            '</nav>' +
          '</aside>' +

          /* Mini Cart Side Drawer */
          '<div class="drawer-backdrop" id="mini-cart-backdrop"></div>' +
          '<aside class="mini-cart-drawer" id="mrtech-mini-cart-drawer" aria-label="سبد خرید سریع">' +
            '<div class="mini-cart-header">' +
              '<div class="mini-cart-title">' +
                '<span>سبد خرید شما</span>' +
                '<span class="discount-badge" id="mini-cart-count-pill">۰ کالا</span>' +
              '</div>' +
              '<button type="button" class="icon-action-btn" id="close-mini-cart-btn" aria-label="بستن سبد خرید">✕</button>' +
            '</div>' +
            '<div class="mini-cart-body" id="mini-cart-body"></div>' +
            '<div class="mini-cart-footer" id="mini-cart-footer"></div>' +
          '</aside>';

        while (wrapper.firstChild) {
          document.body.appendChild(wrapper.firstChild);
        }
      }
    },

    openMiniCart: function () {
      this.renderMiniCart();
      var drawer = document.getElementById('mrtech-mini-cart-drawer');
      var backdrop = document.getElementById('mini-cart-backdrop');
      if (drawer) drawer.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
    },

    closeMiniCart: function () {
      var drawer = document.getElementById('mrtech-mini-cart-drawer');
      var backdrop = document.getElementById('mini-cart-backdrop');
      if (drawer) drawer.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
    },

    openMobileNav: function () {
      var drawer = document.getElementById('mobile-nav-drawer');
      var backdrop = document.getElementById('mobile-nav-backdrop');
      var btn = document.getElementById('open-mobile-nav-btn');
      if (drawer) drawer.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'true');
    },

    closeMobileNav: function () {
      var drawer = document.getElementById('mobile-nav-drawer');
      var backdrop = document.getElementById('mobile-nav-backdrop');
      var btn = document.getElementById('open-mobile-nav-btn');
      if (drawer) drawer.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    },

    closeAllOverlays: function () {
      this.closeMiniCart();
      this.closeMobileNav();
      var dRes = document.getElementById('desktop-search-results');
      if (dRes) dRes.classList.remove('is-open');
      var lightbox = document.getElementById('pdp-lightbox-modal');
      if (lightbox) lightbox.classList.remove('is-open');
      var tipModal = document.getElementById('beauty-tip-modal');
      if (tipModal) tipModal.classList.remove('is-open');
    },

    bindShellEvents: function () {
      var self = this;

      var closeTop = document.getElementById('close-top-bar-btn');
      if (closeTop) {
        closeTop.addEventListener('click', function () {
          var bar = document.getElementById('top-announcement-bar');
          if (bar) bar.classList.add('is-hidden');
        });
      }

      var openCartBtn = document.getElementById('open-mini-cart-btn');
      if (openCartBtn) openCartBtn.addEventListener('click', function () { self.openMiniCart(); });

      var closeCartBtn = document.getElementById('close-mini-cart-btn');
      if (closeCartBtn) closeCartBtn.addEventListener('click', function () { self.closeMiniCart(); });

      var cartBackdrop = document.getElementById('mini-cart-backdrop');
      if (cartBackdrop) cartBackdrop.addEventListener('click', function () { self.closeMiniCart(); });

      var openMobileBtn = document.getElementById('open-mobile-nav-btn');
      if (openMobileBtn) openMobileBtn.addEventListener('click', function () { self.openMobileNav(); });

      var closeMobileBtn = document.getElementById('close-mobile-nav-btn');
      if (closeMobileBtn) closeMobileBtn.addEventListener('click', function () { self.closeMobileNav(); });

      var mobileBackdrop = document.getElementById('mobile-nav-backdrop');
      if (mobileBackdrop) mobileBackdrop.addEventListener('click', function () { self.closeMobileNav(); });

      // Live search bindings (Desktop & Mobile)
      this.setupLiveSearch('desktop-live-search', 'desktop-search-results');
      this.setupLiveSearch('mobile-live-search', 'mobile-search-results');

      // Newsletter validation
      var nlForm = document.getElementById('footer-newsletter-form');
      if (nlForm) {
        nlForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var input = document.getElementById('newsletter-email-input');
          var val = input ? input.value.trim() : '';
          if (!MrTechStore.Validation.isValidEmail(val)) {
            MrTechStore.Notifications.show('لطفاً یک نشانی ایمیل معتبر وارد کنید.', 'error');
            return;
          }
          input.value = '';
          MrTechStore.Notifications.show('ایمیل شما با موفقیت در خبرنامه mr.teechnology ثبت شد.', 'success');
        });
      }

      // Scroll elevation
      global.addEventListener('scroll', function () {
        var hdr = document.getElementById('main-site-header');
        if (hdr) {
          if (global.scrollY > 18) hdr.classList.add('is-scrolled');
          else hdr.classList.remove('is-scrolled');
        }
      }, { passive: true });
    },

    setupLiveSearch: function (inputId, resultsId) {
      var input = document.getElementById(inputId);
      var resultsBox = document.getElementById(resultsId);
      if (!input || !resultsBox) return;

      var Validation = MrTechStore.Validation;
      var Products = MrTechStore.Products;

      function runSearch() {
        var query = Validation.normalizeText(input.value);
        if (!query) {
          resultsBox.classList.remove('is-open');
          resultsBox.innerHTML = '';
          return;
        }
        var matches = Products.getAll().filter(function (p) {
          var hay = Validation.normalizeText(p.name + ' ' + p.enName + ' ' + p.brand + ' ' + p.categoryTitle);
          return hay.indexOf(query) !== -1;
        });

        if (matches.length === 0) {
          resultsBox.innerHTML =
            '<div class="search-empty-msg">محصولی با عبارت «' + Validation.escapeHTML(input.value) + '» یافت نشد.</div>';
        } else {
          resultsBox.innerHTML = matches.slice(0, 6).map(function (p) {
            return (
              '<a href="product.html?id=' + encodeURIComponent(p.id) + '" class="search-result-item">' +
                '<img src="' + Validation.escapeHTML(p.images[0]) + '" alt="' + Validation.escapeHTML(p.name) + '" class="search-result-thumb" onerror="this.src=\'' + FALLBACK_SVG + '\'">' +
                '<div class="search-result-meta">' +
                  '<div class="search-result-title">' + Validation.escapeHTML(p.name) + '</div>' +
                  '<div class="search-result-price">' + Validation.formatPrice(p.price) + '</div>' +
                '</div>' +
              '</a>'
            );
          }).join('') +
          '<a href="products.html?q=' + encodeURIComponent(input.value.trim()) + '" class="dropdown-item" style="justify-content:center;font-weight:700;color:var(--brand-primary);background:var(--bg-main);">' +
            'مشاهده همه نتایج (' + Validation.toPersianDigits(matches.length) + ') ←' +
          '</a>';
        }
        resultsBox.classList.add('is-open');
      }

      input.addEventListener('input', runSearch);
      input.addEventListener('focus', function () {
        if (input.value.trim()) runSearch();
      });
      input.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' && input.value.trim()) {
          e.preventDefault();
          global.location.href = 'products.html?q=' + encodeURIComponent(input.value.trim());
        }
      });

      document.addEventListener('click', function (e) {
        if (!resultsBox.contains(e.target) && e.target !== input) {
          resultsBox.classList.remove('is-open');
        }
      });
    },

    updateHeaderState: function () {
      var Auth = MrTechStore.Auth;
      var Cart = MrTechStore.Cart;
      var Wishlist = MrTechStore.Wishlist;
      var Validation = MrTechStore.Validation;

      var cartBadge = document.getElementById('header-cart-badge');
      var wishBadge = document.getElementById('header-wishlist-badge');
      var accBtn = document.getElementById('header-account-btn');
      var userLabel = document.getElementById('header-user-label');
      var mobileAccLink = document.getElementById('mobile-account-link');

      var summary = Cart.getCartSummary();
      if (cartBadge) cartBadge.textContent = Validation.toPersianDigits(summary.totalItems);
      if (wishBadge) wishBadge.textContent = Validation.toPersianDigits(Wishlist.getCount());

      if (Auth.isLoggedIn()) {
        var user = Auth.getCurrentUser();
        if (accBtn) {
          accBtn.href = 'profile.html';
          accBtn.classList.add('is-logged-in');
          accBtn.title = 'پروفایل کاربری: ' + user.fullName;
        }
        if (userLabel) {
          userLabel.style.display = 'inline';
          userLabel.textContent = user.fullName.split(' ')[0];
        }
        if (mobileAccLink) {
          mobileAccLink.textContent = 'پروفایل من (' + user.fullName + ')';
        }
      } else {
        if (accBtn) {
          accBtn.href = 'login.html';
          accBtn.classList.remove('is-logged-in');
          accBtn.title = 'ورود / ثبت‌نام';
        }
        if (userLabel) {
          userLabel.style.display = 'none';
          userLabel.textContent = '';
        }
        if (mobileAccLink) {
          mobileAccLink.textContent = 'ورود / ثبت‌نام';
        }
      }

      // Refresh heart states on any visible product cards
      var wishIds = Wishlist.getIds();
      var heartBtns = document.querySelectorAll('[data-wishlist-id]');
      for (var i = 0; i < heartBtns.length; i++) {
        var pid = heartBtns[i].getAttribute('data-wishlist-id');
        var active = wishIds.indexOf(pid) !== -1;
        heartBtns[i].classList.toggle('is-active', active);
        heartBtns[i].setAttribute('aria-pressed', active ? 'true' : 'false');
        heartBtns[i].innerHTML = active ? '♥' : '♡';
      }

      this.renderMiniCart();
    },

    renderMiniCart: function () {
      var bodyEl = document.getElementById('mini-cart-body');
      var footerEl = document.getElementById('mini-cart-footer');
      var pillEl = document.getElementById('mini-cart-count-pill');
      if (!bodyEl || !footerEl) return;

      var summary = MrTechStore.Cart.getCartSummary();
      var Validation = MrTechStore.Validation;

      if (pillEl) {
        pillEl.textContent = Validation.toPersianDigits(summary.totalItems) + ' کالا';
      }

      if (summary.items.length === 0) {
        bodyEl.innerHTML =
          '<div class="empty-state-box" style="margin-top:24px;">' +
            '<div style="font-size:2.2rem;">🛍️</div>' +
            '<strong>سبد خرید شما در حال حاضر خالی است</strong>' +
            '<p style="font-size:0.86rem;color:var(--text-muted);">محصولات محبوب خود را از فروشگاه انتخاب کنید.</p>' +
            '<a href="products.html" class="btn btn-primary btn-sm">مشاهده محصولات</a>' +
          '</div>';
        footerEl.innerHTML = '';
        return;
      }

      bodyEl.innerHTML = summary.items.map(function (item) {
        var p = item.product;
        return (
          '<div class="mini-cart-item">' +
            '<img src="' + Validation.escapeHTML(p.images[0]) + '" alt="' + Validation.escapeHTML(p.name) + '" class="mini-cart-thumb" onerror="this.src=\'' + FALLBACK_SVG + '\'">' +
            '<div class="mini-cart-info">' +
              '<a href="product.html?id=' + encodeURIComponent(p.id) + '" class="mini-cart-name">' + Validation.escapeHTML(p.name) + '</a>' +
              '<div class="mini-cart-price">' + Validation.formatPrice(item.rowTotal) + '</div>' +
              '<div style="display:flex;align-items:center;justify-content:space-between;gap:8px;">' +
                '<div class="qty-stepper">' +
                  '<button type="button" class="qty-btn" data-mc-dec="' + Validation.escapeHTML(p.id) + '" aria-label="کاهش تعداد">−</button>' +
                  '<span class="qty-val">' + Validation.toPersianDigits(item.qty) + '</span>' +
                  '<button type="button" class="qty-btn" data-mc-inc="' + Validation.escapeHTML(p.id) + '" aria-label="افزایش تعداد">+</button>' +
                '</div>' +
                '<button type="button" class="btn-ghost btn-sm" style="color:var(--danger);" data-mc-rem="' + Validation.escapeHTML(p.id) + '">حذف</button>' +
              '</div>' +
            '</div>' +
          '</div>'
        );
      }).join('');

      footerEl.innerHTML =
        '<div class="summary-row"><span>جمع کل کالاها:</span><strong>' + Validation.formatPrice(summary.subtotal) + '</strong></div>' +
        (summary.couponDiscount > 0
          ? '<div class="summary-row" style="color:var(--success);"><span>تخفیف کد (' + Validation.escapeHTML(summary.activeCoupon.code) + '):</span><strong>− ' + Validation.formatPrice(summary.couponDiscount) + '</strong></div>'
          : '') +
        '<div class="summary-row"><span>هزینه ارسال نمایشی:</span><span>' + (summary.isFreeShipping ? '<strong style="color:var(--success);">رایگان</strong>' : Validation.formatPrice(summary.shipping)) + '</span></div>' +
        '<div class="summary-row total"><span>مبلغ قابل پرداخت:</span><span>' + Validation.formatPrice(summary.total) + '</span></div>' +
        '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:4px;">' +
          '<a href="cart.html" class="btn btn-outline btn-sm">مشاهده سبد خرید</a>' +
          '<a href="checkout.html" class="btn btn-primary btn-sm">تسویه حساب</a>' +
        '</div>';
    },

    renderProductCard: function (product) {
      var Validation = MrTechStore.Validation;
      var Products = MrTechStore.Products;
      var Wishlist = MrTechStore.Wishlist;

      var discountPct = Products.getDiscountPercent(product);
      var isWished = Wishlist.has(product.id);
      var stars = '★★★★★';

      return (
        '<article class="product-card">' +
          '<div class="product-card-top">' +
            (discountPct > 0
              ? '<span class="discount-badge">' + Validation.toPersianDigits(discountPct) + '٪ تخفیف</span>'
              : (product.isNewest ? '<span class="discount-badge is-champagne">جدید</span>' : '<span></span>')) +
            '<button type="button" class="wishlist-toggle-btn ' + (isWished ? 'is-active' : '') + '" data-wishlist-id="' + Validation.escapeHTML(product.id) + '" aria-label="افزودن به علاقه‌مندی‌ها" aria-pressed="' + (isWished ? 'true' : 'false') + '">' +
              (isWished ? '♥' : '♡') +
            '</button>' +
          '</div>' +
          '<a href="product.html?id=' + encodeURIComponent(product.id) + '" class="product-img-link">' +
            '<img src="' + Validation.escapeHTML(product.images[0]) + '" alt="' + Validation.escapeHTML(product.name) + '" loading="lazy" onerror="this.src=\'' + FALLBACK_SVG + '\'">' +
          '</a>' +
          '<div class="product-card-body">' +
            '<div class="product-brand-tag">' + Validation.escapeHTML(product.brand) + '</div>' +
            '<h3 class="product-card-title">' +
              '<a href="product.html?id=' + encodeURIComponent(product.id) + '">' + Validation.escapeHTML(product.name) + '</a>' +
            '</h3>' +
            '<div class="product-rating">' +
              '<span class="stars-gold" aria-hidden="true">' + stars + '</span>' +
              '<span>' + Validation.toPersianDigits(product.rating) + '</span>' +
            '</div>' +
            '<div class="product-price-row">' +
              (discountPct > 0 ? '<span class="price-old">' + Validation.formatNumber(product.originalPrice) + '</span>' : '') +
              '<span class="price-final">' + Validation.formatPrice(product.price) + '</span>' +
            '</div>' +
            '<div class="product-card-cta">' +
              '<button type="button" class="btn btn-primary btn-block btn-sm" data-add-cart="' + Validation.escapeHTML(product.id) + '">' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>' +
                '<span>افزودن به سبد خرید</span>' +
              '</button>' +
            '</div>' +
          '</div>' +
        '</article>'
      );
    }
  };

  MrTechStore.UI = UI;
})(window);
