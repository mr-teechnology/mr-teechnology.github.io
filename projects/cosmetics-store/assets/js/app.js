/**
 * mr.teechnology — Application Bootstrap, Lifecycle Sync & Page Controllers (app.js)
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  function getQueryParam(key) {
    try {
      var params = new URLSearchParams(global.location.search || '');
      return params.get(key);
    } catch (e) {
      return null;
    }
  }

  function syncAllPagesState() {
    MrTechStore.UI.updateHeaderState();
    var page = document.body.getAttribute('data-page');
    if (page === 'cart') renderCartPage();
    if (page === 'checkout') renderCheckoutPage();
    if (page === 'wishlist') renderWishlistPage();
    if (page === 'login') renderLoginPage();
    if (page === 'register') renderRegisterPage();
    if (page === 'profile') renderProfilePage();
  }

  function bindGlobalDelegates() {
    document.addEventListener('click', function (e) {
      var addBtn = e.target.closest('[data-add-cart]');
      if (addBtn) {
        var pid = addBtn.getAttribute('data-add-cart');
        var res = MrTechStore.Cart.addItem(pid, 1);
        if (res.ok) {
          syncAllPagesState();
          MrTechStore.Notifications.show('«' + res.product.name + '» به سبد خرید اضافه شد.', 'success');
          MrTechStore.UI.openMiniCart();
        } else {
          MrTechStore.Notifications.show(res.message || 'خطا در افزودن به سبد خرید', 'warning');
        }
        return;
      }

      var wishBtn = e.target.closest('[data-wishlist-id]');
      if (wishBtn) {
        var wpid = wishBtn.getAttribute('data-wishlist-id');
        var wRes = MrTechStore.Wishlist.toggle(wpid);
        if (wRes.ok) {
          syncAllPagesState();
          MrTechStore.Notifications.show(
            wRes.added ? 'به لیست علاقه‌مندی‌ها اضافه شد.' : 'از لیست علاقه‌مندی‌ها حذف شد.',
            wRes.added ? 'success' : 'info'
          );
        }
        return;
      }

      var mcInc = e.target.closest('[data-mc-inc]');
      if (mcInc) {
        MrTechStore.Cart.changeQty(mcInc.getAttribute('data-mc-inc'), 1);
        syncAllPagesState();
        return;
      }
      var mcDec = e.target.closest('[data-mc-dec]');
      if (mcDec) {
        MrTechStore.Cart.changeQty(mcDec.getAttribute('data-mc-dec'), -1);
        syncAllPagesState();
        return;
      }
      var mcRem = e.target.closest('[data-mc-rem]');
      if (mcRem) {
        MrTechStore.Cart.removeItem(mcRem.getAttribute('data-mc-rem'));
        syncAllPagesState();
        MrTechStore.Notifications.show('کالا از سبد خرید حذف شد.', 'info');
        return;
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        MrTechStore.UI.closeAllOverlays();
      }
    });

    global.addEventListener('pageshow', function () {
      MrTechStore.Persistence.initPageSync();
      syncAllPagesState();
    });
    document.addEventListener('visibilitychange', function () {
      if (!document.hidden) syncAllPagesState();
    });
    global.addEventListener('storage', function () {
      syncAllPagesState();
    });
  }

  /* ========================================================================
     1. HOMEPAGE CONTROLLER (index.html)
     ======================================================================== */
  function initHomePage() {
    var Products = MrTechStore.Products;
    var UI = MrTechStore.UI;
    var Validation = MrTechStore.Validation;

    var sliderHost = document.getElementById('hero-slider-container');
    if (sliderHost) {
      var slides = Products.HERO_SLIDES;
      var activeIdx = 0;
      var intervalId = null;

      sliderHost.innerHTML =
        '<div class="hero-slider" id="hero-slider-box">' +
          '<div class="hero-slides-track">' +
            slides.map(function (s, idx) {
              return (
                '<div class="hero-slide ' + (idx === 0 ? 'is-active' : '') + '" data-slide-index="' + idx + '">' +
                  '<img src="' + Validation.escapeHTML(s.image) + '" alt="' + Validation.escapeHTML(s.alt || s.ctaText || 'بنر فروشگاه') + '" class="hero-slide-img">' +
                  '<a href="' + Validation.escapeHTML(s.ctaLink || 'products.html') + '" class="btn btn-primary hero-cta-btn ' + Validation.escapeHTML(s.placement || '') + '">' +
                    '<span>' + Validation.escapeHTML(s.ctaText || 'مشاهده محصولات') + '</span>' +
                    '<span aria-hidden="true">←</span>' +
                  '</a>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
          '<div class="hero-controls">' +
            '<button type="button" class="hero-arrow" id="hero-prev-btn" aria-label="اسلاید قبلی">›</button>' +
            '<div class="hero-dots">' +
              slides.map(function (_, idx) {
                return '<button type="button" class="hero-dot ' + (idx === 0 ? 'is-active' : '') + '" data-hero-dot="' + idx + '" aria-label="اسلاید ' + (idx + 1) + '"></button>';
              }).join('') +
            '</div>' +
            '<button type="button" class="hero-arrow" id="hero-next-btn" aria-label="اسلاید بعدی">‹</button>' +
          '</div>' +
        '</div>';

            var slideEls = sliderHost.querySelectorAll('.hero-slide');
      var dotEls = sliderHost.querySelectorAll('.hero-dot');

      function goToSlide(idx) {
        activeIdx = (idx + slides.length) % slides.length;
        for (var i = 0; i < slideEls.length; i++) {
          slideEls[i].classList.toggle('is-active', i === activeIdx);
          dotEls[i].classList.toggle('is-active', i === activeIdx);
        }
      }

      function startAuto() {
        stopAuto();
        intervalId = setInterval(function () {
          goToSlide(activeIdx + 1);
        }, 3000);
      }

      function stopAuto() {
        if (intervalId) {
          clearInterval(intervalId);
          intervalId = null;
        }
      }

      var box = document.getElementById('hero-slider-box');
      box.addEventListener('mouseenter', stopAuto);
      box.addEventListener('mouseleave', startAuto);

      document.getElementById('hero-prev-btn').addEventListener('click', function () {
        goToSlide(activeIdx - 1);
        startAuto();
      });
      document.getElementById('hero-next-btn').addEventListener('click', function () {
        goToSlide(activeIdx + 1);
        startAuto();
      });
      for (var d = 0; d < dotEls.length; d++) {
        dotEls[d].addEventListener('click', function () {
          goToSlide(Number(this.getAttribute('data-hero-dot')));
          startAuto();
        });
      }
      startAuto();
    }

    var catHost = document.getElementById('home-categories-grid');
    if (catHost) {
      catHost.innerHTML = Products.CATEGORIES.map(function (c) {
        return (
          '<a href="products.html?category=' + encodeURIComponent(c.id) + '" class="category-card" aria-label="' + Validation.escapeHTML(c.title) + '">' +
            '<img src="' + Validation.escapeHTML(c.image) + '" alt="' + Validation.escapeHTML(c.title) + '">' +
          '</a>'
        );
      }).join('');
    }

    var allProducts = Products.getAll();
    var bestHost = document.getElementById('home-bestsellers-grid');
    if (bestHost) {
      var best = allProducts.filter(function (p) { return p.isBestseller; }).slice(0, 4);
      bestHost.innerHTML = best.map(function (p) { return UI.renderProductCard(p); }).join('');
    }

    var newHost = document.getElementById('home-newest-grid');
    if (newHost) {
      var newest = allProducts.filter(function (p) { return p.isNewest; }).slice(0, 4);
      newHost.innerHTML = newest.map(function (p) { return UI.renderProductCard(p); }).join('');
    }

    var brandsHost = document.getElementById('home-brands-list');
    if (brandsHost) {
      brandsHost.innerHTML = Products.BRANDS.map(function (b) {
        return (
          '<a href="products.html?brand=' + encodeURIComponent(b.id) + '" class="brand-item-btn">' +
            Validation.escapeHTML(b.name) +
          '</a>'
        );
      }).join('');
    }

    var tipsHost = document.getElementById('home-tips-grid');
    if (tipsHost) {
      tipsHost.innerHTML = Products.BEAUTY_TIPS.map(function (t) {
        return (
          '<article class="tip-card">' +
            '<img src="' + Validation.escapeHTML(t.image) + '" alt="' + Validation.escapeHTML(t.title) + '" class="tip-card-img">' +
            '<div class="tip-card-body">' +
              '<h3 class="tip-card-title">' + Validation.escapeHTML(t.title) + '</h3>' +
              '<p class="tip-card-summary">' + Validation.escapeHTML(t.summary) + '</p>' +
              '<button type="button" class="tip-read-more" data-open-tip="' + Validation.escapeHTML(t.id) + '">مطالعه بیشتر ←</button>' +
            '</div>' +
          '</article>'
        );
      }).join('');

      tipsHost.addEventListener('click', function (e) {
        var btn = e.target.closest('[data-open-tip]');
        if (!btn) return;
        var tid = btn.getAttribute('data-open-tip');
        var tip = Products.BEAUTY_TIPS.filter(function (item) { return item.id === tid; })[0];
        if (!tip) return;

        var modal = document.getElementById('beauty-tip-modal');
        if (!modal) {
          modal = document.createElement('div');
          modal.id = 'beauty-tip-modal';
          modal.className = 'lightbox-modal';
          document.body.appendChild(modal);
        }
        modal.innerHTML =
          '<div class="lightbox-content" style="max-width:640px;align-items:flex-start;text-align:right;">' +
            '<button type="button" class="lightbox-close" id="close-tip-modal-btn" aria-label="بستن مقاله">✕</button>' +
            '<img src="' + Validation.escapeHTML(tip.image) + '" alt="' + Validation.escapeHTML(tip.title) + '" style="width:100%;max-height:240px;object-fit:cover;border-radius:12px;margin-bottom:16px;">' +
            '<span class="discount-badge is-champagne" style="margin-bottom:8px;">' + Validation.escapeHTML(tip.readTime) + '</span>' +
            '<h2 style="font-size:1.35rem;font-weight:800;margin-bottom:12px;">' + Validation.escapeHTML(tip.title) + '</h2>' +
            tip.content.map(function (para) {
              return '<p style="margin-bottom:10px;color:var(--text-primary);font-size:0.94rem;">' + Validation.escapeHTML(para) + '</p>';
            }).join('') +
            '<a href="products.html" class="btn btn-primary btn-sm" style="margin-top:8px;">مشاهده محصولات مرتبط ←</a>' +
          '</div>';
        modal.classList.add('is-open');
        document.getElementById('close-tip-modal-btn').addEventListener('click', function () {
          modal.classList.remove('is-open');
        });
        modal.addEventListener('click', function (ev) {
          if (ev.target === modal) modal.classList.remove('is-open');
        });
      });
    }
  }

  /* ========================================================================
     2. SHOP / FILTER PAGE CONTROLLER (products.html)
     ======================================================================== */
  function initShopPage() {
    var Products = MrTechStore.Products;
    var Validation = MrTechStore.Validation;
    var UI = MrTechStore.UI;

    var all = Products.getAll();
    var initialCat = getQueryParam('category') || '';
    var initialBrand = getQueryParam('brand') || '';
    var initialQ = getQueryParam('q') || '';
    var initialDiscount = getQueryParam('discount') === '1';
    var initialSort = getQueryParam('sort') || 'featured';

    var state = {
      q: initialQ,
      categories: initialCat ? [initialCat] : [],
      brands: initialBrand ? [initialBrand] : [],
      minPrice: '',
      maxPrice: '',
      discountOnly: initialDiscount,
      inStockOnly: false,
      sort: initialSort
    };

    var catListEl = document.getElementById('filter-categories-list');
    var brandListEl = document.getElementById('filter-brands-list');
    var searchInput = document.getElementById('shop-filter-search');
    var minPriceInput = document.getElementById('filter-min-price');
    var maxPriceInput = document.getElementById('filter-max-price');
    var discountCheck = document.getElementById('filter-discount-only');
    var stockCheck = document.getElementById('filter-stock-only');
    var sortSelect = document.getElementById('shop-sort-select');
    var gridEl = document.getElementById('shop-products-grid');
    var countEl = document.getElementById('shop-results-count');

    if (catListEl) {
      catListEl.innerHTML = Products.CATEGORIES.map(function (c) {
        var checked = state.categories.indexOf(c.id) !== -1 ? 'checked' : '';
        return (
          '<label class="filter-check-label">' +
            '<span>' + Validation.escapeHTML(c.title) + '</span>' +
            '<input type="checkbox" value="' + Validation.escapeHTML(c.id) + '" data-filter-cat ' + checked + '>' +
          '</label>'
        );
      }).join('');
    }

    if (brandListEl) {
      brandListEl.innerHTML = Products.BRANDS.map(function (b) {
        var checked = state.brands.indexOf(b.id) !== -1 ? 'checked' : '';
        return (
          '<label class="filter-check-label">' +
            '<span>' + Validation.escapeHTML(b.name) + '</span>' +
            '<input type="checkbox" value="' + Validation.escapeHTML(b.id) + '" data-filter-brand ' + checked + '>' +
          '</label>'
        );
      }).join('');
    }

    if (searchInput) searchInput.value = state.q;
    if (discountCheck) discountCheck.checked = state.discountOnly;
    if (sortSelect) sortSelect.value = state.sort;

    function applyFiltersAndRender() {
      var qNorm = Validation.normalizeText(state.q);
      var minP = Number(Validation.toEnglishDigits(state.minPrice)) || 0;
      var maxP = Number(Validation.toEnglishDigits(state.maxPrice)) || 0;

      var filtered = all.filter(function (p) {
        if (state.categories.length > 0 && state.categories.indexOf(p.category) === -1) return false;
        if (state.brands.length > 0 && state.brands.indexOf(p.brand) === -1) return false;
        if (minP > 0 && p.price < minP) return false;
        if (maxP > 0 && p.price > maxP) return false;
        if (state.discountOnly && Products.getDiscountPercent(p) <= 0) return false;
        if (state.inStockOnly && !p.inStock) return false;
        if (qNorm) {
          var hay = Validation.normalizeText(p.name + ' ' + p.enName + ' ' + p.brand + ' ' + p.categoryTitle);
          if (hay.indexOf(qNorm) === -1) return false;
        }
        return true;
      });

      if (state.sort === 'price-asc') {
        filtered.sort(function (a, b) { return a.price - b.price; });
      } else if (state.sort === 'price-desc') {
        filtered.sort(function (a, b) { return b.price - a.price; });
      } else if (state.sort === 'rating') {
        filtered.sort(function (a, b) { return b.rating - a.rating; });
      } else if (state.sort === 'newest') {
        filtered.sort(function (a, b) { return (b.isNewest ? 1 : 0) - (a.isNewest ? 1 : 0); });
      }

      if (countEl) {
        countEl.textContent = 'نمایش ' + Validation.toPersianDigits(filtered.length) + ' از ' + Validation.toPersianDigits(all.length) + ' محصول';
      }

      if (gridEl) {
        if (filtered.length === 0) {
          gridEl.innerHTML =
            '<div class="empty-state-box" style="grid-column:1/-1;">' +
              '<div style="font-size:2.2rem;">🔍</div>' +
              '<strong>محصولی با فیلترهای انتخاب‌شده یافت نشد</strong>' +
              '<p style="color:var(--text-muted);font-size:0.9rem;">فیلترها را تغییر دهید یا تمام فیلترها را پاک کنید.</p>' +
              '<button type="button" class="btn btn-primary btn-sm" id="empty-reset-filters-btn">پاک‌سازی همه فیلترها</button>' +
            '</div>';
          var emptyBtn = document.getElementById('empty-reset-filters-btn');
          if (emptyBtn) emptyBtn.addEventListener('click', resetFilters);
        } else {
          gridEl.innerHTML = filtered.map(function (p) { return UI.renderProductCard(p); }).join('');
        }
      }
    }

    function resetFilters() {
      state = { q: '', categories: [], brands: [], minPrice: '', maxPrice: '', discountOnly: false, inStockOnly: false, sort: 'featured' };
      if (searchInput) searchInput.value = '';
      if (minPriceInput) minPriceInput.value = '';
      if (maxPriceInput) maxPriceInput.value = '';
      if (discountCheck) discountCheck.checked = false;
      if (stockCheck) stockCheck.checked = false;
      if (sortSelect) sortSelect.value = 'featured';
      var checks = document.querySelectorAll('[data-filter-cat], [data-filter-brand]');
      for (var i = 0; i < checks.length; i++) checks[i].checked = false;
      applyFiltersAndRender();
    }

    if (searchInput) {
      searchInput.addEventListener('input', function () {
        state.q = searchInput.value;
        applyFiltersAndRender();
      });
    }
    if (catListEl) {
      catListEl.addEventListener('change', function () {
        var checked = catListEl.querySelectorAll('input:checked');
        state.categories = Array.prototype.map.call(checked, function (el) { return el.value; });
        applyFiltersAndRender();
      });
    }
    if (brandListEl) {
      brandListEl.addEventListener('change', function () {
        var checked = brandListEl.querySelectorAll('input:checked');
        state.brands = Array.prototype.map.call(checked, function (el) { return el.value; });
        applyFiltersAndRender();
      });
    }
    if (minPriceInput) {
      minPriceInput.addEventListener('input', function () { state.minPrice = minPriceInput.value; applyFiltersAndRender(); });
    }
    if (maxPriceInput) {
      maxPriceInput.addEventListener('input', function () { state.maxPrice = maxPriceInput.value; applyFiltersAndRender(); });
    }
    if (discountCheck) {
      discountCheck.addEventListener('change', function () { state.discountOnly = discountCheck.checked; applyFiltersAndRender(); });
    }
    if (stockCheck) {
      stockCheck.addEventListener('change', function () { state.inStockOnly = stockCheck.checked; applyFiltersAndRender(); });
    }
    if (sortSelect) {
      sortSelect.addEventListener('change', function () { state.sort = sortSelect.value; applyFiltersAndRender(); });
    }
    var resetBtn = document.getElementById('reset-all-filters-btn');
    if (resetBtn) resetBtn.addEventListener('click', resetFilters);

    applyFiltersAndRender();
  }

  /* ========================================================================
     3. PRODUCT DETAIL PAGE CONTROLLER (product.html) — 3D Stage & Gallery
     ======================================================================== */
  function initProductDetailPage() {
    var Products = MrTechStore.Products;
    var Validation = MrTechStore.Validation;
    var Wishlist = MrTechStore.Wishlist;
    var UI = MrTechStore.UI;

    var all = Products.getAll();
    var prodId = getQueryParam('id') || all[0].id;
    var product = Products.getById(prodId) || all[0];

    document.title = product.name + ' | فروشگاه زیبایی لوکس mr.teechnology';

    var breadcrumbEl = document.getElementById('pdp-breadcrumb');
    if (breadcrumbEl) {
      breadcrumbEl.innerHTML =
        '<a href="index.html">خانه</a> <span>›</span> ' +
        '<a href="products.html">محصولات</a> <span>›</span> ' +
        '<a href="products.html?category=' + encodeURIComponent(product.category) + '">' + Validation.escapeHTML(product.categoryTitle) + '</a> <span>›</span> ' +
        '<span>' + Validation.escapeHTML(product.name) + '</span>';
    }

    var activeImageIdx = 0;
    var selectedQty = 1;
    var activeTab = 'desc';

    function renderMainPdp() {
      var host = document.getElementById('pdp-main-host');
      if (!host) return;
      var discountPct = Products.getDiscountPercent(product);
      var isWished = Wishlist.has(product.id);
      var reviews = Products.getReviews(product.id);

      host.innerHTML =
        '<div class="pdp-card">' +
          '<div class="pdp-gallery">' +
            '<div class="pdp-thumbs">' +
              product.images.map(function (imgSrc, idx) {
                return (
                  '<button type="button" class="pdp-thumb-btn ' + (idx === activeImageIdx ? 'is-active' : '') + '" data-pdp-thumb="' + idx + '" aria-label="تصویر ' + (idx + 1) + '">' +
                    '<img src="' + Validation.escapeHTML(imgSrc) + '" alt="' + Validation.escapeHTML(product.name) + '" onerror="this.src=\'' + UI.FALLBACK_SVG + '\'">' +
                  '</button>'
                );
              }).join('') +
            '</div>' +

            '<div class="product-3d-stage" id="pdp-3d-stage" title="برای بزرگ‌نمایی کلیک کنید یا ماوس را حرکت دهید">' +
              '<span class="pdp-3d-badge">نمای سه‌بعدی تعاملی 3D</span>' +
              '<div class="product-3d-card is-floating" id="pdp-3d-card">' +
                '<img src="' + Validation.escapeHTML(product.images[activeImageIdx]) + '" alt="' + Validation.escapeHTML(product.name) + '" class="product-3d-img" id="pdp-main-img" onerror="this.src=\'' + UI.FALLBACK_SVG + '\'">' +
              '</div>' +
              '<button type="button" class="pdp-zoom-btn" id="pdp-open-zoom-btn" aria-label="بزرگ‌نمایی تمام‌صفحه">' +
                '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>' +
              '</button>' +
            '</div>' +
          '</div>' +

          '<div class="pdp-info">' +
            '<div class="pdp-title-row">' +
              '<div>' +
                '<span class="product-brand-tag">' + Validation.escapeHTML(product.brand) + ' • کد: ' + Validation.escapeHTML(product.sku) + '</span>' +
                '<h1 class="pdp-title">' + Validation.escapeHTML(product.name) + '</h1>' +
              '</div>' +
              '<button type="button" class="wishlist-toggle-btn ' + (isWished ? 'is-active' : '') + '" data-wishlist-id="' + Validation.escapeHTML(product.id) + '" style="width:42px;height:42px;font-size:1.25rem;" aria-label="علاقه‌مندی">' +
                (isWished ? '♥' : '♡') +
              '</button>' +
            '</div>' +

            '<div class="product-rating" style="justify-content:flex-start;">' +
              '<span class="stars-gold">★★★★★</span>' +
              '<strong>' + Validation.toPersianDigits(product.rating) + '</strong>' +
              '<span>(' + Validation.toPersianDigits(reviews.length) + ' نظر مشتری)</span>' +
            '</div>' +

            '<p style="color:var(--text-muted);font-size:0.95rem;">' + Validation.escapeHTML(product.shortDesc) + '</p>' +

            '<div class="pdp-features-row">' +
              product.features.map(function (feat) {
                return '<span class="feature-pill">✦ ' + Validation.escapeHTML(feat) + '</span>';
              }).join('') +
            '</div>' +

            '<div class="pdp-price-box">' +
              (discountPct > 0 ? '<span class="discount-badge">' + Validation.toPersianDigits(discountPct) + '٪ تخفیف</span>' : '') +
              (discountPct > 0 ? '<span class="price-old" style="font-size:1.05rem;">' + Validation.formatNumber(product.originalPrice) + '</span>' : '') +
              '<span class="pdp-final-price">' + Validation.formatPrice(product.price) + '</span>' +
            '</div>' +

            '<div style="color:var(--success);font-weight:700;font-size:0.9rem;">✓ موجود در انبار — آماده ارسال</div>' +

            '<div class="pdp-actions-row">' +
              '<div class="qty-stepper" style="height:46px;padding-inline:6px;">' +
                '<button type="button" class="qty-btn" id="pdp-qty-dec" aria-label="کاهش تعداد">−</button>' +
                '<span class="qty-val" id="pdp-qty-val" style="font-size:1rem;min-width:34px;">' + Validation.toPersianDigits(selectedQty) + '</span>' +
                '<button type="button" class="qty-btn" id="pdp-qty-inc" aria-label="افزایش تعداد">+</button>' +
              '</div>' +
              '<button type="button" class="btn btn-primary btn-lg" id="pdp-add-cart-btn" style="flex:1;">' +
                '🛒 افزودن به سبد خرید' +
              '</button>' +
            '</div>' +

            '<button type="button" class="btn btn-outline btn-block" data-wishlist-id="' + Validation.escapeHTML(product.id) + '">' +
              (isWished ? '♥ موجود در لیست علاقه‌مندی‌ها' : '♡ افزودن به علاقه‌مندی‌ها') +
            '</button>' +
          '</div>' +
        '</div>';

      var thumbBtns = host.querySelectorAll('[data-pdp-thumb]');
      for (var t = 0; t < thumbBtns.length; t++) {
        thumbBtns[t].addEventListener('click', function () {
          var nextIdx = Number(this.getAttribute('data-pdp-thumb'));
          if (nextIdx === activeImageIdx) return;
          activeImageIdx = nextIdx;
          var mainImg = document.getElementById('pdp-main-img');
          var card3d = document.getElementById('pdp-3d-card');
          if (mainImg) mainImg.src = product.images[activeImageIdx];
          if (card3d) {
            card3d.classList.remove('is-flipping');
            void card3d.offsetWidth;
            card3d.classList.add('is-flipping');
          }
          for (var k = 0; k < thumbBtns.length; k++) {
            thumbBtns[k].classList.toggle('is-active', k === activeImageIdx);
          }
        });
      }

      var stage = document.getElementById('pdp-3d-stage');
      var card3d = document.getElementById('pdp-3d-card');
      var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (stage && card3d && !prefersReduced) {
        stage.addEventListener('mousemove', function (ev) {
          var rect = stage.getBoundingClientRect();
          var relX = (ev.clientX - rect.left) / rect.width - 0.5;
          var relY = (ev.clientY - rect.top) / rect.height - 0.5;
          var rotY = relX * 26;
          var rotX = -relY * 22;
          card3d.classList.remove('is-floating');
          card3d.style.transform = 'rotateX(' + rotX.toFixed(1) + 'deg) rotateY(' + rotY.toFixed(1) + 'deg) scale(1.04)';
        });
        stage.addEventListener('mouseleave', function () {
          card3d.style.transform = '';
          card3d.classList.add('is-floating');
        });
      }

      function openLightbox() {
        var modal = document.getElementById('pdp-lightbox-modal');
        if (!modal) {
          modal = document.createElement('div');
          modal.id = 'pdp-lightbox-modal';
          modal.className = 'lightbox-modal';
          document.body.appendChild(modal);
        }
        modal.innerHTML =
          '<div class="lightbox-content">' +
            '<button type="button" class="lightbox-close" id="close-lightbox-btn" aria-label="بستن بزرگ‌نمایی">✕</button>' +
            '<img src="' + Validation.escapeHTML(product.images[activeImageIdx]) + '" alt="' + Validation.escapeHTML(product.name) + '">' +
            '<p style="margin-top:12px;font-weight:700;">' + Validation.escapeHTML(product.name) + '</p>' +
          '</div>';
        modal.classList.add('is-open');
        document.getElementById('close-lightbox-btn').addEventListener('click', function () {
          modal.classList.remove('is-open');
        });
        modal.addEventListener('click', function (ev) {
          if (ev.target === modal) modal.classList.remove('is-open');
        });
      }

      if (stage) {
        stage.addEventListener('click', openLightbox);
      }

      document.getElementById('pdp-qty-dec').addEventListener('click', function () {
        selectedQty = Math.max(1, selectedQty - 1);
        document.getElementById('pdp-qty-val').textContent = Validation.toPersianDigits(selectedQty);
      });
      document.getElementById('pdp-qty-inc').addEventListener('click', function () {
        selectedQty = Math.min(20, selectedQty + 1);
        document.getElementById('pdp-qty-val').textContent = Validation.toPersianDigits(selectedQty);
      });
      document.getElementById('pdp-add-cart-btn').addEventListener('click', function () {
        var res = MrTechStore.Cart.addItem(product.id, selectedQty);
        if (res.ok) {
          syncAllPagesState();
          MrTechStore.Notifications.show(Validation.toPersianDigits(selectedQty) + ' عدد از «' + product.name + '» به سبد خرید اضافه شد.', 'success');
          MrTechStore.UI.openMiniCart();
        } else {
          MrTechStore.Notifications.show(res.message, 'warning');
        }
      });
    }

    function renderPdpTabs() {
      var tabsHost = document.getElementById('pdp-tabs-host');
      if (!tabsHost) return;
      var reviews = Products.getReviews(product.id);
      var currentUser = MrTechStore.Auth.getCurrentUser();

      var panelHtml = '';
      if (activeTab === 'desc') {
        panelHtml =
          '<h3 style="font-size:1.15rem;font-weight:800;margin-bottom:10px;">معرفی محصول</h3>' +
          '<p style="line-height:1.85;color:var(--text-primary);">' + Validation.escapeHTML(product.description) + '</p>';
      } else if (activeTab === 'specs') {
        panelHtml =
          '<h3 style="font-size:1.15rem;font-weight:800;margin-bottom:12px;">مشخصات فنی</h3>' +
          '<table class="specs-table"><tbody>' +
            Object.keys(product.specs).map(function (k) {
              return '<tr><th>' + Validation.escapeHTML(k) + '</th><td>' + Validation.escapeHTML(product.specs[k]) + '</td></tr>';
            }).join('') +
          '</tbody></table>';
      } else {
        panelHtml =
          '<h3 style="font-size:1.15rem;font-weight:800;margin-bottom:12px;">دیدگاه خریداران (' + Validation.toPersianDigits(reviews.length) + ')</h3>' +
          '<form id="pdp-review-form" style="background:var(--bg-main);padding:16px;border-radius:14px;margin-bottom:20px;" novalidate>' +
            '<div class="form-grid-2">' +
              '<div class="form-group">' +
                '<label class="form-label" for="rev-author">نام شما <span class="req">*</span></label>' +
                '<input type="text" id="rev-author" class="form-control" value="' + Validation.escapeHTML(currentUser ? currentUser.fullName : '') + '" placeholder="نام و نام خانوادگی">' +
                '<div class="field-error" id="rev-author-err"></div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="rev-rating">امتیاز شما</label>' +
                '<select id="rev-rating" class="form-control">' +
                  '<option value="5">۵ ستاره — عالی</option>' +
                  '<option value="4">۴ ستاره — بسیار خوب</option>' +
                  '<option value="3">۳ ستاره — متوسط</option>' +
                '</select>' +
              '</div>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="rev-comment">متن دیدگاه <span class="req">*</span></label>' +
              '<textarea id="rev-comment" rows="3" class="form-control" placeholder="تجربه خود از استفاده از این محصول را بنویسید..."></textarea>' +
              '<div class="field-error" id="rev-comment-err"></div>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary btn-sm">ثبت دیدگاه</button>' +
          '</form>' +
          '<div style="display:flex;flex-direction:column;gap:12px;">' +
            reviews.map(function (r) {
              return (
                '<div style="border:1px solid var(--border-soft);border-radius:12px;padding:14px;">' +
                  '<div style="display:flex;justify-content:space-between;margin-bottom:6px;">' +
                    '<strong>' + Validation.escapeHTML(r.author) + '</strong>' +
                    '<span style="font-size:0.8rem;color:var(--text-muted);">' + Validation.escapeHTML(r.date) + '</span>' +
                  '</div>' +
                  '<div class="stars-gold" style="font-size:0.85rem;margin-bottom:4px;">' + '★'.repeat(r.rating || 5) + '</div>' +
                  '<p style="font-size:0.9rem;">' + Validation.escapeHTML(r.comment) + '</p>' +
                '</div>'
              );
            }).join('') +
          '</div>';
      }

      tabsHost.innerHTML =
        '<div class="tabs-card">' +
          '<div class="tabs-nav" role="tablist">' +
            '<button type="button" class="tab-btn ' + (activeTab === 'desc' ? 'is-active' : '') + '" data-pdp-tab="desc">توضیحات محصول</button>' +
            '<button type="button" class="tab-btn ' + (activeTab === 'specs' ? 'is-active' : '') + '" data-pdp-tab="specs">مشخصات فنی</button>' +
            '<button type="button" class="tab-btn ' + (activeTab === 'reviews' ? 'is-active' : '') + '" data-pdp-tab="reviews">نظرات کاربران (' + Validation.toPersianDigits(reviews.length) + ')</button>' +
          '</div>' +
          '<div>' + panelHtml + '</div>' +
        '</div>';

      var tabBtns = tabsHost.querySelectorAll('[data-pdp-tab]');
      for (var i = 0; i < tabBtns.length; i++) {
        tabBtns[i].addEventListener('click', function () {
          activeTab = this.getAttribute('data-pdp-tab');
          renderPdpTabs();
        });
      }

      var revForm = document.getElementById('pdp-review-form');
      if (revForm) {
        revForm.addEventListener('submit', function (e) {
          e.preventDefault();
          var authorEl = document.getElementById('rev-author');
          var commentEl = document.getElementById('rev-comment');
          var ratingEl = document.getElementById('rev-rating');

          var author = authorEl.value.trim();
          var comment = commentEl.value.trim();
          Validation.clearFormErrors(revForm);

          if (author.length < 2) {
            Validation.showFieldError(authorEl, document.getElementById('rev-author-err'), 'لطفاً نام خود را وارد کنید.');
            return;
          }
          if (comment.length < 5) {
            Validation.showFieldError(commentEl, document.getElementById('rev-comment-err'), 'متن دیدگاه باید حداقل ۵ کاراکتر باشد.');
            return;
          }

          Products.addReview(product.id, {
            id: 'rev-' + Date.now(),
            author: author,
            rating: Number(ratingEl.value) || 5,
            date: '۱۴۰۵/۰۹/۱۵',
            comment: comment
          });

          activeTab = 'reviews';
          renderMainPdp();
          renderPdpTabs();
          MrTechStore.Notifications.show('دیدگاه شما با موفقیت ثبت شد.', 'success');
        });
      }
    }

    var relHost = document.getElementById('pdp-related-grid');
    if (relHost) {
      var related = all.filter(function (p) {
        return p.id !== product.id && (p.category === product.category || p.brand === product.brand);
      }).slice(0, 4);
      relHost.innerHTML = related.map(function (p) { return UI.renderProductCard(p); }).join('');
    }

    renderMainPdp();
    renderPdpTabs();
  }

  /* ========================================================================
     4. FULL CART PAGE CONTROLLER (cart.html)
     ======================================================================== */
  function renderCartPage() {
    var host = document.getElementById('cart-page-host');
    if (!host) return;

    var Cart = MrTechStore.Cart;
    var Validation = MrTechStore.Validation;
    var UI = MrTechStore.UI;
    var summary = Cart.getCartSummary();

    if (summary.items.length === 0) {
      host.innerHTML =
        '<div class="empty-state-box">' +
          '<div style="font-size:3rem;">🛍️</div>' +
          '<h2 style="font-size:1.3rem;">سبد خرید شما خالی است</h2>' +
          '<p style="color:var(--text-muted);">می‌توانید از میان محصولات متنوع آرایشی mr.teechnology انتخاب کنید.</p>' +
          '<a href="products.html" class="btn btn-primary">بازگشت به فروشگاه</a>' +
        '</div>';
      return;
    }

    host.innerHTML =
      '<div class="two-col-layout">' +
        '<div class="surface-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border-soft);">' +
            '<h2 style="font-size:1.15rem;font-weight:800;">اقلام سبد خرید (' + Validation.toPersianDigits(summary.totalItems) + ' عدد)</h2>' +
            '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger);" id="clear-entire-cart-btn">حذف کل سبد خرید</button>' +
          '</div>' +
          '<div>' +
            summary.items.map(function (item) {
              var p = item.product;
              return (
                '<div class="cart-table-row">' +
                  '<img src="' + Validation.escapeHTML(p.images[0]) + '" alt="' + Validation.escapeHTML(p.name) + '" style="width:76px;height:76px;object-fit:contain;background:var(--bg-main);border-radius:10px;padding:6px;" onerror="this.src=\'' + UI.FALLBACK_SVG + '\'">' +
                  '<div>' +
                    '<div class="product-brand-tag">' + Validation.escapeHTML(p.brand) + '</div>' +
                    '<a href="product.html?id=' + encodeURIComponent(p.id) + '" style="font-weight:700;font-size:0.95rem;">' + Validation.escapeHTML(p.name) + '</a>' +
                    '<div style="font-size:0.84rem;color:var(--text-muted);margin-top:4px;">قیمت واحد: ' + Validation.formatPrice(item.unitPrice) + '</div>' +
                  '</div>' +
                  '<div class="qty-stepper">' +
                    '<button type="button" class="qty-btn" data-cart-dec="' + Validation.escapeHTML(p.id) + '">−</button>' +
                    '<span class="qty-val">' + Validation.toPersianDigits(item.qty) + '</span>' +
                    '<button type="button" class="qty-btn" data-cart-inc="' + Validation.escapeHTML(p.id) + '">+</button>' +
                  '</div>' +
                  '<strong style="color:var(--brand-primary);font-size:0.98rem;">' + Validation.formatPrice(item.rowTotal) + '</strong>' +
                  '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger);" data-cart-rem="' + Validation.escapeHTML(p.id) + '">حذف</button>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
        '</div>' +

        '<aside class="sticky-summary-card">' +
          '<h2 style="font-size:1.1rem;font-weight:800;margin-bottom:14px;">خلاصه صورت‌حساب</h2>' +
          '<form id="cart-coupon-form" style="display:flex;gap:8px;margin-bottom:16px;" novalidate>' +
            '<input type="text" id="cart-coupon-input" class="form-control" placeholder="کد تخفیف (مثلاً MRTECH10)" value="' + (summary.activeCoupon ? Validation.escapeHTML(summary.activeCoupon.code) : '') + '">' +
            '<button type="submit" class="btn btn-outline btn-sm">اعمال</button>' +
          '</form>' +
          (summary.activeCoupon
            ? '<div style="background:var(--success-bg);color:var(--success);padding:8px 12px;border-radius:10px;font-size:0.84rem;display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;">' +
                '<span>✓ کد <strong>' + Validation.escapeHTML(summary.activeCoupon.code) + '</strong> فعال است</span>' +
                '<button type="button" id="remove-coupon-btn" style="font-weight:700;text-decoration:underline;">حذف کد</button>' +
              '</div>'
            : '') +
          '<div style="display:flex;flex-direction:column;gap:10px;">' +
            '<div class="summary-row"><span>جمع قیمت اصلی کالاها:</span><span>' + Validation.formatPrice(summary.originalSubtotal) + '</span></div>' +
            (summary.productSavings > 0
              ? '<div class="summary-row" style="color:var(--success);"><span>سود شما از تخفیف محصولات:</span><span>− ' + Validation.formatPrice(summary.productSavings) + '</span></div>'
              : '') +
            '<div class="summary-row"><span>جمع کل پس از تخفیف کالا:</span><strong>' + Validation.formatPrice(summary.subtotal) + '</strong></div>' +
            (summary.couponDiscount > 0
              ? '<div class="summary-row" style="color:var(--success);"><span>تخفیف کد تخفیف:</span><span>− ' + Validation.formatPrice(summary.couponDiscount) + '</span></div>'
              : '') +
            '<div class="summary-row"><span>هزینه ارسال:</span><span>' + (summary.isFreeShipping ? '<strong style="color:var(--success);">رایگان</strong>' : Validation.formatPrice(summary.shipping)) + '</span></div>' +
            '<div class="summary-row total"><span>مبلغ نهایی قابل پرداخت:</span><span>' + Validation.formatPrice(summary.total) + '</span></div>' +
          '</div>' +
          '<a href="checkout.html" class="btn btn-primary btn-block btn-lg" style="margin-top:18px;">ادامه و تسویه حساب ←</a>' +
        '</aside>' +
      '</div>';

    host.querySelectorAll('[data-cart-inc]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Cart.changeQty(btn.getAttribute('data-cart-inc'), 1);
        syncAllPagesState();
      });
    });
    host.querySelectorAll('[data-cart-dec]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Cart.changeQty(btn.getAttribute('data-cart-dec'), -1);
        syncAllPagesState();
      });
    });
    host.querySelectorAll('[data-cart-rem]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        Cart.removeItem(btn.getAttribute('data-cart-rem'));
        syncAllPagesState();
        MrTechStore.Notifications.show('محصول از سبد خرید حذف شد.', 'info');
      });
    });

    var clearBtn = document.getElementById('clear-entire-cart-btn');
    if (clearBtn) {
      clearBtn.addEventListener('click', function () {
        Cart.clearCart();
        syncAllPagesState();
        MrTechStore.Notifications.show('کل سبد خرید پاک شد.', 'info');
      });
    }

    var couponForm = document.getElementById('cart-coupon-form');
    if (couponForm) {
      couponForm.addEventListener('submit', function (e) {
        e.preventDefault();
        var code = document.getElementById('cart-coupon-input').value;
        var res = Cart.applyCoupon(code);
        if (res.ok) {
          syncAllPagesState();
          MrTechStore.Notifications.show('کد تخفیف ' + res.coupon.code + ' با موفقیت اعمال شد.', 'success');
        } else {
          MrTechStore.Notifications.show(res.message, 'error');
        }
      });
    }

    var remCouponBtn = document.getElementById('remove-coupon-btn');
    if (remCouponBtn) {
      remCouponBtn.addEventListener('click', function () {
        Cart.removeCoupon();
        syncAllPagesState();
        MrTechStore.Notifications.show('کد تخفیف حذف شد.', 'info');
      });
    }
  }

  /* ========================================================================
     5. CHECKOUT PAGE CONTROLLER (checkout.html)
     ======================================================================== */
  var completedOrderState = null;

  function renderCheckoutPage() {
    var host = document.getElementById('checkout-page-host');
    if (!host) return;

    var Cart = MrTechStore.Cart;
    var Auth = MrTechStore.Auth;
    var Checkout = MrTechStore.Checkout;
    var Validation = MrTechStore.Validation;

    if (completedOrderState) {
      var ord = completedOrderState;
      host.innerHTML =
        '<div class="surface-card" style="max-width:680px;margin:0 auto;text-align:center;">' +
          '<div style="width:64px;height:64px;border-radius:50%;background:var(--success-bg);color:var(--success);display:inline-flex;align-items:center;justify-content:center;font-size:2rem;margin-bottom:12px;">✓</div>' +
          '<h2 style="font-size:1.5rem;font-weight:800;margin-bottom:6px;">سفارش شما با موفقیت ثبت شد</h2>' +
          '<p style="color:var(--text-muted);margin-bottom:16px;">سفارش شما با موفقیت در سیستم ثبت شد.</p>' +
          '<div style="background:var(--bg-section);border-radius:14px;padding:16px;margin-bottom:20px;text-align:right;">' +
            '<div class="summary-row" style="margin-bottom:8px;"><span>کد پیگیری سفارش:</span><strong style="color:var(--brand-primary);font-size:1.05rem;">' + Validation.escapeHTML(ord.orderId) + '</strong></div>' +
            '<div class="summary-row" style="margin-bottom:8px;"><span>وضعیت سفارش:</span><span class="discount-badge is-champagne">' + Validation.escapeHTML(ord.status) + '</span></div>' +
            '<div class="summary-row" style="margin-bottom:8px;"><span>تحویل‌گیرنده:</span><strong>' + Validation.escapeHTML(ord.recipient.fullName) + ' (' + Validation.escapeHTML(ord.recipient.mobile) + ')</strong></div>' +
            '<div class="summary-row" style="margin-bottom:8px;"><span>نشانی ارسال:</span><span>' + Validation.escapeHTML(ord.recipient.city + ' - ' + ord.recipient.address) + '</span></div>' +
            '<div class="summary-row total"><span>مبلغ کل سفارش:</span><span>' + Validation.formatPrice(ord.financials.total) + '</span></div>' +
          '</div>' +
          '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
            '<a href="profile.html" class="btn btn-primary">مشاهده در تاریخچه سفارش‌ها</a>' +
            '<a href="products.html" class="btn btn-outline">بازگشت به فروشگاه</a>' +
          '</div>' +
        '</div>';
      return;
    }

    var summary = Cart.getCartSummary();
    if (summary.items.length === 0) {
      host.innerHTML =
        '<div class="empty-state-box">' +
          '<div style="font-size:2.6rem;">📦</div>' +
          '<h2>سبد خرید شما برای تسویه حساب خالی است</h2>' +
          '<a href="products.html" class="btn btn-primary">انتخاب محصولات</a>' +
        '</div>';
      return;
    }

    var user = Auth.isLoggedIn() ? Auth.getCurrentUser() : null;
    var selectedShipping = Cart.getSelectedShippingMethod().id;

    host.innerHTML =
      '<div class="two-col-layout">' +
        '<form class="surface-card" id="demo-checkout-form" novalidate>' +
          '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:16px;">' +
            '<h2 style="font-size:1.15rem;font-weight:800;">مشخصات گیرنده و آدرس ارسال</h2>' +
            (user ? '<span class="discount-badge is-champagne">' + Validation.escapeHTML(user.fullName) + '</span>' : '<a href="login.html" style="font-size:0.84rem;color:var(--brand-primary);font-weight:700;">ورود برای تکمیل خودکار ←</a>') +
          '</div>' +

          '<div class="form-grid-2">' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-fullname">نام و نام خانوادگی گیرنده <span class="req">*</span></label>' +
              '<input type="text" id="co-fullname" class="form-control" value="' + Validation.escapeHTML(user ? user.fullName : '') + '" placeholder="نام و نام خانوادگی">' +
              '<div class="field-error" id="co-fullname-err"></div>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-mobile">شماره موبایل <span class="req">*</span></label>' +
              '<input type="tel" id="co-mobile" class="form-control" value="' + Validation.escapeHTML(user ? user.mobile : '') + '" placeholder="09123456789">' +
              '<div class="field-error" id="co-mobile-err"></div>' +
            '</div>' +
          '</div>' +

          '<div class="form-grid-2">' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-city">شهر <span class="req">*</span></label>' +
              '<input type="text" id="co-city" class="form-control" value="' + Validation.escapeHTML(user ? user.city : '') + '" placeholder="تهران">' +
              '<div class="field-error" id="co-city-err"></div>' +
            '</div>' +
            '<div class="form-group">' +
              '<label class="form-label" for="co-postal">کد پستی ۱۰ رقمی <span class="req">*</span></label>' +
              '<input type="text" id="co-postal" class="form-control" value="' + Validation.escapeHTML(user ? user.postalCode : '') + '" placeholder="1967843115">' +
              '<div class="field-error" id="co-postal-err"></div>' +
            '</div>' +
          '</div>' +

          '<div class="form-group">' +
            '<label class="form-label" for="co-address">نشانی کامل پستی <span class="req">*</span></label>' +
            '<textarea id="co-address" rows="2" class="form-control" placeholder="خیابان، کوچه، پلاک، واحد">' + Validation.escapeHTML(user ? user.address : '') + '</textarea>' +
            '<div class="field-error" id="co-address-err"></div>' +
          '</div>' +

          '<div class="form-group">' +
            '<label class="form-label">انتخاب روش ارسال</label>' +
            '<div style="display:flex;flex-direction:column;gap:8px;">' +
              Object.keys(Cart.SHIPPING_METHODS).map(function (key) {
                var m = Cart.SHIPPING_METHODS[key];
                return (
                  '<label style="display:flex;align-items:center;justify-content:space-between;padding:12px;border:1.5px solid var(--border-rose);border-radius:12px;cursor:pointer;">' +
                    '<span style="display:flex;align-items:center;gap:8px;">' +
                      '<input type="radio" name="shippingMethod" value="' + m.id + '" ' + (selectedShipping === m.id ? 'checked' : '') + ' style="accent-color:var(--brand-primary);">' +
                      '<span>' + Validation.escapeHTML(m.title) + '</span>' +
                    '</span>' +
                    '<strong>' + (summary.isFreeShipping ? 'رایگان' : Validation.formatPrice(m.baseCost)) + '</strong>' +
                  '</label>'
                );
              }).join('') +
            '</div>' +
          '</div>' +

          '<div class="form-group">' +
            '<label class="form-label" for="co-note">توضیحات تکمیلی سفارش (اختیاری)</label>' +
            '<input type="text" id="co-note" class="form-control" placeholder="زمان مناسب تحویل بسته">' +
          '</div>' +

          '<button type="submit" id="submit-demo-order-btn" class="btn btn-primary btn-block btn-lg">ثبت نهایی سفارش</button>' +
        '</form>' +

        '<aside class="sticky-summary-card">' +
          '<h2 style="font-size:1.1rem;font-weight:800;margin-bottom:14px;">مرور اقلام سفارش</h2>' +
          '<div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px;border-bottom:1px solid var(--border-soft);padding-bottom:12px;">' +
            summary.items.map(function (it) {
              return (
                '<div class="summary-row" style="font-size:0.86rem;">' +
                  '<span>' + Validation.escapeHTML(it.product.name) + ' × ' + Validation.toPersianDigits(it.qty) + '</span>' +
                  '<strong>' + Validation.formatPrice(it.rowTotal) + '</strong>' +
                '</div>'
              );
            }).join('') +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:8px;">' +
            '<div class="summary-row"><span>جمع کل کالاها:</span><span>' + Validation.formatPrice(summary.subtotal) + '</span></div>' +
            (summary.couponDiscount > 0
              ? '<div class="summary-row" style="color:var(--success);"><span>کد تخفیف (' + Validation.escapeHTML(summary.activeCoupon.code) + '):</span><span>− ' + Validation.formatPrice(summary.couponDiscount) + '</span></div>'
              : '') +
            '<div class="summary-row"><span>هزینه ارسال:</span><span>' + (summary.isFreeShipping ? '<strong style="color:var(--success);">رایگان</strong>' : Validation.formatPrice(summary.shipping)) + '</span></div>' +
            '<div class="summary-row total"><span>مبلغ نهایی:</span><span>' + Validation.formatPrice(summary.total) + '</span></div>' +
          '</div>' +
        '</aside>' +
      '</div>';

    var radios = host.querySelectorAll('input[name="shippingMethod"]');
    for (var r = 0; r < radios.length; r++) {
      radios[r].addEventListener('change', function () {
        Cart.setSelectedShippingMethod(this.value);
        syncAllPagesState();
      });
    }

    var form = document.getElementById('demo-checkout-form');
    var isSubmitting = false;
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        if (isSubmitting) return;
        Validation.clearFormErrors(form);

        var submitBtn = document.getElementById('submit-demo-order-btn');
        isSubmitting = true;
        if (submitBtn) submitBtn.disabled = true;

        var res = Checkout.submitDemoOrder({
          fullName: document.getElementById('co-fullname').value,
          mobile: document.getElementById('co-mobile').value,
          city: document.getElementById('co-city').value,
          postalCode: document.getElementById('co-postal').value,
          address: document.getElementById('co-address').value,
          note: document.getElementById('co-note').value
        });

        isSubmitting = false;
        if (submitBtn) submitBtn.disabled = false;

        if (!res.ok) {
          if (res.field) {
            var map = {
              fullName: ['co-fullname', 'co-fullname-err'],
              mobile: ['co-mobile', 'co-mobile-err'],
              city: ['co-city', 'co-city-err'],
              postalCode: ['co-postal', 'co-postal-err'],
              address: ['co-address', 'co-address-err']
            };
            if (map[res.field]) {
              Validation.showFieldError(document.getElementById(map[res.field][0]), document.getElementById(map[res.field][1]), res.message);
            }
          }
          MrTechStore.Notifications.show(res.message, 'error');
          return;
        }

        completedOrderState = res.order;
        syncAllPagesState();
        MrTechStore.Notifications.show('سفارش با کد ' + res.order.orderId + ' ثبت شد.', 'success');
      });
    }
  }

  /* ========================================================================
     6. WISHLIST PAGE CONTROLLER (wishlist.html)
     ======================================================================== */
  function renderWishlistPage() {
    var host = document.getElementById('wishlist-page-host');
    if (!host) return;
    var Wishlist = MrTechStore.Wishlist;
    var UI = MrTechStore.UI;
    var Validation = MrTechStore.Validation;
    var items = Wishlist.getProducts();

    if (items.length === 0) {
      host.innerHTML =
        '<div class="empty-state-box">' +
          '<div style="font-size:2.8rem;">♡</div>' +
          '<h2>لیست علاقه‌مندی‌های شما خالی است</h2>' +
          '<p style="color:var(--text-muted);">با کلیک روی آیکون قلب روی کارت هر محصول، آن را برای خریدهای بعدی ذخیره کنید.</p>' +
          '<a href="products.html" class="btn btn-primary">مشاهده محصولات فروشگاه</a>' +
        '</div>';
      return;
    }

    host.innerHTML =
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">' +
        '<strong>تعداد محصولات ذخیره‌شده: ' + Validation.toPersianDigits(items.length) + ' مورد</strong>' +
        '<button type="button" class="btn btn-ghost btn-sm" style="color:var(--danger);" id="clear-wishlist-btn">پاک کردن لیست علاقه‌مندی‌ها</button>' +
      '</div>' +
      '<div class="products-grid">' +
        items.map(function (p) { return UI.renderProductCard(p); }).join('') +
      '</div>';

    var clr = document.getElementById('clear-wishlist-btn');
    if (clr) {
      clr.addEventListener('click', function () {
        Wishlist.clear();
        syncAllPagesState();
        MrTechStore.Notifications.show('لیست علاقه‌مندی‌ها پاک شد.', 'info');
      });
    }
  }

  /* ========================================================================
     7. LOGIN, REGISTER & PROFILE CONTROLLERS (ZERO REDIRECT LOOP ARCHITECTURE)
     ======================================================================== */
  function renderActiveAccountCard(user) {
    var Validation = MrTechStore.Validation;
    return (
      '<div class="surface-card" style="text-align:center;">' +
        '<div style="width:64px;height:64px;border-radius:50%;background:var(--bg-section);color:var(--brand-primary);display:inline-flex;align-items:center;justify-content:center;font-size:1.6rem;font-weight:800;margin-bottom:12px;">' +
          Validation.escapeHTML(user.fullName.charAt(0)) +
        '</div>' +
        '<h2 style="font-size:1.3rem;font-weight:800;margin-bottom:6px;">شما هم‌اکنون وارد حساب کاربری شده‌اید</h2>' +
        '<p style="color:var(--text-muted);margin-bottom:18px;">کاربر فعال: <strong>' + Validation.escapeHTML(user.fullName) + '</strong></p>' +
        '<div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">' +
          '<a href="profile.html" class="btn btn-primary">ورود به پروفایل کاربری</a>' +
          '<button type="button" class="btn btn-outline" id="inline-logout-btn">خروج از حساب کاربری</button>' +
        '</div>' +
      '</div>'
    );
  }

  function renderLoginPage() {
    var host = document.getElementById('login-page-host');
    if (!host) return;
    var Auth = MrTechStore.Auth;
    var Validation = MrTechStore.Validation;

    if (Auth.isLoggedIn()) {
      host.innerHTML = renderActiveAccountCard(Auth.getCurrentUser());
      var outBtn = document.getElementById('inline-logout-btn');
      if (outBtn) {
        outBtn.addEventListener('click', function () {
          Auth.logout();
          syncAllPagesState();
          MrTechStore.Notifications.show('از حساب کاربری خارج شدید.', 'info');
        });
      }
      return;
    }

    host.innerHTML =
      '<div class="surface-card">' +
        '<h1 style="font-size:1.45rem;font-weight:800;margin-bottom:6px;text-align:center;">ورود به حساب کاربری</h1>' +
        '<p style="text-align:center;color:var(--text-muted);font-size:0.88rem;margin-bottom:18px;">ایمیل یا شماره موبایل و رمز عبور خود را وارد کنید.</p>' +

        '<form id="demo-login-form" novalidate>' +
          '<div class="form-group">' +
            '<label class="form-label" for="login-identifier">ایمیل یا شماره موبایل <span class="req">*</span></label>' +
            '<input type="text" id="login-identifier" class="form-control" placeholder="ایمیل یا شماره موبایل">' +
            '<div class="field-error" id="login-identifier-err"></div>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="login-password">رمز عبور <span class="req">*</span></label>' +
            '<div class="password-field-wrap">' +
              '<input type="password" id="login-password" class="form-control" placeholder="رمز عبور خود را وارد کنید">' +
              '<button type="button" class="password-toggle-btn" id="toggle-login-pass">نمایش</button>' +
            '</div>' +
            '<div class="field-error" id="login-password-err"></div>' +
          '</div>' +

          '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;font-size:0.85rem;">' +
            '<a href="contact.html" style="color:var(--brand-primary);font-weight:600;">پشتیبانی و راهنما</a>' +
            '<a href="register.html" style="font-weight:700;">حساب ندارید؟ ثبت‌نام کنید</a>' +
          '</div>' +

          '<button type="submit" id="login-submit-btn" class="btn btn-primary btn-block btn-lg">ورود به حساب کاربری</button>' +
        '</form>' +
      '</div>';

    document.getElementById('toggle-login-pass').addEventListener('click', function () {
      var inp = document.getElementById('login-password');
      var isPass = inp.type === 'password';
      inp.type = isPass ? 'text' : 'password';
      this.textContent = isPass ? 'مخفی' : 'نمایش';
    });

    var form = document.getElementById('demo-login-form');
    var submitting = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      Validation.clearFormErrors(form);
      submitting = true;
      var btn = document.getElementById('login-submit-btn');
      btn.disabled = true;

      var res = Auth.login(
        document.getElementById('login-identifier').value,
        document.getElementById('login-password').value
      );

      submitting = false;
      btn.disabled = false;

      if (!res.ok) {
        if (res.field === 'identifier') {
          Validation.showFieldError(document.getElementById('login-identifier'), document.getElementById('login-identifier-err'), res.message);
        } else {
          Validation.showFieldError(document.getElementById('login-password'), document.getElementById('login-password-err'), res.message);
        }
        MrTechStore.Notifications.show(res.message, 'error');
        return;
      }

      syncAllPagesState();
      MrTechStore.Notifications.show('خوش آمدید، ' + res.user.fullName + '!', 'success');
    });
  }

  function renderRegisterPage() {
    var host = document.getElementById('register-page-host');
    if (!host) return;
    var Auth = MrTechStore.Auth;
    var Validation = MrTechStore.Validation;

    if (Auth.isLoggedIn()) {
      host.innerHTML = renderActiveAccountCard(Auth.getCurrentUser());
      var outBtn = document.getElementById('inline-logout-btn');
      if (outBtn) {
        outBtn.addEventListener('click', function () {
          Auth.logout();
          syncAllPagesState();
          MrTechStore.Notifications.show('از حساب کاربری خارج شدید.', 'info');
        });
      }
      return;
    }

    host.innerHTML =
      '<div class="surface-card">' +
        '<h1 style="font-size:1.45rem;font-weight:800;margin-bottom:6px;text-align:center;">ایجاد حساب کاربری</h1>' +
        '<p style="text-align:center;color:var(--text-muted);font-size:0.88rem;margin-bottom:16px;">اطلاعات حساب خود را تکمیل کنید.</p>' +

        '<form id="demo-register-form" novalidate>' +
          '<div class="form-group">' +
            '<label class="form-label" for="reg-fullname">نام و نام خانوادگی <span class="req">*</span></label>' +
            '<input type="text" id="reg-fullname" class="form-control" placeholder="نام و نام خانوادگی">' +
            '<div class="field-error" id="reg-fullname-err"></div>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="reg-identifier">شماره موبایل یا ایمیل <span class="req">*</span></label>' +
            '<input type="text" id="reg-identifier" class="form-control" placeholder="09120000000 یا email@example.com">' +
            '<div class="field-error" id="reg-identifier-err"></div>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="reg-password">رمز عبور (حداقل ۶ کاراکتر) <span class="req">*</span></label>' +
            '<input type="password" id="reg-password" class="form-control" placeholder="حداقل ۶ کاراکتر">' +
            '<div class="field-error" id="reg-password-err"></div>' +
          '</div>' +
          '<div class="form-group">' +
            '<label class="form-label" for="reg-confirm">تکرار رمز عبور <span class="req">*</span></label>' +
            '<input type="password" id="reg-confirm" class="form-control" placeholder="تکرار رمز عبور">' +
            '<div class="field-error" id="reg-confirm-err"></div>' +
          '</div>' +
          '<div class="form-group">' +
            '<label style="display:flex;align-items:center;gap:8px;font-size:0.86rem;cursor:pointer;">' +
              '<input type="checkbox" id="reg-terms" style="accent-color:var(--brand-primary);width:16px;height:16px;">' +
              '<span>قوانین و شرایط استفاده فروشگاه mr.teechnology را می‌پذیرم.</span>' +
            '</label>' +
            '<div class="field-error" id="reg-terms-err"></div>' +
          '</div>' +
          '<button type="submit" id="reg-submit-btn" class="btn btn-primary btn-block btn-lg">ایجاد حساب کاربری</button>' +
          '<p style="text-align:center;margin-top:14px;font-size:0.88rem;">قبلاً ثبت‌نام کرده‌اید؟ <a href="login.html" style="color:var(--brand-primary);font-weight:700;">ورود به حساب</a></p>' +
        '</form>' +
      '</div>';

    var form = document.getElementById('demo-register-form');
    var submitting = false;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      Validation.clearFormErrors(form);

      var pass = document.getElementById('reg-password').value;
      var confirm = document.getElementById('reg-confirm').value;
      var terms = document.getElementById('reg-terms').checked;

      if (pass !== confirm) {
        Validation.showFieldError(document.getElementById('reg-confirm'), document.getElementById('reg-confirm-err'), 'رمز عبور و تکرار آن یکسان نیستند.');
        return;
      }
      if (!terms) {
        Validation.showFieldError(null, document.getElementById('reg-terms-err'), 'پذیرش قوانین برای ثبت‌نام الزامی است.');
        return;
      }

      submitting = true;
      var btn = document.getElementById('reg-submit-btn');
      btn.disabled = true;

      var res = Auth.register({
        fullName: document.getElementById('reg-fullname').value,
        identifier: document.getElementById('reg-identifier').value,
        password: pass
      });

      submitting = false;
      btn.disabled = false;

      if (!res.ok) {
        var map = {
          fullName: ['reg-fullname', 'reg-fullname-err'],
          identifier: ['reg-identifier', 'reg-identifier-err'],
          password: ['reg-password', 'reg-password-err']
        };
        if (map[res.field]) {
          Validation.showFieldError(document.getElementById(map[res.field][0]), document.getElementById(map[res.field][1]), res.message);
        }
        MrTechStore.Notifications.show(res.message, 'error');
        return;
      }

      syncAllPagesState();
      MrTechStore.Notifications.show('ثبت‌نام با موفقیت انجام شد! خوش آمدید.', 'success');
    });
  }

  function renderProfilePage() {
    var host = document.getElementById('profile-page-host');
    if (!host) return;
    var Auth = MrTechStore.Auth;
    var Validation = MrTechStore.Validation;
    var Checkout = MrTechStore.Checkout;

    if (!Auth.isLoggedIn()) {
      host.innerHTML =
        '<div class="auth-container">' +
          '<div class="surface-card">' +
            '<h2 style="font-size:1.35rem;font-weight:800;text-align:center;margin-bottom:6px;">ورود به پروفایل کاربری</h2>' +
            '<p style="text-align:center;color:var(--text-muted);font-size:0.88rem;margin-bottom:16px;">برای مشاهده اطلاعات حساب و سفارش‌ها وارد شوید.</p>' +
            '<form id="profile-inline-login-form" novalidate>' +
              '<div class="form-group">' +
                '<label class="form-label" for="prof-login-id">ایمیل یا شماره موبایل</label>' +
                '<input type="text" id="prof-login-id" class="form-control" placeholder="ایمیل یا شماره موبایل">' +
                '<div class="field-error" id="prof-login-id-err"></div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="prof-login-pass">رمز عبور</label>' +
                '<input type="password" id="prof-login-pass" class="form-control" placeholder="رمز عبور">' +
                '<div class="field-error" id="prof-login-pass-err"></div>' +
              '</div>' +
              '<button type="submit" class="btn btn-primary btn-block">ورود به پروفایل</button>' +
              '<p style="text-align:center;margin-top:12px;font-size:0.86rem;">حساب جدید می‌خواهید؟ <a href="register.html" style="color:var(--brand-primary);font-weight:700;">صفحه ثبت‌نام ←</a></p>' +
            '</form>' +
          '</div>' +
        '</div>';

      var pForm = document.getElementById('profile-inline-login-form');
      pForm.addEventListener('submit', function (e) {
        e.preventDefault();
        Validation.clearFormErrors(pForm);
        var res = Auth.login(
          document.getElementById('prof-login-id').value,
          document.getElementById('prof-login-pass').value
        );
        if (!res.ok) {
          Validation.showFieldError(document.getElementById('prof-login-id'), document.getElementById('prof-login-id-err'), res.message);
          return;
        }
        syncAllPagesState();
        MrTechStore.Notifications.show('خوش آمدید، ' + res.user.fullName, 'success');
      });
      return;
    }

    var user = Auth.getCurrentUser();
    var orders = Checkout.getUserOrders(user.id);

    host.innerHTML =
      '<div class="two-col-layout">' +
        '<div class="surface-card">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid var(--border-soft);">' +
            '<div>' +
              '<h2 style="font-size:1.3rem;font-weight:800;">پروفایل کاربری: ' + Validation.escapeHTML(user.fullName) + '</h2>' +
              '<span style="font-size:0.84rem;color:var(--text-muted);">وضعیت حساب: فعال</span>' +
            '</div>' +
            '<button type="button" class="btn btn-outline btn-sm" id="profile-logout-btn">خروج از حساب کاربری</button>' +
          '</div>' +

          '<form id="profile-edit-form" novalidate>' +
            '<div class="form-grid-2">' +
              '<div class="form-group">' +
                '<label class="form-label" for="pe-fullname">نام و نام خانوادگی <span class="req">*</span></label>' +
                '<input type="text" id="pe-fullname" class="form-control" value="' + Validation.escapeHTML(user.fullName) + '">' +
                '<div class="field-error" id="pe-fullname-err"></div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="pe-mobile">شماره موبایل</label>' +
                '<input type="tel" id="pe-mobile" class="form-control" value="' + Validation.escapeHTML(user.mobile || '') + '">' +
                '<div class="field-error" id="pe-mobile-err"></div>' +
              '</div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="form-group">' +
                '<label class="form-label" for="pe-email">ایمیل</label>' +
                '<input type="email" id="pe-email" class="form-control" value="' + Validation.escapeHTML(user.email || '') + '">' +
                '<div class="field-error" id="pe-email-err"></div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="pe-city">شهر</label>' +
                '<input type="text" id="pe-city" class="form-control" value="' + Validation.escapeHTML(user.city || '') + '">' +
                '<div class="field-error" id="pe-city-err"></div>' +
              '</div>' +
            '</div>' +
            '<div class="form-grid-2">' +
              '<div class="form-group">' +
                '<label class="form-label" for="pe-postal">کد پستی ۱۰ رقمی</label>' +
                '<input type="text" id="pe-postal" class="form-control" value="' + Validation.escapeHTML(user.postalCode || '') + '">' +
                '<div class="field-error" id="pe-postal-err"></div>' +
              '</div>' +
              '<div class="form-group">' +
                '<label class="form-label" for="pe-address">نشانی پیش‌فرض ارسال</label>' +
                '<input type="text" id="pe-address" class="form-control" value="' + Validation.escapeHTML(user.address || '') + '">' +
                '<div class="field-error" id="pe-address-err"></div>' +
              '</div>' +
            '</div>' +
            '<button type="submit" class="btn btn-primary">ذخیره تغییرات پروفایل</button>' +
          '</form>' +
        '</div>' +

        '<div class="surface-card" id="orders">' +
          '<h3 style="font-size:1.15rem;font-weight:800;margin-bottom:14px;">تاریخچه سفارش‌ها (' + Validation.toPersianDigits(orders.length) + ')</h3>' +
          (orders.length === 0
            ? '<p style="color:var(--text-muted);font-size:0.9rem;">هنوز سفارشی ثبت نکرده‌اید. <a href="products.html" style="color:var(--brand-primary);font-weight:700;">شروع خرید ←</a></p>'
            : '<div style="display:flex;flex-direction:column;gap:12px;">' +
                orders.map(function (o) {
                  return (
                    '<div style="border:1px solid var(--border-soft);border-radius:12px;padding:12px;background:var(--bg-main);">' +
                      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:6px;">' +
                        '<strong style="color:var(--brand-primary);">' + Validation.escapeHTML(o.orderId) + '</strong>' +
                        '<span class="discount-badge is-champagne">' + Validation.escapeHTML(o.status) + '</span>' +
                      '</div>' +
                      '<div style="font-size:0.82rem;color:var(--text-muted);margin-bottom:6px;">تاریخ: ' + Validation.escapeHTML(o.createdAt) + ' • ' + Validation.toPersianDigits(o.items.length) + ' قلم کالا</div>' +
                      '<div style="font-weight:800;font-size:0.92rem;">مبلغ کل: ' + Validation.formatPrice(o.financials.total) + '</div>' +
                    '</div>'
                  );
                }).join('') +
              '</div>') +
        '</div>' +
      '</div>';

    document.getElementById('profile-logout-btn').addEventListener('click', function () {
      Auth.logout();
      syncAllPagesState();
      MrTechStore.Notifications.show('با موفقیت از حساب کاربری خارج شدید.', 'info');
    });

    var editForm = document.getElementById('profile-edit-form');
    editForm.addEventListener('submit', function (e) {
      e.preventDefault();
      Validation.clearFormErrors(editForm);

      var res = Auth.updateProfile({
        fullName: document.getElementById('pe-fullname').value,
        mobile: document.getElementById('pe-mobile').value,
        email: document.getElementById('pe-email').value,
        city: document.getElementById('pe-city').value,
        postalCode: document.getElementById('pe-postal').value,
        address: document.getElementById('pe-address').value
      });

      if (!res.ok) {
        var map = {
          fullName: ['pe-fullname', 'pe-fullname-err'],
          mobile: ['pe-mobile', 'pe-mobile-err'],
          email: ['pe-email', 'pe-email-err'],
          postalCode: ['pe-postal', 'pe-postal-err']
        };
        if (map[res.field]) {
          Validation.showFieldError(document.getElementById(map[res.field][0]), document.getElementById(map[res.field][1]), res.message);
        }
        MrTechStore.Notifications.show(res.message, 'error');
        return;
      }

      syncAllPagesState();
      MrTechStore.Notifications.show('اطلاعات پروفایل به‌روزرسانی شد و در فرم تسویه حساب اعمال می‌گردد.', 'success');
    });
  }

  /* ========================================================================
     8. CONTACT PAGE CONTROLLER (contact.html)
     ======================================================================== */
  function initContactPage() {
    var form = document.getElementById('contact-page-form');
    if (!form) return;
    var Validation = MrTechStore.Validation;
    var submitting = false;

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (submitting) return;
      Validation.clearFormErrors(form);

      var nameEl = document.getElementById('ct-name');
      var emailEl = document.getElementById('ct-email');
      var subjectEl = document.getElementById('ct-subject');
      var msgEl = document.getElementById('ct-message');

      if (nameEl.value.trim().length < 3) {
        Validation.showFieldError(nameEl, document.getElementById('ct-name-err'), 'نام و نام خانوادگی الزامی است.');
        return;
      }
      if (!Validation.isValidEmail(emailEl.value)) {
        Validation.showFieldError(emailEl, document.getElementById('ct-email-err'), 'لطفاً یک ایمیل معتبر وارد کنید.');
        return;
      }
      if (subjectEl.value.trim().length < 3) {
        Validation.showFieldError(subjectEl, document.getElementById('ct-subject-err'), 'موضوع پیام را وارد کنید.');
        return;
      }
      if (msgEl.value.trim().length < 10) {
        Validation.showFieldError(msgEl, document.getElementById('ct-message-err'), 'متن پیام باید حداقل ۱۰ کاراکتر باشد.');
        return;
      }

      submitting = true;
      form.reset();
      submitting = false;
      MrTechStore.Notifications.show('پیام شما با موفقیت ثبت شد. همکاران ما در کوتاه‌ترین زمان پاسخ خواهند داد.', 'success');
    });
  }

  function boot() {
    MrTechStore.Persistence.initPageSync();
    MrTechStore.Products.init();
    MrTechStore.Auth.init();
    MrTechStore.UI.renderHeaderAndFooter();
    bindGlobalDelegates();

    var page = document.body.getAttribute('data-page');
    if (page === 'home') initHomePage();
    if (page === 'shop') initShopPage();
    if (page === 'product') initProductDetailPage();
    if (page === 'contact') initContactPage();

    syncAllPagesState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }

  MrTechStore.syncAllPagesState = syncAllPagesState;
})(window);