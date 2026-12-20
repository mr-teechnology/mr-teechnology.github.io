(function () {
  'use strict';

  const FALLBACK_SVG = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 300'%3E%3Crect width='300' height='300' fill='%23111A2B'/%3E%3Ctext x='50%25' y='50%25' fill='%2300A3FF' font-family='sans-serif' font-size='18' text-anchor='middle' dominant-baseline='middle'%3Emr.teechnology%3C/text%3E%3C/svg%3E";

  function showToast(message, type = 'info') {
    let container = document.getElementById('tz-toast-container');
    if (!container) {
      container = document.createElement('div');
      container.id = 'tz-toast-container';
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
    const toast = document.createElement('div');
    toast.className = `toast-item ${type}`;
    const icon = type === 'success' ? '✓' : (type === 'error' ? '!' : '★');
    toast.innerHTML = `<span style="font-weight:900">${icon}</span><span>${MrTeechnologyState.escapeHTML(message)}</span>`;
    container.appendChild(toast);
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateY(8px)';
      setTimeout(() => toast.remove(), 250);
    }, 3200);
  }

  function renderHeader() {
    const headerHost = document.getElementById('site-header-host');
    if (!headerHost) return;

    const user = MrTeechnologyState.getCurrentUser();
    const cart = MrTeechnologyState.getCartSummary();
    const wishCount = MrTeechnologyState.getWishlistIds().length;
    const esc = MrTeechnologyState.escapeHTML;
    const toFa = MrTeechnologyState.toFaDigits;

    const pageType = document.body.dataset.page || '';
    const urlCat = new URLSearchParams(window.location.search).get('cat') || '';
    const isLaptops = pageType === 'category' && urlCat === 'laptops';
    const isAcc = pageType === 'category' && ['mice', 'keyboards', 'mousepads', 'headsets', 'accessories'].includes(urlCat);
    const isParts = pageType === 'category' && ['memory-storage', 'coolers', 'pc-components', 'monitors'].includes(urlCat);
    const isShop = pageType === 'shop';
    const isBlog = pageType === 'blog';

    const userBtnHTML = user
      ? `<a href="account.html" class="header-action-btn" title="حساب کاربری">
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
           <span class="hide-xs">${esc(user.firstName)} ${esc(user.lastName)}</span>
         </a>`
      : `<a href="auth.html" class="header-action-btn" title="ورود یا ثبت‌نام">
           <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
           <span class="hide-xs">ورود / ثبت‌نام</span>
         </a>`;

    headerHost.innerHTML = `
      <header class="site-header">
        <div class="top-utility-strip">
          <div class="container top-utility-inner">
            <div class="top-links">
              <a href="tracking.html">پیگیری سفارش</a>
              <a href="guide.html">راهنمای خرید</a>
              <a href="about.html">درباره ما</a>
              <a href="contact.html">تماس با ما</a>
              <a href="faq.html">سوالات متداول</a>
            </div>
            <div>پشتیبانی تخصصی و فروش: <strong class="num-fa" style="color:var(--electric-blue)">۰۲۱-۸۸۴۴۲۲۱۰</strong></div>
          </div>
        </div>

        <div class="container header-main-bar">
          <a href="index.html" class="brand-logo" aria-label="mr.teechnology صفحه اصلی">
            <div class="brand-logo-icon">
              <svg width="42" height="42" viewBox="0 0 48 48" fill="none">
                <path d="M24 4L42 14V34L24 44L6 34V14L24 4Z" fill="url(#tz_grad)" fill-opacity="0.22" stroke="#00A3FF" stroke-width="2.5"/>
                <path d="M24 11L35 17.5L24 24L13 17.5L24 11Z" fill="#00A3FF"/>
                <path d="M13 21.5L22.5 27V37L13 31.5V21.5Z" fill="#087BFF"/>
                <path d="M35 21.5L25.5 27V37L35 31.5V21.5Z" fill="#38BDF8"/>
                <defs>
                  <linearGradient id="tz_grad" x1="6" y1="4" x2="42" y2="44" gradientUnits="userSpaceOnUse">
                    <stop stop-color="#00A3FF"/>
                    <stop offset="1" stop-color="#793BFF"/>
                  </linearGradient>
                </defs>
              </svg>
            </div>
            <div class="brand-logo-text">
              <span class="brand-logo-title">mr.teechnology</span>
              <span class="brand-logo-sub">Laptop &amp; Accessories</span>
            </div>
          </a>

          <div class="header-search-wrap">
            <form class="header-search-form" id="global-search-form" action="search.html" method="GET" role="search">
              <input type="search" name="q" id="global-search-input" class="header-search-input" placeholder="جستجوی محصولات، برند یا مدل (مثلاً ROG Strix, G502, RTX)..." autocomplete="off" aria-label="جستجوی محصولات">
              <button type="submit" class="header-search-btn" aria-label="جستجو">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
              </button>
            </form>
            <div class="search-autocomplete" id="global-search-ac" role="listbox"></div>
          </div>

          <div class="header-actions">
            ${userBtnHTML}
            <a href="wishlist.html" class="header-action-btn" title="علاقه‌مندی‌ها" aria-label="علاقه‌مندی‌ها">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span class="badge-count blue num-fa" id="header-wish-badge">${toFa(wishCount)}</span>
            </a>
            <button type="button" class="header-action-btn" id="open-minicart-btn" aria-label="سبد خرید">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
              <span class="hide-xs">سبد خرید</span>
              <span class="badge-count num-fa" id="header-cart-badge">${toFa(cart.totalCount)}</span>
            </button>
            <button type="button" class="mobile-menu-toggle" id="mobile-nav-toggle" aria-label="منوی دسته‌بندی">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>

        <nav class="header-nav-bar" id="header-nav-bar" aria-label="منوی اصلی دسته‌بندی‌ها">
          <div class="container">
            <ul class="nav-menu-list">
              <li class="nav-item">
                <a href="category.html?cat=laptops" class="nav-link ${isLaptops ? 'active' : ''}">لپ‌تاپ ▾</a>
                <div class="nav-dropdown">
                  <a href="category.html?cat=laptops"><span>همه لپ‌تاپ‌ها</span><span>←</span></a>
                  <a href="shop.html?cat=laptops&brand=ASUS+ROG"><span>لپ‌تاپ گیمینگ ASUS ROG</span><span>←</span></a>
                  <a href="shop.html?cat=laptops&brand=MSI"><span>لپ‌تاپ گیمینگ MSI</span><span>←</span></a>
                  <a href="shop.html?cat=laptops&brand=Lenovo"><span>لپ‌تاپ‌های Lenovo Legion &amp; LOQ</span><span>←</span></a>
                  <a href="shop.html?cat=laptops&brand=HP"><span>لپ‌تاپ‌های HP Omen &amp; Victus</span><span>←</span></a>
                </div>
              </li>
              <li class="nav-item">
                <a href="category.html?cat=accessories" class="nav-link ${isAcc ? 'active' : ''}">لوازم جانبی ▾</a>
                <div class="nav-dropdown">
                  <a href="category.html?cat=mice"><span>ماوس گیمینگ و بی‌سیم</span><span>←</span></a>
                  <a href="category.html?cat=keyboards"><span>کیبورد مکانیکال</span><span>←</span></a>
                  <a href="category.html?cat=mousepads"><span>ماوس پد حرفه‌ای</span><span>←</span></a>
                  <a href="category.html?cat=headsets"><span>هدست و هدفون</span><span>←</span></a>
                  <a href="category.html?cat=accessories"><span>میکروفون و تجهیزات استریم</span><span>←</span></a>
                </div>
              </li>
              <li class="nav-item">
                <a href="category.html?cat=pc-components" class="nav-link ${isParts ? 'active' : ''}">قطعات کامپیوتر ▾</a>
                <div class="nav-dropdown">
                  <a href="category.html?cat=memory-storage"><span>رم DDR5 و حافظه SSD</span><span>←</span></a>
                  <a href="category.html?cat=coolers"><span>خنک‌کننده مایع و بادی</span><span>←</span></a>
                  <a href="category.html?cat=pc-components"><span>کیس و منبع تغذیه (PSU)</span><span>←</span></a>
                  <a href="category.html?cat=monitors"><span>مانیتور گیمینگ</span><span>←</span></a>
                </div>
              </li>
              <li class="nav-item">
                <a href="shop.html" class="nav-link ${isShop ? 'active' : ''}">انواع برندها ▾</a>
                <div class="nav-dropdown">
                  <a href="shop.html?brand=ASUS+ROG"><span>ASUS ROG</span><span>←</span></a>
                  <a href="shop.html?brand=Razer"><span>Razer</span><span>←</span></a>
                  <a href="shop.html?brand=Logitech"><span>Logitech G</span><span>←</span></a>
                  <a href="shop.html?brand=Corsair"><span>Corsair</span><span>←</span></a>
                  <a href="shop.html?brand=SteelSeries"><span>SteelSeries</span><span>←</span></a>
                  <a href="shop.html?brand=MSI"><span>MSI</span><span>←</span></a>
                </div>
              </li>
              <li class="nav-item"><a href="blog.html" class="nav-link ${isBlog ? 'active' : ''}">وبلاگ</a></li>
            </ul>
          </div>
        </nav>
      </header>
    `;

    bindHeaderEvents();
  }

  function bindHeaderEvents() {
    const mobileBtn = document.getElementById('mobile-nav-toggle');
    const navBar = document.getElementById('header-nav-bar');
    if (mobileBtn && navBar) {
      mobileBtn.onclick = () => navBar.classList.toggle('mobile-open');
    }

    const openCartBtn = document.getElementById('open-minicart-btn');
    if (openCartBtn) {
      openCartBtn.onclick = () => openMiniCart();
    }

    const searchForm = document.getElementById('global-search-form');
    const searchInput = document.getElementById('global-search-input');
    const acBox = document.getElementById('global-search-ac');
    if (searchForm && searchInput) {
      searchForm.onsubmit = ev => {
        const q = searchInput.value.trim();
        if (!q) {
          ev.preventDefault();
          window.location.href = 'shop.html';
        }
      };
    }

    if (searchInput && acBox) {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get('q') && window.location.pathname.endsWith('search.html')) {
        searchInput.value = urlParams.get('q');
      }

      searchInput.oninput = () => {
        const raw = searchInput.value.trim();
        const q = MrTeechnologyState.normalizeText(raw);
        if (q.length < 2) {
          acBox.classList.remove('open');
          acBox.innerHTML = '';
          return;
        }
        const matches = MrTeechnologyState.getProducts().filter(p => {
          const hay = MrTeechnologyState.normalizeText(`${p.name_fa} ${p.name_en} ${p.brand} ${p.brand_fa || ''} ${p.category_fa} ${p.sku}`);
          return hay.includes(q);
        }).slice(0, 6);

        if (!matches.length) {
          acBox.innerHTML = `<div style="padding:14px;text-align:center;color:var(--text-secondary);font-size:0.86rem">محصولی با عبارت «${MrTeechnologyState.escapeHTML(raw)}» یافت نشد.</div>`;
          acBox.classList.add('open');
          return;
        }

        acBox.innerHTML = matches.map(p => `
          <a href="product.html?id=${p.id}" class="ac-item">
            <img src="${p.image}" alt="${MrTeechnologyState.escapeHTML(p.name_fa)}" onerror="this.src='${FALLBACK_SVG}'">
            <div class="ac-item-info">
              <div class="ac-item-title">${MrTeechnologyState.escapeHTML(p.name_fa)}</div>
              <div class="ac-item-meta"><span>${MrTeechnologyState.escapeHTML(p.brand)}</span><span>•</span><span>${MrTeechnologyState.escapeHTML(p.category_fa)}</span></div>
            </div>
            <div class="ac-item-price num-fa">${MrTeechnologyState.formatPrice(p.price)} تومان</div>
          </a>
        `).join('') + `
          <a href="search.html?q=${encodeURIComponent(raw)}" style="display:block;padding:10px;text-align:center;font-size:0.85rem;font-weight:700;color:var(--electric-blue);background:var(--bg-secondary)">
            مشاهده همه نتایج جستجو ←
          </a>
        `;
        acBox.classList.add('open');
      };
    }
  }

  function ensureDrawerDOM() {
    if (document.getElementById('tz-minicart-drawer')) return;
    const wrap = document.createElement('div');
    wrap.innerHTML = `
      <div class="drawer-backdrop" id="tz-drawer-backdrop"></div>
      <aside class="mini-cart-drawer" id="tz-minicart-drawer" aria-label="سبد خرید سریع">
        <div class="drawer-header">
          <h3 style="font-size:1.05rem;font-weight:800">سبد خرید شما (<span id="drawer-cart-count" class="num-fa">۰</span>)</h3>
          <button type="button" id="close-minicart-btn" style="font-size:1.4rem;color:var(--text-secondary)" aria-label="بستن">×</button>
        </div>
        <div class="drawer-body" id="drawer-cart-items"></div>
        <div class="drawer-footer" id="drawer-cart-footer"></div>
      </aside>
    `;
    document.body.appendChild(wrap);
    document.getElementById('tz-drawer-backdrop').onclick = closeMiniCart;
    document.getElementById('close-minicart-btn').onclick = closeMiniCart;
  }

  function renderMiniCart() {
    ensureDrawerDOM();
    const summary = MrTeechnologyState.getCartSummary();
    const esc = MrTeechnologyState.escapeHTML;
    const fmt = MrTeechnologyState.formatPrice;
    const toFa = MrTeechnologyState.toFaDigits;

    const countEl = document.getElementById('drawer-cart-count');
    const bodyEl = document.getElementById('drawer-cart-items');
    const footEl = document.getElementById('drawer-cart-footer');
    if (!bodyEl) return;

    countEl.textContent = toFa(summary.totalCount);

    if (!summary.items.length) {
      bodyEl.innerHTML = `
        <div style="text-align:center;padding:48px 16px;color:var(--text-secondary)">
          <p style="font-size:1rem;font-weight:700;margin-bottom:8px;color:var(--text-primary)">سبد خرید شما خالی است</p>
          <p style="font-size:0.86rem;margin-bottom:18px">محصولات مورد نظر خود را از فروشگاه انتخاب کنید.</p>
          <a href="shop.html" class="btn btn-primary btn-sm">مشاهده فروشگاه</a>
        </div>
      `;
      footEl.innerHTML = '';
      return;
    }

    bodyEl.innerHTML = summary.items.map(item => `
      <div style="display:flex;gap:12px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:12px;padding:10px;align-items:center">
        <img src="${item.product.image}" alt="${esc(item.product.name_fa)}" style="width:58px;height:58px;object-fit:contain;background:var(--bg-secondary);border-radius:8px;padding:4px" onerror="this.src='${FALLBACK_SVG}'">
        <div style="flex:1;min-width:0">
          <a href="product.html?id=${item.productId}" style="font-size:0.84rem;font-weight:700;display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(item.product.name_fa)}</a>
          <div style="font-size:0.74rem;color:var(--text-secondary)">${esc(item.variant)}</div>
          <div style="font-size:0.86rem;font-weight:800;color:var(--electric-blue);margin-top:4px" class="num-fa">${fmt(item.lineTotal)} تومان</div>
          <div style="display:flex;align-items:center;gap:8px;margin-top:6px">
            <button type="button" class="btn btn-secondary btn-sm" style="padding:2px 9px" data-mc-dec="${item.productId}" data-mc-var="${esc(item.variant)}">−</button>
            <span class="num-fa" style="font-size:0.85rem;font-weight:700">${toFa(item.qty)}</span>
            <button type="button" class="btn btn-secondary btn-sm" style="padding:2px 9px" data-mc-inc="${item.productId}" data-mc-var="${esc(item.variant)}">+</button>
            <button type="button" style="margin-right:auto;color:var(--error);font-size:0.78rem" data-mc-del="${item.productId}" data-mc-var="${esc(item.variant)}">حذف</button>
          </div>
        </div>
      </div>
    `).join('');

    footEl.innerHTML = `
      <div style="display:flex;justify-content:space-between;margin-bottom:12px;font-size:0.95rem">
        <span style="color:var(--text-secondary)">جمع کل سبد خرید:</span>
        <strong style="color:var(--electric-blue);font-size:1.08rem" class="num-fa">${fmt(summary.subtotal)} تومان</strong>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px">
        <a href="cart.html" class="btn btn-secondary">مشاهده سبد خرید</a>
        <a href="checkout.html" class="btn btn-primary">تسویه حساب</a>
      </div>
    `;

    bodyEl.querySelectorAll('[data-mc-inc]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.mcInc);
        const v = btn.dataset.mcVar;
        const cur = MrTeechnologyState.getCartSummary().items.find(i => i.productId === id && i.variant === v);
        if (cur) {
          const res = MrTeechnologyState.updateCartQty(id, v, cur.qty + 1);
          if (res && res.warning) showToast(res.warning, 'info');
        }
      };
    });
    bodyEl.querySelectorAll('[data-mc-dec]').forEach(btn => {
      btn.onclick = () => {
        const id = Number(btn.dataset.mcDec);
        const v = btn.dataset.mcVar;
        const cur = MrTeechnologyState.getCartSummary().items.find(i => i.productId === id && i.variant === v);
        if (cur) MrTeechnologyState.updateCartQty(id, v, cur.qty - 1);
      };
    });
    bodyEl.querySelectorAll('[data-mc-del]').forEach(btn => {
      btn.onclick = () => {
        MrTeechnologyState.removeFromCart(Number(btn.dataset.mcDel), btn.dataset.mcVar);
        showToast('محصول از سبد خرید حذف شد.', 'info');
      };
    });
  }

  function openMiniCart() {
    renderMiniCart();
    document.getElementById('tz-drawer-backdrop').classList.add('open');
    document.getElementById('tz-minicart-drawer').classList.add('open');
  }

  function closeMiniCart() {
    const bd = document.getElementById('tz-drawer-backdrop');
    const dr = document.getElementById('tz-minicart-drawer');
    if (bd) bd.classList.remove('open');
    if (dr) dr.classList.remove('open');
  }

  function openLightbox(images, startIndex = 0, caption = '') {
    let modal = document.getElementById('tz-lightbox-modal');
    if (!modal) {
      modal = document.createElement('div');
      modal.id = 'tz-lightbox-modal';
      modal.className = 'lightbox-modal';
      modal.innerHTML = `
        <div class="lightbox-content">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;gap:10px;flex-wrap:wrap">
            <strong id="lb-caption" style="font-size:0.95rem"></strong>
            <div style="display:flex;gap:8px">
              <button type="button" id="lb-zoom-btn" class="btn btn-secondary btn-sm">بزرگ‌نمایی ۱.۵x</button>
              <button type="button" id="lb-close-btn" class="btn btn-danger btn-sm">بستن ×</button>
            </div>
          </div>
          <div style="overflow:hidden;border-radius:12px;background:var(--bg-secondary);padding:16px">
            <img id="lb-img" src="" alt="" onerror="this.src='${FALLBACK_SVG}'">
          </div>
          <div style="display:flex;justify-content:center;gap:12px;margin-top:14px;flex-wrap:wrap" id="lb-controls"></div>
        </div>
      `;
      document.body.appendChild(modal);
      modal.addEventListener('click', e => {
        if (e.target === modal) modal.classList.remove('open');
      });
      document.getElementById('lb-close-btn').onclick = () => modal.classList.remove('open');
    }

    let currentIdx = Math.min(startIndex, Math.max(0, images.length - 1));
    let zoomed = false;
    const imgEl = document.getElementById('lb-img');
    const capEl = document.getElementById('lb-caption');
    const zoomBtn = document.getElementById('lb-zoom-btn');
    const ctrlEl = document.getElementById('lb-controls');

    function syncLB() {
      imgEl.src = images[currentIdx];
      imgEl.alt = caption;
      imgEl.style.transform = zoomed ? 'scale(1.5)' : 'scale(1)';
      zoomBtn.textContent = zoomed ? 'حالت عادی ۱x' : 'بزرگ‌نمایی ۱.۵x';
      capEl.textContent = `${caption} (${MrTeechnologyState.toFaDigits(currentIdx + 1)} از ${MrTeechnologyState.toFaDigits(images.length)})`;
      ctrlEl.innerHTML = images.length > 1 ? images.map((src, i) => `
        <button type="button" class="pdp-thumb ${i === currentIdx ? 'active' : ''}" style="width:64px;height:64px" data-lb-idx="${i}">
          <img src="${src}" alt="تصویر ${i + 1}" onerror="this.src='${FALLBACK_SVG}'">
        </button>
      `).join('') : '';
      ctrlEl.querySelectorAll('[data-lb-idx]').forEach(b => {
        b.onclick = () => { currentIdx = Number(b.dataset.lbIdx); zoomed = false; syncLB(); };
      });
    }

    zoomBtn.onclick = () => { zoomed = !zoomed; syncLB(); };
    syncLB();
    modal.classList.add('open');
  }

  function renderProductCard(product) {
    const esc = MrTeechnologyState.escapeHTML;
    const fmt = MrTeechnologyState.formatPrice;
    const toFa = MrTeechnologyState.toFaDigits;
    const inWish = MrTeechnologyState.isInWishlist(product.id);
    const inStock = product.stock > 0;

    return `
      <article class="product-card" data-product-id="${product.id}">
        <div class="product-card-top">
          ${product.discount_pct > 0
            ? `<span class="discount-badge num-fa">-${product.discount_pct}%</span>`
            : `<span></span>`}
          <button type="button" class="wishlist-btn ${inWish ? 'active' : ''}" data-wish-toggle="${product.id}" title="افزودن به علاقه‌مندی‌ها" aria-label="علاقه‌مندی">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="${inWish ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
          </button>
        </div>

        <a href="product.html?id=${product.id}" class="product-card-img">
          <img src="${product.image}" alt="${esc(product.name_fa)}" loading="lazy" onerror="this.src='${FALLBACK_SVG}'">
        </a>

        <div class="product-card-meta">
          <span class="product-brand-tag">${esc(product.brand)}</span>
          <span class="product-rating num-fa">★ ${toFa(product.rating)}</span>
        </div>

        <a href="product.html?id=${product.id}" class="product-card-title" title="${esc(product.name_fa)}">${esc(product.name_fa)}</a>

        <div class="product-card-footer">
          <div class="price-block">
            ${inStock ? `
              ${product.discount_pct > 0 ? `<span class="price-old num-fa">${fmt(product.original_price)}</span>` : ''}
              <span class="price-current num-fa">${fmt(product.price)} <small>تومان</small></span>
            ` : `<span class="out-of-stock-tag">ناموجود</span>`}
          </div>
          <button type="button" class="quick-cart-btn" data-quick-add="${product.id}" ${!inStock ? 'disabled' : ''} title="افزودن به سبد خرید" aria-label="افزودن به سبد خرید">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>
          </button>
        </div>
      </article>
    `;
  }

  function renderFooter() {
    const footerHost = document.getElementById('site-footer-host');
    if (!footerHost) return;
    footerHost.innerHTML = `
      <footer class="site-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <div class="brand-logo" style="margin-bottom:14px">
                <div class="brand-logo-text">
                  <span class="brand-logo-title">mr.teechnology</span>
                  <span class="brand-logo-sub">Laptop &amp; Accessories</span>
                </div>
              </div>
              <p style="font-size:0.88rem;color:var(--text-secondary);margin-bottom:16px">
                فروشگاه تخصصی لپ‌تاپ‌های گیمینگ و مهندسی، قطعات سخت‌افزاری و تجهیزات حرفه‌ای دیجیتال با ضمانت اصالت کالا، گارانتی معتبر و ارسال سریع به سراسر ایران.
              </p>
              <div style="font-size:0.84rem;color:var(--text-secondary)">
                <div>تلفن پشتیبانی: <strong class="num-fa" style="color:var(--electric-blue)">۰۲۱-۸۸۴۴۲۲۱۰</strong></div>
                <div>ایمیل: <strong>support@mrteechnology.ir</strong></div>
              </div>
            </div>

            <div>
              <h4 class="footer-title">دسته‌بندی‌های محبوب</h4>
              <ul class="footer-links">
                <li><a href="category.html?cat=laptops">لپ‌تاپ گیمینگ و مهندسی</a></li>
                <li><a href="category.html?cat=mice">ماوس گیمینگ بی‌سیم</a></li>
                <li><a href="category.html?cat=keyboards">کیبورد مکانیکال RGB</a></li>
                <li><a href="category.html?cat=headsets">هدست و هدفون حرفه‌ای</a></li>
                <li><a href="category.html?cat=monitors">مانیتور گیمینگ 240Hz / OLED</a></li>
                <li><a href="category.html?cat=memory-storage">رم DDR5 و اس‌اس‌دی NVMe</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-title">خدمات مشتریان</h4>
              <ul class="footer-links">
                <li><a href="tracking.html">پیگیری وضعیت سفارش</a></li>
                <li><a href="guide.html">راهنمای خرید و انتخاب سیستم</a></li>
                <li><a href="faq.html">سوالات متداول</a></li>
                <li><a href="terms.html">قوانین و مقررات و شرایط گارانتی</a></li>
                <li><a href="privacy.html">حریم خصوصی کاربران</a></li>
                <li><a href="contact.html">تماس با ما و ثبت شکایات</a></li>
              </ul>
            </div>

            <div>
              <h4 class="footer-title">اطلاع از تخفیف‌های ویژه</h4>
              <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:12px">
                با عضویت در خبرنامه mr.teechnology از جشنواره‌های فروش و کدهای تخفیف باخبر شوید.
              </p>
              <form id="footer-newsletter-form" style="display:flex;gap:8px">
                <input type="email" id="footer-nl-email" class="form-control" placeholder="ایمیل خود را وارد کنید..." aria-label="ایمیل برای عضویت در خبرنامه" required style="flex:1;min-width:0">
                <button type="submit" class="btn btn-primary btn-sm">عضویت</button>
              </form>
              <div style="display:flex;gap:10px;margin-top:16px;flex-wrap:wrap">
                <span style="padding:6px 12px;border:1px solid var(--border-color);border-radius:8px;font-size:0.76rem;color:var(--success)">✓ نماد اعتماد الکترونیکی</span>
                <span style="padding:6px 12px;border:1px solid var(--border-color);border-radius:8px;font-size:0.76rem;color:var(--electric-blue)">✓ گارانتی اصالت کالا</span>
              </div>
            </div>
          </div>
          <div class="footer-bottom">
            <span>© ۱۴۰۵ فروشگاه اینترنتی mr.teechnology — تمامی حقوق محفوظ است.</span>
            <span>نسخه فرانت‌اند استاتیک — طراحی واکنش‌گرا</span>
          </div>
        </div>
      </footer>
    `;

    const nlForm = document.getElementById('footer-newsletter-form');
    if (nlForm) {
      nlForm.onsubmit = e => {
        e.preventDefault();
        const email = document.getElementById('footer-nl-email').value.trim();
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
          showToast('لطفاً یک ایمیل معتبر وارد کنید.', 'error');
          return;
        }
        const res = MrTeechnologyState.subscribeNewsletter(email);
        if (res.ok) {
          showToast('عضویت شما در خبرنامه mr.teechnology با موفقیت انجام شد!', 'success');
          nlForm.reset();
        } else {
          showToast(res.error, 'error');
        }
      };
    }
  }

  function syncWishButtons() {
    document.querySelectorAll('[data-wish-toggle]').forEach(btn => {
      const id = Number(btn.dataset.wishToggle);
      const active = MrTeechnologyState.isInWishlist(id);
      btn.classList.toggle('active', active);
      const svg = btn.querySelector('svg');
      if (svg) svg.setAttribute('fill', active ? 'currentColor' : 'none');
    });
  }

  function syncAllPagesState() {
    MrTeechnologyState.syncNow();
    renderHeader();
    renderMiniCart();
    syncWishButtons();
    if (typeof window.__mrtechRefreshActivePage === 'function') {
      window.__mrtechRefreshActivePage();
    }
  }

  document.addEventListener('click', e => {
    const acBox = document.getElementById('global-search-ac');
    if (acBox && !e.target.closest('.header-search-wrap')) {
      acBox.classList.remove('open');
    }

    const addBtn = e.target.closest('[data-quick-add]');
    if (addBtn) {
      const id = Number(addBtn.dataset.quickAdd);
      const res = MrTeechnologyState.addToCart(id, 1);
      if (res.ok) {
        showToast(res.warning || 'محصول به سبد خرید اضافه شد.', 'success');
        openMiniCart();
      } else {
        showToast(res.error, 'error');
      }
      return;
    }

    const wishBtn = e.target.closest('[data-wish-toggle]');
    if (wishBtn) {
      const id = Number(wishBtn.dataset.wishToggle);
      const added = MrTeechnologyState.toggleWishlist(id);
      showToast(added ? 'به لیست علاقه‌مندی‌ها اضافه شد.' : 'از لیست علاقه‌مندی‌ها حذف شد.', added ? 'success' : 'info');
    }
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      closeMiniCart();
      const lb = document.getElementById('tz-lightbox-modal');
      if (lb) lb.classList.remove('open');
      const ac = document.getElementById('global-search-ac');
      if (ac) ac.classList.remove('open');
    }
  });

  MrTeechnologyState.subscribe(() => {
    renderHeader();
    renderMiniCart();
    syncWishButtons();
  });

  window.addEventListener('storage', e => {
    if (!e.key || e.key.startsWith('mrtech_')) {
      syncAllPagesState();
    }
  });

  window.addEventListener('pageshow', () => {
    syncAllPagesState();
  });

  document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
      syncAllPagesState();
    }
  });

  window.MrTeechnologyUI = {
    FALLBACK_SVG,
    showToast,
    renderHeader,
    renderFooter,
    renderProductCard,
    openMiniCart,
    closeMiniCart,
    openLightbox,
    syncAllPagesState
  };
})();
