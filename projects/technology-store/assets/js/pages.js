(function () {
  'use strict';

  const BLOG_ARTICLES = [
    {
      id: 1,
      title: 'راهنمای جامع انتخاب لپ‌تاپ گیمینگ در سال ۱۴۰۵: مقایسه RTX 4060 و RTX 4080',
      category: 'راهنمای خرید لپ‌تاپ',
      date: '۱۴۰۵/۰۹/۱۰',
      readTime: '۶ دقیقه مطالعه',
      image: 'assets/products/ASUS_ROG_Strix_G16_Gaming_Laptop.png',
      summary: 'بررسی دقیق توان گرافیکی (TGP)، سیستم‌های خنک‌کننده و نرخ نوسازی نمایشگر در لپ‌تاپ‌های گیمینگ نسل جدید.',
      content: 'انتخاب لپ‌تاپ گیمینگ مناسب نیازمند توجه هم‌زمان به پردازنده، توان مصرفی کارت گرافیک (TGP)، سیستم خنک‌کننده و کیفیت پنل نمایشگر است. سری‌های ASUS ROG Strix و MSI Raider با بهره‌گیری از خنک‌کننده فلز مایع و نمایشگرهای 240Hz QHD+ بالاترین پایداری فریم را در بازی‌های سنگین ارائه می‌دهند.'
    },
    {
      id: 2,
      title: 'تفاوت سوییچ‌های مکانیکال قرمز، قهوه‌ای و اپتیکال در کیبوردهای گیمینگ',
      category: 'تجهیزات جانبی',
      date: '۱۴۰۵/۰۹/۰۴',
      readTime: '۵ دقیقه مطالعه',
      image: 'assets/products/ASUS_ROG_Azoth_Mechanical_Keyboard.png',
      summary: 'کدام سوییچ مکانیکی برای بازی‌های رقابتی FPS و کدام‌یک برای تایپ طولانی و برنامه‌نویسی مناسب‌تر است؟',
      content: 'سوییچ‌های خطی (Linear Red) بدون ضربه لمسی و با صدای کم، انتخاب اول گیمرهای حرفه‌ای هستند؛ در حالی که سوییچ‌های Tactile Brown تعادل بی‌نظیری میان تایپ روزمره و بازی ایجاد می‌کنند. کیبوردهای جدید مانند ROG Azoth و Razer BlackWidow V4 قابلیت تعویض سریع سوییچ (Hot-Swap) را نیز فراهم کرده‌اند.'
    },
    {
      id: 3,
      title: 'اهمیت نرخ نمونه‌برداری 4000Hz و سنسورهای فوق سبک در ماوس‌های بی‌سیم مدرن',
      category: 'بررسی تخصصی',
      date: '۱۴۰۵/۰۸/۲۸',
      readTime: '۴ دقیقه مطالعه',
      image: 'assets/products/Logitech_G_Pro_X_Superlight_2_Gaming_Mouse.png',
      summary: 'چگونه فناوری‌های Lightspeed و HyperSpeed تأخیر بی‌سیم را به کمتر از ۰.۲۵ میلی‌ثانیه رسانده‌اند؟',
      content: 'امروزه ماوس‌های بی‌سیم حرفه‌ای با وزن زیر ۶۰ گرم و سنسورهای ۳۰٬۰۰۰ DPI نه‌تنها از ماوس‌های سیمی کندتر نیستند، بلکه به دلیل حذف کشش کابل، کنترل و دقت بسیار بالاتری در حرکات سریع ارائه می‌دهند.'
    },
    {
      id: 4,
      title: 'مقایسه پنل‌های QD-OLED و Fast IPS در مانیتورهای گیمینگ 240Hz و 360Hz',
      category: 'مانیتور و نمایشگر',
      date: '۱۴۰۵/۰۸/۱۹',
      readTime: '۷ دقیقه مطالعه',
      image: 'assets/products/ASUS_ROG_Swift_OLED_PG27AQDM_Monitor.png',
      summary: 'بررسی کنتراست بی‌نهایت، زمان پاسخ‌گویی ۰.۰۳ میلی‌ثانیه و فناوری‌های محافظت از پیکسل در مانیتورهای OLED.',
      content: 'مانیتورهای QD-OLED نسل جدید با زمان پاسخ‌گویی آنی 0.03ms و پوشش رنگی ۹۹٪ DCI-P3، تاری حرکت (Motion Blur) را به صفر می‌رسانند و تجربه‌ای بی‌نظیر هم در بازی‌های رقابتی و هم در تدوین حرفه‌ای خلق می‌کنند.'
    }
  ];

  function initHomePage() {
    const products = MrTeechnologyState.getProducts();
    const categories = window.MrTeechnology_CATEGORIES || [];
    const esc = MrTeechnologyState.escapeHTML;

    const sliderHost = document.getElementById('hero-slider-host');
    if (sliderHost) {
      const slides = [
        { eyebrow: 'قدرت پردازش برای بازی‌های سنگین', titleWhite: 'سیستم‌های گیمینگ کاستوم', titleBlue: 'قدرتی فراتر از انتظار', subtitle: 'کیس‌ها و سیستم‌های قدرتمند با قطعات هماهنگ، خنک‌کنندگی حرفه‌ای و عملکرد پایدار.', btnText: 'مشاهده محصولات', btnLink: 'category.html?cat=pc-components', img: 'images/hero-pc.jpg', side: 'right' },
        { eyebrow: 'کنترل دقیق در هر حرکت', titleWhite: 'ماوس‌های گیمینگ ردراگون', titleBlue: 'سرعت و دقت حرفه‌ای', subtitle: 'ماوس‌های خوش‌دست با سنسور دقیق، پاسخ‌گویی سریع و طراحی مناسب رقابت.', btnText: 'مشاهده محصولات', btnLink: 'category.html?cat=mice', img: 'images/hero-mouse.jpg', side: 'left' },
        { eyebrow: 'ساخته‌شده برای بازی و کار سنگین', titleWhite: 'لپ‌تاپ‌های ASUS TUF', titleBlue: 'مقاوم، سریع، آماده رقابت', subtitle: 'لپ‌تاپ‌های گیمینگ سری TUF برای عملکرد قدرتمند و استفاده روزمره حرفه‌ای.', btnText: 'مشاهده محصولات', btnLink: 'category.html?cat=laptops', img: 'images/hero-laptop.jpg', side: 'both' },
        { eyebrow: 'تجربه تایپ و بازی دقیق‌تر', titleWhite: 'کیبوردهای مکانیکال ردراگون', titleBlue: 'حس واقعی هر کلید', subtitle: 'کیبوردهای مکانیکال گیمینگ با بازخورد سریع، دوام بالا و نورپردازی جذاب.', btnText: 'مشاهده محصولات', btnLink: 'category.html?cat=keyboards', img: 'images/hero-keyboard.jpg', side: 'right' }
      ];

      let activeSlide = 0;
      sliderHost.innerHTML = `
        ${slides.map((s, idx) => `
          <div class="hero-slide hero-slide-${s.side} ${idx === 0 ? 'active' : ''}" data-slide-idx="${idx}">
            <img class="hero-bg-image" src="${s.img}" alt="" aria-hidden="true">
            ${s.side === 'both' ? `
              <div class="hero-slide-content hero-laptop-left">
                <span class="hero-eyebrow">${s.eyebrow}</span>
                <div class="hero-title-white">${s.titleWhite}</div>
              </div>
              <div class="hero-slide-content hero-laptop-right">
                <div class="hero-title-blue">${s.titleBlue}</div>
                <p class="hero-subtitle">${s.subtitle}</p>
                <a href="${s.btnLink}" class="btn btn-primary btn-lg">${s.btnText} ←</a>
              </div>
            ` : `
              <div class="hero-slide-content">
                <span class="hero-eyebrow">${s.eyebrow}</span>
                <div class="hero-title-white">${s.titleWhite}</div>
                <div class="hero-title-blue">${s.titleBlue}</div>
                <p class="hero-subtitle">${s.subtitle}</p>
                <a href="${s.btnLink}" class="btn btn-primary btn-lg">${s.btnText} ←</a>
              </div>
            `}
          </div>
        `).join('')}
        <button type="button" class="hero-arrow prev" id="hero-prev-btn" aria-label="اسلاید قبلی">›</button>
        <button type="button" class="hero-arrow next" id="hero-next-btn" aria-label="اسلاید بعدی">‹</button>
        <div class="hero-dots" id="hero-dots">
          ${slides.map((_, i) => `<button type="button" class="hero-dot ${i === 0 ? 'active' : ''}" data-dot="${i}" aria-label="اسلاید ${i + 1}"></button>`).join('')}
        </div>
      `;

      const showSlide = idx => {
        activeSlide = (idx + slides.length) % slides.length;
        sliderHost.querySelectorAll('.hero-slide').forEach((el, i) => el.classList.toggle('active', i === activeSlide));
        sliderHost.querySelectorAll('.hero-dot').forEach((el, i) => el.classList.toggle('active', i === activeSlide));
      };

      document.getElementById('hero-prev-btn').onclick = () => showSlide(activeSlide - 1);
      document.getElementById('hero-next-btn').onclick = () => showSlide(activeSlide + 1);
      sliderHost.querySelectorAll('[data-dot]').forEach(d => {
        d.onclick = () => showSlide(Number(d.dataset.dot));
      });

      let timer = setInterval(() => showSlide(activeSlide + 1), 5500);
      sliderHost.addEventListener('mouseenter', () => clearInterval(timer));
      sliderHost.addEventListener('mouseleave', () => {
        clearInterval(timer);
        timer = setInterval(() => showSlide(activeSlide + 1), 5500);
      });
    }

    const catGrid = document.getElementById('home-categories-grid');
    if (catGrid) {
      catGrid.innerHTML = categories.filter(c => !['gaming-gear', 'networking'].includes(c.id)).map(c => {
        const count = products.filter(p => p.category === c.id).length;
        return `
          <a href="category.html?cat=${encodeURIComponent(c.id)}" class="category-tile">
            <div class="category-tile-img">
              <img src="${c.img}" alt="${esc(c.fa)}" loading="lazy" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'">
            </div>
            <div class="category-tile-name">${esc(c.fa)}</div>
            <div class="category-tile-count num-fa">${MrTeechnologyState.toFaDigits(count)} محصول</div>
          </a>
        `;
      }).join('');
    }

    const bestGrid = document.getElementById('home-bestsellers-grid');
    if (bestGrid) bestGrid.innerHTML = products.filter(p => p.is_bestseller && p.stock > 0).slice(0, 15).map(MrTeechnologyUI.renderProductCard).join('');

    const newGrid = document.getElementById('home-newest-grid');
    if (newGrid) newGrid.innerHTML = products.filter(p => p.is_new && p.stock > 0).slice(0, 15).map(MrTeechnologyUI.renderProductCard).join('');

    const discGrid = document.getElementById('home-discounted-grid');
    if (discGrid) discGrid.innerHTML = products.filter(p => p.discount_pct >= 15 && p.stock > 0).slice(0, 15).map(MrTeechnologyUI.renderProductCard).join('');

    const recGrid = document.getElementById('home-recommended-grid');
    if (recGrid) recGrid.innerHTML = products.filter(p => p.is_recommended && p.stock > 0).slice(0, 15).map(MrTeechnologyUI.renderProductCard).join('');

    // RTL-aware draggable product carousels on the homepage
    ['home-bestsellers-grid', 'home-newest-grid', 'home-discounted-grid', 'home-recommended-grid'].forEach(id => {
      const track = document.getElementById(id);
      if (!track || track.dataset.carouselReady) return;
      track.dataset.carouselReady = '1';
      track.classList.add('home-carousel-track');
      const shell = document.createElement('div');
      shell.className = 'home-carousel-shell';
      track.parentNode.insertBefore(shell, track);
      shell.appendChild(track);
      const prev = document.createElement('button');
      prev.type = 'button';
      prev.className = 'carousel-nav carousel-prev';
      prev.textContent = '‹';
      prev.setAttribute('aria-label', 'محصولات بعدی');
      const next = document.createElement('button');
      next.type = 'button';
      next.className = 'carousel-nav carousel-next';
      next.textContent = '›';
      next.setAttribute('aria-label', 'محصولات قبلی');
      shell.append(prev, next);

      const step = () => Math.max(220, track.clientWidth * 0.82);
      // In RTL: left arrow (carousel-prev on left) advances forward (-step), right arrow (carousel-next on right) goes back (+step)
      prev.addEventListener('click', () => track.scrollBy({ left: -step(), behavior: 'smooth' }));
      next.addEventListener('click', () => track.scrollBy({ left: step(), behavior: 'smooth' }));

      let down = false;
      let dragged = false;
      let startX = 0;
      let scrollLeft = 0;
      let autoTimer = null;

      const startAuto = () => {
        if (autoTimer || track.scrollWidth <= track.clientWidth) return;
        autoTimer = setInterval(() => {
          const maxScroll = track.scrollWidth - track.clientWidth;
          const atEnd = Math.abs(track.scrollLeft) >= maxScroll - 12;
          if (atEnd) {
            track.scrollTo({ left: 0, behavior: 'smooth' });
          } else {
            track.scrollBy({ left: -step(), behavior: 'smooth' });
          }
        }, 6500);
      };
      const stopAuto = () => {
        if (autoTimer) clearInterval(autoTimer);
        autoTimer = null;
      };

      startAuto();
      shell.addEventListener('mouseenter', stopAuto);
      shell.addEventListener('mouseleave', startAuto);
      shell.addEventListener('focusin', stopAuto);
      shell.addEventListener('focusout', startAuto);
      track.addEventListener('touchstart', stopAuto, { passive: true });
      track.addEventListener('touchend', () => window.setTimeout(startAuto, 4500), { passive: true });

      track.addEventListener('pointerdown', ev => {
        if (ev.pointerType !== 'mouse' || ev.target.closest('button')) return;
        stopAuto();
        down = true;
        dragged = false;
        startX = ev.clientX;
        scrollLeft = track.scrollLeft;
      });
      window.addEventListener('pointerup', () => {
        if (!down) return;
        down = false;
        track.classList.remove('is-dragging');
        if (!shell.matches(':hover')) startAuto();
      });
      track.addEventListener('pointermove', ev => {
        if (!down) return;
        const dx = ev.clientX - startX;
        if (Math.abs(dx) > 6) {
          dragged = true;
          track.classList.add('is-dragging');
          track.scrollLeft = scrollLeft - dx;
        }
      });
      track.addEventListener('click', ev => {
        if (dragged) {
          ev.preventDefault();
          dragged = false;
        }
      }, true);
    });

    const blogHost = document.getElementById('home-blog-grid');
    if (blogHost) {
      blogHost.innerHTML = BLOG_ARTICLES.slice(0, 3).map(a => `
        <article class="product-card">
          <a href="blog.html?article=${a.id}" class="product-card-img" style="height:160px">
            <img src="${a.image}" alt="${esc(a.title)}" loading="lazy" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'">
          </a>
          <div class="product-card-meta">
            <span class="product-brand-tag">${esc(a.category)}</span>
            <span class="num-fa">${esc(a.date)}</span>
          </div>
          <a href="blog.html?article=${a.id}" class="product-card-title">${esc(a.title)}</a>
          <p style="font-size:0.84rem;color:var(--text-secondary);margin-bottom:14px">${esc(a.summary)}</p>
          <a href="blog.html?article=${a.id}" class="section-link" style="margin-top:auto">مطالعه مقاله ←</a>
        </article>
      `).join('');
    }
  }

  function initCatalogPage(mode = 'shop') {
    const allProducts = MrTeechnologyState.getProducts();
    const categories = window.MrTeechnology_CATEGORIES || [];
    const params = new URLSearchParams(window.location.search);
    const esc = MrTeechnologyState.escapeHTML;
    const validSorts = ['popular', 'newest', 'price-asc', 'price-desc', 'discount'];
    const urlSort = params.get('sort');

    const state = {
      q: params.get('q') || '',
      categories: params.get('cat') ? [params.get('cat')] : [],
      brands: params.get('brand') ? [params.get('brand')] : [],
      minPrice: '',
      maxPrice: '',
      inStockOnly: false,
      discountOnly: params.get('discount') === '1',
      sort: validSorts.includes(urlSort) ? urlSort : 'popular',
      page: 1,
      perPage: 12
    };

    let resolvedCategoryId = null;

    if (mode === 'category') {
      const requestedCatId = params.get('cat') || 'laptops';
      const catObj = categories.find(c => c.id === requestedCatId) || categories[0];
      resolvedCategoryId = catObj ? catObj.id : 'laptops';
      state.categories = [resolvedCategoryId];
      if (catObj) {
        document.title = `${catObj.fa} | فروشگاه اینترنتی mr.teechnology`;
      }
      const bannerHost = document.getElementById('category-hero-host');
      if (bannerHost && catObj) {
        const categoryBanners = {
          mice: 'cat-mouse.jpg', keyboards: 'cat-keyboard.jpg', laptops: 'cat-laptop.jpg', mousepads: 'cat-mousepad.jpg',
          headsets: 'cat-headset.jpg', coolers: 'cat-cooler.jpg', monitors: 'cat-monitor.jpg', 'memory-storage': 'cat-ram-storage.jpg',
          'pc-components': 'cat-components.jpg', accessories: 'cat-accessories.jpg'
        };
        const bannerFile = categoryBanners[resolvedCategoryId];
        bannerHost.innerHTML = `
          <h1 class="sr-only">دسته‌بندی ${esc(catObj.fa)} — فروشگاه mr.teechnology</h1>
          <div class="category-banner-wrap">
            <img class="category-wide-banner" src="images/${bannerFile || 'cat-components.jpg'}" alt="${esc(catObj.fa)}"
              onerror="this.style.display='none'">
            <div class="breadcrumb category-banner-breadcrumb"><a href="index.html">خانه</a><span>/</span><a href="shop.html">فروشگاه</a><span>/</span><span>${esc(catObj.fa)}</span></div>
          </div>
          <div class="category-shortcuts">
            ${categories.filter(c => !['gaming-gear', 'networking'].includes(c.id)).map(c => `<a href="category.html?cat=${encodeURIComponent(c.id)}" class="btn btn-sm ${c.id === resolvedCategoryId ? 'btn-primary' : 'btn-secondary'}">${esc(c.fa)}</a>`).join('')}
          </div>
        `;
      }
    }

    const catCheckHost = document.getElementById('filter-categories-list');
    if (catCheckHost) {
      catCheckHost.innerHTML = categories.map(c => `
        <label class="filter-check-item">
          <input type="checkbox" value="${esc(c.id)}" ${state.categories.includes(c.id) ? 'checked' : ''}>
          <span>${esc(c.fa)}</span>
        </label>
      `).join('');
      catCheckHost.querySelectorAll('input').forEach(cb => {
        cb.onchange = () => {
          state.categories = Array.from(catCheckHost.querySelectorAll('input:checked')).map(i => i.value);
          state.page = 1;
          renderResults();
        };
      });
    }

    const brandCheckHost = document.getElementById('filter-brands-list');
    if (brandCheckHost) {
      const uniqueBrands = Array.from(new Set(allProducts.map(p => p.brand))).sort();
      brandCheckHost.innerHTML = uniqueBrands.map(b => `
        <label class="filter-check-item">
          <input type="checkbox" value="${esc(b)}" ${state.brands.includes(b) ? 'checked' : ''}>
          <span>${esc(b)}</span>
        </label>
      `).join('');
      brandCheckHost.querySelectorAll('input').forEach(cb => {
        cb.onchange = () => {
          state.brands = Array.from(brandCheckHost.querySelectorAll('input:checked')).map(i => i.value);
          state.page = 1;
          renderResults();
        };
      });
    }

    const searchBox = document.getElementById('filter-search-input');
    const minPriceInput = document.getElementById('filter-min-price');
    const maxPriceInput = document.getElementById('filter-max-price');
    const stockCb = document.getElementById('filter-instock');
    const discountCb = document.getElementById('filter-discount');
    const sortSelect = document.getElementById('shop-sort-select');
    const clearBtn = document.getElementById('clear-all-filters-btn');

    if (searchBox) {
      searchBox.value = state.q;
      searchBox.oninput = () => { state.q = searchBox.value.trim(); state.page = 1; renderResults(); };
    }
    if (minPriceInput) {
      minPriceInput.oninput = () => {
        const cleanVal = MrTeechnologyState.toEnDigits(minPriceInput.value).trim();
        state.minPrice = cleanVal === '' ? '' : Math.max(0, Number(cleanVal) || 0);
        state.page = 1;
        renderResults();
      };
    }
    if (maxPriceInput) {
      maxPriceInput.oninput = () => {
        const cleanVal = MrTeechnologyState.toEnDigits(maxPriceInput.value).trim();
        state.maxPrice = cleanVal === '' ? '' : Math.max(0, Number(cleanVal) || 0);
        state.page = 1;
        renderResults();
      };
    }
    if (stockCb) { stockCb.checked = state.inStockOnly; stockCb.onchange = () => { state.inStockOnly = stockCb.checked; state.page = 1; renderResults(); }; }
    if (discountCb) { discountCb.checked = state.discountOnly; discountCb.onchange = () => { state.discountOnly = discountCb.checked; state.page = 1; renderResults(); }; }
    if (sortSelect) { sortSelect.value = state.sort; sortSelect.onchange = () => { state.sort = sortSelect.value; state.page = 1; renderResults(); }; }
    if (clearBtn) {
      clearBtn.onclick = () => {
        state.q = '';
        state.categories = mode === 'category' ? [resolvedCategoryId || 'laptops'] : [];
        state.brands = [];
        state.minPrice = '';
        state.maxPrice = '';
        state.inStockOnly = false;
        state.discountOnly = false;
        state.sort = 'popular';
        state.page = 1;
        if (searchBox) searchBox.value = '';
        if (minPriceInput) minPriceInput.value = '';
        if (maxPriceInput) maxPriceInput.value = '';
        if (stockCb) stockCb.checked = false;
        if (discountCb) discountCb.checked = false;
        if (sortSelect) sortSelect.value = 'popular';
        if (catCheckHost) catCheckHost.querySelectorAll('input').forEach(i => { i.checked = state.categories.includes(i.value); });
        if (brandCheckHost) brandCheckHost.querySelectorAll('input').forEach(i => { i.checked = false; });
        renderResults();
      };
    }

    function renderResults() {
      const freshProducts = MrTeechnologyState.getProducts();
      const normQ = state.q ? MrTeechnologyState.normalizeText(state.q) : '';

      let list = freshProducts.filter(p => {
        if (normQ) {
          const hay = MrTeechnologyState.normalizeText(`${p.name_fa} ${p.name_en} ${p.brand} ${p.brand_fa || ''} ${p.category_fa} ${p.sku}`);
          if (!hay.includes(normQ)) return false;
        }
        if (state.categories.length) {
          const matchCat = state.categories.some(cid => {
            if (cid === 'gaming-gear') return p.is_gaming_gear;
            if (cid === 'networking') return p.is_networking;
            return p.category === cid;
          });
          if (!matchCat) return false;
        }
        if (state.brands.length && !state.brands.includes(p.brand)) return false;
        if (state.minPrice !== '' && p.price < Number(state.minPrice)) return false;
        if (state.maxPrice !== '' && p.price > Number(state.maxPrice)) return false;
        if (state.inStockOnly && p.stock <= 0) return false;
        if (state.discountOnly && p.discount_pct <= 0) return false;
        return true;
      });

      if (state.sort === 'price-asc') list.sort((a, b) => a.price - b.price);
      else if (state.sort === 'price-desc') list.sort((a, b) => b.price - a.price);
      else if (state.sort === 'newest') list.sort((a, b) => b.id - a.id);
      else if (state.sort === 'discount') list.sort((a, b) => b.discount_pct - a.discount_pct);
      else list.sort((a, b) => (b.reviews_count * b.rating) - (a.reviews_count * a.rating));

      const countEl = document.getElementById('shop-results-count');
      if (countEl) countEl.textContent = `${MrTeechnologyState.toFaDigits(list.length)} محصول یافت شد`;

      const gridEl = document.getElementById('shop-products-grid');
      const pagEl = document.getElementById('shop-pagination');
      if (!gridEl) return;

      if (!list.length) {
        gridEl.style.gridTemplateColumns = '1fr';
        gridEl.innerHTML = `
          <div class="panel-card" style="text-align:center;padding:48px 24px">
            <h3 style="margin-bottom:10px">هیچ محصولی مطابق فیلترهای انتخابی یافت نشد</h3>
            <p style="color:var(--text-secondary);margin-bottom:20px">فیلترها را تغییر دهید یا از دسته‌بندی‌های محبوب زیر بازدید کنید.</p>
            <div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap">
              <a href="category.html?cat=laptops" class="btn btn-outline-neon btn-sm">لپ‌تاپ گیمینگ</a>
              <a href="category.html?cat=mice" class="btn btn-outline-neon btn-sm">ماوس گیمینگ</a>
              <a href="category.html?cat=keyboards" class="btn btn-outline-neon btn-sm">کیبورد مکانیکال</a>
              <a href="category.html?cat=monitors" class="btn btn-outline-neon btn-sm">مانیتور گیمینگ</a>
            </div>
          </div>
        `;
        if (pagEl) pagEl.innerHTML = '';
        return;
      }

      gridEl.style.gridTemplateColumns = '';
      const totalPages = Math.ceil(list.length / state.perPage);
      if (state.page > totalPages) state.page = totalPages;
      const start = (state.page - 1) * state.perPage;
      const slice = list.slice(start, start + state.perPage);

      gridEl.innerHTML = slice.map(MrTeechnologyUI.renderProductCard).join('');

      if (pagEl) {
        if (totalPages <= 1) {
          pagEl.innerHTML = '';
        } else {
          let btns = `<button type="button" class="page-btn" ${state.page === 1 ? 'disabled' : ''} data-pg="${state.page - 1}">قبلی</button>`;
          for (let i = 1; i <= totalPages; i++) {
            if (i === 1 || i === totalPages || Math.abs(i - state.page) <= 2) {
              btns += `<button type="button" class="page-btn num-fa ${i === state.page ? 'active' : ''}" data-pg="${i}">${MrTeechnologyState.toFaDigits(i)}</button>`;
            }
          }
          btns += `<button type="button" class="page-btn" ${state.page === totalPages ? 'disabled' : ''} data-pg="${state.page + 1}">بعدی</button>`;
          pagEl.innerHTML = btns;
          pagEl.querySelectorAll('[data-pg]').forEach(b => {
            b.onclick = () => { state.page = Number(b.dataset.pg); renderResults(); window.scrollTo({ top: 180, behavior: 'smooth' }); };
          });
        }
      }
    }

    renderResults();
    window.__mrtechRefreshActivePage = renderResults;
  }

  function initProductPage() {
    const host = document.getElementById('pdp-main-host');
    if (!host) return;

    const params = new URLSearchParams(window.location.search);
    const idParam = params.get('id');
    const slugParam = params.get('slug');
    let product = idParam ? MrTeechnologyState.getProductById(idParam) : (slugParam ? MrTeechnologyState.getProductBySlug(slugParam) : null);
    if (!product) product = MrTeechnologyState.getProductBySlug('asus-rog-strix-g16-gaming-laptop') || MrTeechnologyState.getProducts()[0];

    if (!product) {
      host.innerHTML = `<div class="panel-card" style="text-align:center;padding:48px"><h2>محصول مورد نظر یافت نشد</h2><a href="shop.html" class="btn btn-primary" style="margin-top:16px">بازگشت به فروشگاه</a></div>`;
      return;
    }

    document.title = `${product.name_fa} | فروشگاه اینترنتی mr.teechnology`;
    const e = MrTeechnologyState.escapeHTML;
    const f = MrTeechnologyState.formatPrice;
    const tf = MrTeechnologyState.toFaDigits;

    let activeImgIdx = 0;
    let activeTab = 'desc';
    let selectedVariant = (product.variants && product.variants[0]) || 'استاندارد';
    let qty = 1;

    function renderPDP() {
      const freshProd = MrTeechnologyState.getProductById(product.id) || product;
      const reviews = MrTeechnologyState.getProductReviews(freshProd.id);
      const questions = MrTeechnologyState.getProductQuestions(freshProd.id);
      const gallery = (freshProd.gallery && freshProd.gallery.length) ? freshProd.gallery : [freshProd.image];
      if (activeImgIdx >= gallery.length) activeImgIdx = 0;
      if (freshProd.stock > 0 && qty > freshProd.stock) qty = freshProd.stock;
      const savings = Math.max(0, freshProd.original_price - freshProd.price);

      host.innerHTML = `
        <nav class="breadcrumb" aria-label="مسیر صفحه">
          <a href="index.html">خانه</a> <span>›</span>
          <a href="category.html?cat=${encodeURIComponent(freshProd.category)}">${e(freshProd.category_fa)}</a> <span>›</span>
          <a href="shop.html?brand=${encodeURIComponent(freshProd.brand)}">${e(freshProd.brand)}</a> <span>›</span>
          <span style="color:var(--electric-blue)">${e(freshProd.name_fa)}</span>
        </nav>

        <div class="pdp-hero-grid">
          <div>
            <div class="pdp-gallery-box">
              ${freshProd.discount_pct > 0 ? `<span class="pdp-discount-pill num-fa">${tf(freshProd.discount_pct)}٪ تخفیف</span>` : ''}
              <button type="button" class="pdp-zoom-trigger" id="pdp-open-lightbox" title="بزرگ‌نمایی تصویر" aria-label="بزرگ‌نمایی تصویر">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
              </button>
              ${gallery.length > 1 ? `<button type="button" class="hero-arrow prev" id="pdp-prev-img" aria-label="تصویر قبلی">›</button>` : ''}
              <img id="pdp-main-img" src="${gallery[activeImgIdx]}" alt="${e(freshProd.name_fa)}" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'">
              ${gallery.length > 1 ? `<button type="button" class="hero-arrow next" id="pdp-next-img" aria-label="تصویر بعدی">‹</button>` : ''}
            </div>
            <div class="pdp-thumbs">
              ${gallery.map((src, i) => `
                <button type="button" class="pdp-thumb ${i === activeImgIdx ? 'active' : ''}" data-pdp-thumb="${i}">
                  <img src="${src}" alt="نمای ${i + 1}" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'">
                </button>
              `).join('')}
              <button type="button" class="pdp-thumb" id="pdp-thumb-zoom" style="flex-direction:column;gap:4px;font-size:0.74rem;color:var(--electric-blue)">
                <span>🔍</span>
                <span>بزرگ‌نمایی</span>
              </button>
            </div>
          </div>

          <div class="pdp-info-panel">
            <h1 class="pdp-title">${e(freshProd.name_fa)}</h1>
            <div style="font-size:0.86rem;color:var(--text-muted);margin-bottom:6px;direction:ltr;text-align:right">${e(freshProd.name_en)} • SKU: ${e(freshProd.sku)}</div>

            <div class="pdp-rating-row">
              <span class="product-rating num-fa">★★★★★ ${tf(freshProd.rating)}</span>
              <span style="color:var(--text-secondary)" class="num-fa">(${tf(freshProd.reviews_count + reviews.length)} دیدگاه کاربران)</span>
              <span style="color:${freshProd.stock > 0 ? 'var(--success)' : 'var(--error)'};font-weight:700" class="num-fa">
                ${freshProd.stock > 0 ? `✓ موجود در انبار (${tf(freshProd.stock)} عدد)` : '✕ ناموجود'}
              </span>
            </div>

            <div class="pdp-spec-pills">
              ${(freshProd.pills || []).map(p => `<span class="spec-pill">⚡ ${e(p.text)}</span>`).join('')}
            </div>

            <div class="pdp-price-box">
              ${freshProd.stock > 0 ? `
                <div class="pdp-price-row">
                  <span class="pdp-price-main num-fa">${f(freshProd.price)} <small style="font-size:0.95rem">تومان</small></span>
                  ${freshProd.discount_pct > 0 ? `<span class="pdp-price-old num-fa">${f(freshProd.original_price)} تومان</span>` : ''}
                </div>
                ${savings > 0 ? `<div class="savings-pill num-fa">🏷 صرفه‌جویی: ${f(savings)} تومان</div>` : ''}
              ` : `<div class="out-of-stock-tag" style="font-size:1.1rem">این محصول در حال حاضر موجود نیست</div>`}
            </div>

            ${freshProd.variants && freshProd.variants.length ? `
              <div class="form-group">
                <label class="form-label">انتخاب مدل / پیکربندی:</label>
                <div style="display:flex;gap:8px;flex-wrap:wrap">
                  ${freshProd.variants.map(v => `
                    <button type="button" class="btn btn-sm ${v === selectedVariant ? 'btn-outline-neon' : 'btn-secondary'}" data-pdp-variant="${e(v)}">${e(v)}</button>
                  `).join('')}
                </div>
              </div>
            ` : ''}

            <div class="pdp-buy-row">
              <div class="qty-stepper">
                <button type="button" id="pdp-qty-dec" aria-label="کاهش تعداد">−</button>
                <span id="pdp-qty-val" class="num-fa">${tf(qty)}</span>
                <button type="button" id="pdp-qty-inc" aria-label="افزایش تعداد">+</button>
              </div>
              <button type="button" class="btn btn-primary btn-lg" id="pdp-add-to-cart" style="flex:1;min-width:190px" ${freshProd.stock <= 0 ? 'disabled' : ''}>
                🛒 افزودن به سبد خرید
              </button>
              <button type="button" class="wishlist-btn ${MrTeechnologyState.isInWishlist(freshProd.id) ? 'active' : ''}" data-wish-toggle="${freshProd.id}" style="width:48px;height:48px;border-radius:14px" title="افزودن به علاقه‌مندی‌ها" aria-label="افزودن به علاقه‌مندی‌ها">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="${MrTeechnologyState.isInWishlist(freshProd.id) ? 'currentColor' : 'none'}" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              </button>
            </div>
          </div>

          <aside class="pdp-sidebar-guarantees">
            <div class="pdp-guarantee-item"><div class="trust-icon">🚚</div><div class="trust-text"><strong>ارسال سریع</strong><span>به سراسر کشور</span></div></div>
            <div class="pdp-guarantee-item"><div class="trust-icon">🛡️</div><div class="trust-text"><strong>ضمانت اصالت کالا</strong><span>و ۷ روز بازگشت وجه</span></div></div>
            <div class="pdp-guarantee-item"><div class="trust-icon">🎧</div><div class="trust-text"><strong>پشتیبانی ۲۴ ساعته</strong><span>۷ روز هفته</span></div></div>
            <div class="pdp-guarantee-item"><div class="trust-icon">💳</div><div class="trust-text"><strong>نسخه نمایشی فرانت‌اند</strong><span>ثبت سفارش آزمایشی و محلی</span></div></div>
          </aside>
        </div>

        <div class="pdp-tabs-container">
          <div class="pdp-tabs-nav" role="tablist">
            <button type="button" class="pdp-tab-btn ${activeTab === 'desc' ? 'active' : ''}" data-tab="desc">📄 توضیحات محصول</button>
            <button type="button" class="pdp-tab-btn ${activeTab === 'specs' ? 'active' : ''}" data-tab="specs">⚙️ مشخصات فنی</button>
            <button type="button" class="pdp-tab-btn ${activeTab === 'reviews' ? 'active' : ''}" data-tab="reviews">⭐ نظرات کاربران (${tf(reviews.length)})</button>
            <button type="button" class="pdp-tab-btn ${activeTab === 'qa' ? 'active' : ''}" data-tab="qa">❓ پرسش و پاسخ (${tf(questions.length)})</button>
          </div>

          <div class="pdp-tab-panel ${activeTab === 'desc' ? 'active' : ''}" id="tab-panel-desc">
            <div style="display:grid;grid-template-columns:1.2fr 1fr;gap:24px;align-items:center" class="cart-layout-grid">
              <div>
                <h3 style="margin-bottom:12px">بررسی تخصصی ${e(freshProd.name_fa)}</h3>
                <p style="color:var(--text-secondary);margin-bottom:18px">${e(freshProd.description)}</p>
                <h4 style="margin-bottom:12px;color:var(--electric-blue)">ویژگی‌های کلیدی محصول:</h4>
                <ul style="list-style:none;display:flex;flex-direction:column;gap:10px">
                  ${(freshProd.key_features || []).map(kf => `<li style="display:flex;align-items:center;gap:8px"><span style="color:var(--success);font-weight:900">✓</span><span>${e(kf)}</span></li>`).join('')}
                </ul>
              </div>
              <div class="panel-card" style="background:radial-gradient(circle at center, rgba(8,123,255,0.28), var(--bg-card));text-align:center">
                <img src="${gallery[1] || gallery[0]}" alt="${e(freshProd.name_fa)}" style="max-height:240px;margin:0 auto 12px;object-fit:contain" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'">
                <strong style="color:var(--electric-blue);display:block">عملکردی فراتر از انتظار</strong>
                <span style="font-size:0.84rem;color:var(--text-secondary)">گارانتی اصلی و پشتیبانی تخصصی mr.teechnology</span>
              </div>
            </div>
          </div>

          <div class="pdp-tab-panel ${activeTab === 'specs' ? 'active' : ''}" id="tab-panel-specs">
            <h3 style="margin-bottom:16px">جدول مشخصات فنی کامل</h3>
            <table class="specs-table">
              <tbody>
                <tr><th>برند سازنده</th><td>${e(freshProd.brand)} (${e(freshProd.brand_fa)})</td></tr>
                <tr><th>کد کالا (SKU)</th><td>${e(freshProd.sku)}</td></tr>
                ${Object.entries(freshProd.specs || {}).map(([k, v]) => `<tr><th>${e(k)}</th><td>${e(v)}</td></tr>`).join('')}
              </tbody>
            </table>
          </div>

          <div class="pdp-tab-panel ${activeTab === 'reviews' ? 'active' : ''}" id="tab-panel-reviews">
            <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:24px" class="cart-layout-grid">
              <div>
                <h3 style="margin-bottom:16px">دیدگاه‌های ثبت‌شده کاربران</h3>
                <div style="display:flex;flex-direction:column;gap:12px">
                  ${reviews.map(r => `
                    <div class="panel-card" style="padding:16px">
                      <div style="display:flex;justify-content:space-between;margin-bottom:6px">
                        <strong>${e(r.author)} ${r.verified ? '<span style="color:var(--success);font-size:0.78rem">(خریدار تاییدشده)</span>' : ''}</strong>
                        <span style="color:#FBBF24" class="num-fa">${'★'.repeat(r.rating)}</span>
                      </div>
                      <p style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:6px">${e(r.comment)}</p>
                      <span style="font-size:0.76rem;color:var(--text-muted)">${e(r.date)}</span>
                    </div>
                  `).join('')}
                </div>
              </div>
              <form id="pdp-review-form" class="panel-card">
                <h3 style="margin-bottom:14px">ثبت دیدگاه جدید</h3>
                <div class="form-group"><label class="form-label" for="rev-author">نام شما <span class="req">*</span></label><input type="text" id="rev-author" class="form-control" required></div>
                <div class="form-group"><label class="form-label" for="rev-rating">امتیاز شما <span class="req">*</span></label><select id="rev-rating" class="form-control"><option value="5">۵ ستاره — عالی</option><option value="4">۴ ستاره — خوب</option><option value="3">۳ ستاره — متوسط</option></select></div>
                <div class="form-group"><label class="form-label" for="rev-comment">متن دیدگاه <span class="req">*</span></label><textarea id="rev-comment" class="form-control" rows="4" required></textarea></div>
                <button type="submit" class="btn btn-primary" style="width:100%">ثبت دیدگاه</button>
              </form>
            </div>
          </div>

          <div class="pdp-tab-panel ${activeTab === 'qa' ? 'active' : ''}" id="tab-panel-qa">
            <div style="display:grid;grid-template-columns:1.3fr 1fr;gap:24px" class="cart-layout-grid">
              <div>
                <h3 style="margin-bottom:16px">پرسش‌ها و پاسخ‌های فنی</h3>
                <div style="display:flex;flex-direction:column;gap:12px">
                  ${questions.map(q => `
                    <div class="panel-card" style="padding:16px">
                      <div style="font-weight:700;margin-bottom:8px">❓ ${e(q.question)} <span style="font-size:0.78rem;color:var(--text-muted)">(${e(q.author)})</span></div>
                      <div style="background:rgba(8,123,255,0.1);border-right:3px solid var(--electric-blue);padding:10px 12px;border-radius:8px;font-size:0.88rem;color:var(--text-secondary)">
                        <strong style="color:var(--electric-blue)">پاسخ کارشناس mr.teechnology:</strong> ${e(q.answer)}
                      </div>
                    </div>
                  `).join('')}
                </div>
              </div>
              <form id="pdp-qa-form" class="panel-card">
                <h3 style="margin-bottom:14px">پرسش خود را بپرسید</h3>
                <div class="form-group"><label class="form-label" for="qa-author">نام شما <span class="req">*</span></label><input type="text" id="qa-author" class="form-control" required></div>
                <div class="form-group"><label class="form-label" for="qa-text">متن پرسش <span class="req">*</span></label><textarea id="qa-text" class="form-control" rows="4" required></textarea></div>
                <button type="submit" class="btn btn-primary" style="width:100%">ارسال پرسش</button>
              </form>
            </div>
          </div>
        </div>

        <section class="section-block">
          <div class="section-header"><h2 class="section-title">محصولات مشابه</h2><a href="category.html?cat=${encodeURIComponent(freshProd.category)}" class="section-link">مشاهده همه ←</a></div>
          <div class="products-grid" id="pdp-similar-grid"></div>
        </section>

        <section class="section-block">
          <div class="section-header"><h2 class="section-title">محصولات مرتبط و پیشنهادی</h2><a href="shop.html" class="section-link">فروشگاه کامل ←</a></div>
          <div class="products-grid" id="pdp-related-grid"></div>
        </section>
      `;

      const prevBtn = document.getElementById('pdp-prev-img');
      const nextBtn = document.getElementById('pdp-next-img');
      if (prevBtn) prevBtn.onclick = () => { activeImgIdx = (activeImgIdx - 1 + gallery.length) % gallery.length; renderPDP(); };
      if (nextBtn) nextBtn.onclick = () => { activeImgIdx = (activeImgIdx + 1) % gallery.length; renderPDP(); };
      host.querySelectorAll('[data-pdp-thumb]').forEach(b => { b.onclick = () => { activeImgIdx = Number(b.dataset.pdpThumb); renderPDP(); }; });
      const openLB = () => MrTeechnologyUI.openLightbox(gallery, activeImgIdx, freshProd.name_fa);
      document.getElementById('pdp-open-lightbox').onclick = openLB;
      document.getElementById('pdp-thumb-zoom').onclick = openLB;
      document.getElementById('pdp-main-img').onclick = openLB;

      host.querySelectorAll('[data-pdp-variant]').forEach(b => { b.onclick = () => { selectedVariant = b.dataset.pdpVariant; renderPDP(); }; });
      document.getElementById('pdp-qty-dec').onclick = () => { if (qty > 1) { qty--; renderPDP(); } };
      document.getElementById('pdp-qty-inc').onclick = () => { if (qty < freshProd.stock) { qty++; renderPDP(); } else MrTeechnologyUI.showToast('حداکثر موجودی انبار انتخاب شده است.', 'info'); };

      document.getElementById('pdp-add-to-cart').onclick = () => {
        const res = MrTeechnologyState.addToCart(freshProd.id, qty, selectedVariant);
        if (res.ok) { MrTeechnologyUI.showToast(res.warning || 'محصول به سبد خرید اضافه شد.', 'success'); MrTeechnologyUI.openMiniCart(); }
        else MrTeechnologyUI.showToast(res.error, 'error');
      };

      host.querySelectorAll('.pdp-tab-btn').forEach(btn => {
        btn.onclick = () => {
          activeTab = btn.dataset.tab;
          host.querySelectorAll('.pdp-tab-btn').forEach(b => b.classList.remove('active'));
          host.querySelectorAll('.pdp-tab-panel').forEach(p => p.classList.remove('active'));
          btn.classList.add('active');
          document.getElementById('tab-panel-' + activeTab).classList.add('active');
        };
      });

      const curUser = MrTeechnologyState.getCurrentUser();
      const revAuthorInp = document.getElementById('rev-author');
      const qaAuthorInp = document.getElementById('qa-author');
      if (curUser) {
        if (revAuthorInp) revAuthorInp.value = `${curUser.firstName} ${curUser.lastName}`;
        if (qaAuthorInp) qaAuthorInp.value = `${curUser.firstName} ${curUser.lastName}`;
      }

      document.getElementById('pdp-review-form').onsubmit = ev => {
        ev.preventDefault();
        const author = document.getElementById('rev-author').value.trim();
        const rating = document.getElementById('rev-rating').value;
        const comment = document.getElementById('rev-comment').value.trim();
        if (author.length < 2 || comment.length < 5) return MrTeechnologyUI.showToast('لطفاً نام و متن دیدگاه را کامل وارد کنید.', 'error');
        MrTeechnologyState.addProductReview(freshProd.id, { author, rating, comment });
        MrTeechnologyUI.showToast('دیدگاه شما با موفقیت ثبت شد.', 'success');
        activeTab = 'reviews';
        renderPDP();
      };

      document.getElementById('pdp-qa-form').onsubmit = ev => {
        ev.preventDefault();
        const author = document.getElementById('qa-author').value.trim();
        const question = document.getElementById('qa-text').value.trim();
        if (author.length < 2 || question.length < 5) return MrTeechnologyUI.showToast('لطفاً نام و متن پرسش را وارد کنید.', 'error');
        MrTeechnologyState.addProductQuestion(freshProd.id, { author, question });
        MrTeechnologyUI.showToast('پرسش شما ثبت شد.', 'success');
        activeTab = 'qa';
        renderPDP();
      };

      const all = MrTeechnologyState.getProducts();
      document.getElementById('pdp-similar-grid').innerHTML = all.filter(p => p.category === freshProd.category && p.id !== freshProd.id).slice(0, 4).map(MrTeechnologyUI.renderProductCard).join('');
      document.getElementById('pdp-related-grid').innerHTML = all.filter(p => p.category !== freshProd.category && p.stock > 0).slice(0, 4).map(MrTeechnologyUI.renderProductCard).join('');
    }

    renderPDP();
    window.__mrtechRefreshActivePage = renderPDP;
  }

  function initCartPage() {
    const host = document.getElementById('cart-page-host');
    if (!host) return;

    function renderCart() {
      const summary = MrTeechnologyState.getCartSummary();
      const e = MrTeechnologyState.escapeHTML;
      const f = MrTeechnologyState.formatPrice;
      const tf = MrTeechnologyState.toFaDigits;

      if (!summary.items.length) {
        host.innerHTML = `<div class="panel-card" style="text-align:center;padding:56px 24px"><h2 style="margin-bottom:10px">سبد خرید شما در حال حاضر خالی است</h2><p style="color:var(--text-secondary);margin-bottom:24px">می‌توانید از میان بیش از ۱۵۰ محصول تخصصی mr.teechnology کالای دلخواه خود را انتخاب کنید.</p><a href="shop.html" class="btn btn-primary btn-lg">ورود به فروشگاه ←</a></div>`;
        return;
      }

      host.innerHTML = `
        <div style="display:grid;grid-template-columns:1.5fr 1fr;gap:24px;align-items:start" class="cart-layout-grid">
          <div class="panel-card">
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;padding-bottom:14px;border-bottom:1px solid var(--border-color);flex-wrap:wrap;gap:10px">
              <h2 style="font-size:1.2rem">اقلام سبد خرید (<span class="num-fa">${tf(summary.totalCount)}</span> کالا)</h2>
              <button type="button" id="clear-entire-cart-btn" class="btn btn-danger btn-sm">حذف تمام محصولات</button>
            </div>
            <div style="display:flex;flex-direction:column;gap:14px">
              ${summary.items.map(item => `
                <div style="display:flex;align-items:center;gap:16px;padding:14px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:14px;flex-wrap:wrap">
                  <img src="${item.product.image}" alt="${e(item.product.name_fa)}" style="width:82px;height:82px;object-fit:contain;background:var(--bg-secondary);border-radius:10px;padding:6px" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'">
                  <div style="flex:1;min-width:180px">
                    <a href="product.html?id=${item.productId}" style="font-weight:700;font-size:0.98rem;display:block;margin-bottom:4px">${e(item.product.name_fa)}</a>
                    <div style="font-size:0.8rem;color:var(--text-secondary)">مدل: ${e(item.variant)} • موجودی انبار: <span class="num-fa">${tf(item.product.stock)}</span></div>
                    <div style="font-size:0.86rem;color:var(--text-muted);margin-top:4px" class="num-fa">قیمت واحد: ${f(item.product.price)} تومان</div>
                  </div>
                  <div class="qty-stepper">
                    <button type="button" data-cart-dec="${item.productId}" data-cart-var="${e(item.variant)}" aria-label="کاهش تعداد">−</button>
                    <span class="num-fa">${tf(item.qty)}</span>
                    <button type="button" data-cart-inc="${item.productId}" data-cart-var="${e(item.variant)}" aria-label="افزایش تعداد">+</button>
                  </div>
                  <div style="min-width:130px;text-align:left">
                    <div style="font-weight:800;color:var(--electric-blue);font-size:1.02rem" class="num-fa">${f(item.lineTotal)} تومان</div>
                    <button type="button" style="color:var(--error);font-size:0.8rem;margin-top:6px" data-cart-del="${item.productId}" data-cart-var="${e(item.variant)}">✕ حذف کالا</button>
                  </div>
                </div>
              `).join('')}
            </div>
            <div style="margin-top:20px"><a href="shop.html" class="btn btn-secondary">→ ادامه خرید از فروشگاه</a></div>
          </div>

          <div class="panel-card">
            <h3 style="margin-bottom:16px;padding-bottom:12px;border-bottom:1px solid var(--border-color)">خلاصه مالی سفارش</h3>
            <form id="cart-coupon-form" style="display:flex;gap:8px;margin-bottom:16px">
              <input type="text" id="coupon-code-input" class="form-control" placeholder="کد تخفیف (مثلاً TECH10)" aria-label="کد تخفیف" value="${summary.activeCoupon ? e(summary.activeCoupon.code) : ''}" style="flex:1;min-width:0">
              <button type="submit" class="btn btn-outline-neon btn-sm">اعمال کد</button>
            </form>
            ${summary.activeCoupon ? `
              <div style="display:flex;justify-content:space-between;align-items:center;background:rgba(22,199,132,0.12);border:1px solid var(--success);padding:8px 12px;border-radius:8px;font-size:0.82rem;color:var(--success);margin-bottom:14px">
                <span>✓ ${e(summary.activeCoupon.label)}</span>
                <button type="button" id="remove-coupon-btn" style="color:var(--error);font-weight:700">حذف</button>
              </div>
            ` : `<div style="font-size:0.78rem;color:var(--text-muted);margin-bottom:14px">کدهای فعال نمونه: <strong>TECH10</strong> | <strong>WELCOME15</strong> | <strong>FREESHIP</strong></div>`}

            <div style="display:flex;flex-direction:column;gap:12px;font-size:0.94rem;margin-bottom:18px">
              <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">مجموع قیمت کالاها:</span><span class="num-fa">${f(summary.subtotal)} تومان</span></div>
              ${summary.productSavings > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--success)"><span>سود شما از تخفیف محصولات:</span><span class="num-fa">${f(summary.productSavings)} تومان</span></div>` : ''}
              ${summary.couponDiscount > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--success)"><span>تخفیف کد جشنواره:</span><span class="num-fa">− ${f(summary.couponDiscount)} تومان</span></div>` : ''}
              <div style="display:flex;justify-content:space-between"><span style="color:var(--text-secondary)">هزینه ارسال برآوردی:</span><span class="num-fa">${summary.shippingCost === 0 ? '<strong style="color:var(--success)">رایگان</strong>' : f(summary.shippingCost) + ' تومان'}</span></div>
              <div style="display:flex;justify-content:space-between;padding-top:14px;border-top:1px solid var(--border-color);font-size:1.15rem;font-weight:900">
                <span>مبلغ قابل پرداخت:</span><span style="color:var(--electric-blue)" class="num-fa">${f(summary.total)} تومان</span>
              </div>
            </div>
            <a href="checkout.html" class="btn btn-primary btn-lg" style="width:100%">ادامه و تکمیل سفارش ←</a>
          </div>
        </div>
      `;

      document.getElementById('clear-entire-cart-btn').onclick = () => {
        MrTeechnologyState.clearCart();
        MrTeechnologyUI.showToast('تمام محصولات از سبد خرید حذف شدند.', 'info');
      };
      host.querySelectorAll('[data-cart-inc]').forEach(b => {
        b.onclick = () => {
          const id = Number(b.dataset.cartInc), v = b.dataset.cartVar;
          const cur = MrTeechnologyState.getCartSummary().items.find(i => i.productId === id && i.variant === v);
          if (cur) {
            const res = MrTeechnologyState.updateCartQty(id, v, cur.qty + 1);
            if (res && res.warning) MrTeechnologyUI.showToast(res.warning, 'info');
          }
        };
      });
      host.querySelectorAll('[data-cart-dec]').forEach(b => {
        b.onclick = () => {
          const id = Number(b.dataset.cartDec), v = b.dataset.cartVar;
          const cur = MrTeechnologyState.getCartSummary().items.find(i => i.productId === id && i.variant === v);
          if (cur) MrTeechnologyState.updateCartQty(id, v, cur.qty - 1);
        };
      });
      host.querySelectorAll('[data-cart-del]').forEach(b => {
        b.onclick = () => {
          MrTeechnologyState.removeFromCart(Number(b.dataset.cartDel), b.dataset.cartVar);
          MrTeechnologyUI.showToast('کالا از سبد خرید حذف شد.', 'info');
        };
      });
      document.getElementById('cart-coupon-form').onsubmit = ev => {
        ev.preventDefault();
        const res = MrTeechnologyState.applyCoupon(document.getElementById('coupon-code-input').value);
        if (res.ok) MrTeechnologyUI.showToast('کد تخفیف اعمال شد.', 'success');
        else MrTeechnologyUI.showToast(res.error, 'error');
      };
      const remCoup = document.getElementById('remove-coupon-btn');
      if (remCoup) remCoup.onclick = () => { MrTeechnologyState.removeCoupon(); };
    }

    renderCart();
    MrTeechnologyState.subscribe(renderCart);
    window.__mrtechRefreshActivePage = renderCart;
  }

  function initCheckoutPage() {
    const host = document.getElementById('checkout-page-host');
    if (!host) return;
    let orderCompleted = false;
    let selectedShippingKey = 'pishtaz';
    let lastRenderedUserId = '__init__';

    const e = MrTeechnologyState.escapeHTML;
    const f = MrTeechnologyState.formatPrice;
    const tf = MrTeechnologyState.toFaDigits;

    function getShippingInfo(subtotal) {
      if (selectedShippingKey === 'tipax') {
        return { label: 'ارسال سریع تیپاکس (۱ تا ۲ روز کاری)', cost: 260000 };
      }
      if (selectedShippingKey === 'express') {
        return { label: 'پیک اکسپرس اختصاصی mr.teechnology (تحویل همان روز)', cost: 350000 };
      }
      return {
        label: 'پست پیشتاز ویژه (۲ تا ۳ روز کاری)',
        cost: subtotal >= 15000000 ? 0 : 180000
      };
    }

    function renderEmptyCheckout() {
      host.innerHTML = `<div class="panel-card" style="text-align:center;padding:48px"><h2>سبد خرید شما خالی است</h2><p style="color:var(--text-secondary);margin:12px 0 20px">برای ثبت سفارش ابتدا محصولات مورد نظر خود را به سبد خرید اضافه کنید.</p><a href="shop.html" class="btn btn-primary">بازگشت به فروشگاه</a></div>`;
    }

    function updateSummaryBox() {
      if (orderCompleted) return;
      const curUser = MrTeechnologyState.getCurrentUser();
      const curUid = curUser ? curUser.id : null;
      if (curUid !== lastRenderedUserId) {
        renderCheckoutShell();
        return;
      }
      const box = document.getElementById('checkout-summary-box');
      if (!box) {
        if (MrTeechnologyState.getCartSummary(0).items.length) renderCheckoutShell();
        return;
      }
      const rawCheck = MrTeechnologyState.getCartSummary(0);
      if (!rawCheck.items.length) {
        renderEmptyCheckout();
        return;
      }
      const ship = getShippingInfo(rawCheck.subtotal);
      const s = MrTeechnologyState.getCartSummary(ship.cost);
      const pishtazLbl = document.getElementById('pishtaz-cost-label');
      if (pishtazLbl) {
        pishtazLbl.textContent = s.subtotal >= 15000000 ? 'رایگان' : '۱۸۰,۰۰۰ تومان';
      }

      box.innerHTML = `
        <h3 style="margin-bottom:14px;padding-bottom:10px;border-bottom:1px solid var(--border-color)">خلاصه سفارش (<span class="num-fa">${tf(s.totalCount)}</span> کالا)</h3>
        <div style="display:flex;flex-direction:column;gap:12px;margin-bottom:16px">
          ${s.items.map(i => `
            <div class="checkout-summary-item">
              <div class="checkout-item-title-col">
                <a href="product.html?id=${i.product.id}" class="checkout-product-link">${e(i.product.name_fa)}</a>
                <span class="checkout-item-variant">${e(i.variant || '')}</span>
              </div>
              <div class="checkout-item-qty">
                <button type="button" data-co-dec="${i.product.id}" data-co-var="${e(i.variant || '')}" aria-label="کاهش تعداد">−</button>
                <span class="num-fa">${tf(i.qty)}</span>
                <button type="button" data-co-inc="${i.product.id}" data-co-var="${e(i.variant || '')}" aria-label="افزایش تعداد">+</button>
              </div>
              <strong class="num-fa checkout-line-total">${f(i.lineTotal)} تومان</strong>
              <button type="button" class="checkout-remove-item" data-checkout-remove="${i.product.id}" data-checkout-variant="${e(i.variant || '')}" aria-label="حذف ${e(i.product.name_fa)}" title="حذف کالا">×</button>
            </div>
          `).join('')}
        </div>
        <div style="border-top:1px solid var(--border-color);padding-top:12px;display:flex;flex-direction:column;gap:10px;font-size:0.9rem">
          <div style="display:flex;justify-content:space-between"><span>جمع کالاها:</span><span class="num-fa">${f(s.subtotal)} تومان</span></div>
          ${s.couponDiscount > 0 ? `<div style="display:flex;justify-content:space-between;color:var(--success)"><span>تخفیف:</span><span class="num-fa">− ${f(s.couponDiscount)} تومان</span></div>` : ''}
          <div style="display:flex;justify-content:space-between"><span>هزینه ارسال:</span><span class="num-fa">${s.shippingCost === 0 ? '<strong style="color:var(--success)">رایگان</strong>' : f(s.shippingCost) + ' تومان'}</span></div>
          <div style="display:flex;justify-content:space-between;font-size:1.15rem;font-weight:900;padding-top:10px;border-top:1px solid var(--border-color)"><span>مبلغ نهایی:</span><span style="color:var(--electric-blue)" class="num-fa">${f(s.total)} تومان</span></div>
        </div>
      `;
    }

    function renderCheckoutShell() {
      if (orderCompleted) return;
      const user = MrTeechnologyState.getCurrentUser();
      lastRenderedUserId = user ? user.id : null;
      const initialSummary = MrTeechnologyState.getCartSummary();
      if (!initialSummary.items.length) {
        renderEmptyCheckout();
        return;
      }

      const defaultAddr = user && user.addresses && user.addresses[0] ? user.addresses[0] : null;

      host.innerHTML = `
        <div style="display:grid;grid-template-columns:1.45fr 1fr;gap:24px;align-items:start" class="cart-layout-grid">
          <form id="checkout-form" class="panel-card" novalidate>
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;flex-wrap:wrap;gap:8px">
              <h2>اطلاعات گیرنده و آدرس ارسال</h2>
              ${user ? `<span style="font-size:0.82rem;color:var(--success)">✓ اطلاعات حساب کاربری شما به‌صورت خودکار بارگذاری شد</span>` : `<a href="auth.html?redirect=checkout.html" style="font-size:0.84rem;color:var(--electric-blue)">ورود برای تکمیل خودکار اطلاعات ←</a>`}
            </div>
            ${user && user.addresses && user.addresses.length ? `<div class="form-group"><label class="form-label" for="saved-addr-select">انتخاب از آدرس‌های ذخیره شده پروفایل:</label><select id="saved-addr-select" class="form-control">${user.addresses.map((a, idx) => `<option value="${idx}">${e(a.title)} — ${e(a.province)}، ${e(a.city)}، ${e(a.address)}</option>`).join('')}</select></div>` : ''}
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label" for="co-fullname">نام و نام خانوادگی <span class="req">*</span></label><input type="text" id="co-fullname" class="form-control" required value="${user ? e(user.firstName + ' ' + user.lastName) : ''}"><span class="field-error" id="err-co-fullname"></span></div>
              <div class="form-group"><label class="form-label" for="co-mobile">شماره موبایل <span class="req">*</span></label><input type="tel" id="co-mobile" class="form-control" required placeholder="09123456789" value="${user ? e(user.mobile) : ''}"><span class="field-error" id="err-co-mobile"></span></div>
            </div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label" for="co-email">ایمیل <span class="req">*</span></label><input type="email" id="co-email" class="form-control" required value="${user ? e(user.email) : ''}"><span class="field-error" id="err-co-email"></span></div>
              <div class="form-group"><label class="form-label" for="co-postal">کد پستی ۱۰ رقمی <span class="req">*</span></label><input type="text" id="co-postal" class="form-control" maxlength="10" required placeholder="1417613151" value="${defaultAddr ? e(defaultAddr.postalCode) : ''}"><span class="field-error" id="err-co-postal"></span></div>
            </div>
            <div class="form-grid-2">
              <div class="form-group"><label class="form-label" for="co-province">استان <span class="req">*</span></label><select id="co-province" class="form-control" required><option value="تهران">تهران</option><option value="اصفهان">اصفهان</option><option value="خراسان رضوی">خراسان رضوی</option><option value="فارس">فارس</option><option value="آذربایجان شرقی">آذربایجان شرقی</option><option value="البرز">البرز</option><option value="مازندران">مازندران</option><option value="گیلان">گیلان</option></select></div>
              <div class="form-group"><label class="form-label" for="co-city">شهر <span class="req">*</span></label><input type="text" id="co-city" class="form-control" required value="${defaultAddr ? e(defaultAddr.city) : 'تهران'}"><span class="field-error" id="err-co-city"></span></div>
            </div>
            <div class="form-group"><label class="form-label" for="co-address">آدرس دقیق پستی <span class="req">*</span></label><textarea id="co-address" class="form-control" rows="2" required>${defaultAddr ? e(defaultAddr.address) : ''}</textarea><span class="field-error" id="err-co-address"></span></div>
            <div class="form-group"><label class="form-label" for="co-note">توضیحات تکمیلی سفارش (اختیاری)</label><input type="text" id="co-note" class="form-control" placeholder="زمان مناسب تحویل..."></div>
            <h3 style="margin:22px 0 12px">انتخاب روش ارسال</h3>
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:20px">
              <label class="panel-card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;gap:10px"><span><input type="radio" name="shipping_method" value="pishtaz" ${selectedShippingKey === 'pishtaz' ? 'checked' : ''}> پست پیشتاز ویژه (۲ تا ۳ روز کاری)</span><strong id="pishtaz-cost-label" class="num-fa" style="color:var(--electric-blue)">${initialSummary.subtotal >= 15000000 ? 'رایگان' : '۱۸۰,۰۰۰ تومان'}</strong></label>
              <label class="panel-card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;gap:10px"><span><input type="radio" name="shipping_method" value="tipax" ${selectedShippingKey === 'tipax' ? 'checked' : ''}> ارسال سریع تیپاکس (۱ تا ۲ روز کاری)</span><strong class="num-fa" style="color:var(--electric-blue)">۲۶۰,۰۰۰ تومان</strong></label>
              <label class="panel-card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;gap:10px"><span><input type="radio" name="shipping_method" value="express" ${selectedShippingKey === 'express' ? 'checked' : ''}> پیک اکسپرس اختصاصی mr.teechnology (تحویل همان روز)</span><strong class="num-fa" style="color:var(--electric-blue)">۳۵۰,۰۰۰ تومان</strong></label>
            </div>
            <h3 style="margin:22px 0 12px">انتخاب روش پرداخت</h3>
            <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:14px">
              <label class="panel-card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;gap:10px"><span><input type="radio" name="payment_method" value="درگاه پرداخت اینترنتی شاپرک (شبیه‌ساز نمایشی)" checked> پرداخت آنلاین از طریق درگاه بانکی شاپرک</span><span style="font-size:0.78rem;color:var(--electric-blue)">شبیه‌ساز نمایشی</span></label>
              <label class="panel-card" style="padding:12px 16px;display:flex;justify-content:space-between;align-items:center;cursor:pointer;gap:10px"><span><input type="radio" name="payment_method" value="پرداخت در محل (ویژه تهران)"> پرداخت در محل هنگام تحویل کالا</span><span style="font-size:0.78rem;color:var(--text-secondary)">کارت‌خوان سیار</span></label>
            </div>
            <div class="alert-box info show" style="font-size:0.82rem">توجه فنی: این نسخه کاملاً Front-End است و درگاه بانکی واقعی متصل به سرور ندارد؛ ثبت سفارش به‌صورت آزمایشی در مرورگر انجام می‌شود.</div>
            <button type="submit" id="submit-order-btn" class="btn btn-primary btn-lg" style="width:100%;margin-top:8px">تأیید و ثبت نهایی سفارش ←</button>
          </form>
          <div class="panel-card" id="checkout-summary-box"></div>
        </div>
      `;

      if (defaultAddr) {
        const provEl = document.getElementById('co-province');
        if (provEl) provEl.value = defaultAddr.province;
      }

      const savedSel = document.getElementById('saved-addr-select');
      if (savedSel && user) {
        savedSel.onchange = () => {
          const a = user.addresses[Number(savedSel.value)];
          if (a) {
            document.getElementById('co-province').value = a.province;
            document.getElementById('co-city').value = a.city;
            document.getElementById('co-postal').value = a.postalCode;
            document.getElementById('co-address').value = a.address;
          }
        };
      }

      host.querySelectorAll('input[name="shipping_method"]').forEach(r => {
        r.onchange = () => {
          selectedShippingKey = r.value;
          updateSummaryBox();
        };
      });

      const checkoutSummary = document.getElementById('checkout-summary-box');
      checkoutSummary.addEventListener('click', ev => {
        const removeBtn = ev.target.closest('[data-checkout-remove]');
        if (removeBtn) {
          MrTeechnologyState.removeFromCart(Number(removeBtn.dataset.checkoutRemove), removeBtn.dataset.checkoutVariant || null);
          MrTeechnologyUI.showToast('کالا از سفارش حذف شد.', 'info');
          return;
        }
        const incBtn = ev.target.closest('[data-co-inc]');
        if (incBtn) {
          const id = Number(incBtn.dataset.coInc);
          const v = incBtn.dataset.coVar;
          const cur = MrTeechnologyState.getCartSummary().items.find(i => i.productId === id && (i.variant || '') === v);
          if (cur) {
            const res = MrTeechnologyState.updateCartQty(id, cur.variant, cur.qty + 1);
            if (res && res.warning) MrTeechnologyUI.showToast(res.warning, 'info');
          }
          return;
        }
        const decBtn = ev.target.closest('[data-co-dec]');
        if (decBtn) {
          const id = Number(decBtn.dataset.coDec);
          const v = decBtn.dataset.coVar;
          const cur = MrTeechnologyState.getCartSummary().items.find(i => i.productId === id && (i.variant || '') === v);
          if (cur) MrTeechnologyState.updateCartQty(id, cur.variant, cur.qty - 1);
        }
      });

      document.getElementById('checkout-form').onsubmit = ev => {
        ev.preventDefault();
        const fullName = document.getElementById('co-fullname').value.trim();
        const mobile = MrTeechnologyState.toEnDigits(document.getElementById('co-mobile').value.trim());
        const email = document.getElementById('co-email').value.trim();
        const postalCode = MrTeechnologyState.toEnDigits(document.getElementById('co-postal').value.trim());
        const province = document.getElementById('co-province').value;
        const city = document.getElementById('co-city').value.trim();
        const address = document.getElementById('co-address').value.trim();
        const note = document.getElementById('co-note').value.trim();
        const paymentMethod = host.querySelector('input[name="payment_method"]:checked').value;

        let valid = true;
        const setErr = (id, msg) => { document.getElementById(id).textContent = msg; if (msg) valid = false; };
        setErr('err-co-fullname', fullName.length < 3 ? 'نام و نام خانوادگی معتبر وارد کنید.' : '');
        setErr('err-co-mobile', !/^09\d{9}$/.test(mobile) ? 'شماره موبایل باید ۱۱ رقم و با 09 شروع شود.' : '');
        setErr('err-co-email', !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? 'ایمیل معتبر وارد کنید.' : '');
        setErr('err-co-postal', !/^\d{10}$/.test(postalCode) ? 'کد پستی باید دقیقاً ۱۰ رقم باشد.' : '');
        setErr('err-co-city', city.length < 2 ? 'نام شهر را وارد کنید.' : '');
        setErr('err-co-address', address.length < 10 ? 'آدرس دقیق پستی را وارد کنید.' : '');

        if (!valid) return MrTeechnologyUI.showToast('لطفاً خطاهای فرم تسویه حساب را برطرف کنید.', 'error');

        const submitBtn = document.getElementById('submit-order-btn');
        submitBtn.disabled = true;
        submitBtn.textContent = 'در حال ثبت سفارش و بررسی موجودی...';

        const curSub = MrTeechnologyState.getCartSummary(0).subtotal;
        const ship = getShippingInfo(curSub);

        const res = MrTeechnologyState.placeOrder({
          fullName, mobile, email, postalCode, province, city, address, note,
          shippingMethod: ship.label, shippingCost: ship.cost, paymentMethod
        });

        if (!res.ok) {
          submitBtn.disabled = false;
          submitBtn.textContent = 'تأیید و ثبت نهایی سفارش ←';
          return MrTeechnologyUI.showToast(res.error, 'error');
        }

        orderCompleted = true;
        const ord = res.order;
        host.innerHTML = `
          <div class="panel-card" style="max-width:720px;margin:0 auto;text-align:center;padding:42px 28px">
            <div style="width:68px;height:68px;border-radius:50%;background:rgba(22,199,132,0.16);color:var(--success);font-size:2rem;display:flex;align-items:center;justify-content:center;margin:0 auto 16px">✓</div>
            <h1 style="color:var(--success);margin-bottom:8px">سفارش آزمایشی شما با موفقیت ثبت شد!</h1>
            <p style="color:var(--text-secondary);margin-bottom:20px">از خرید شما از فروشگاه mr.teechnology سپاسگزاریم.</p>
            <div class="panel-card" style="background:var(--bg-card);margin-bottom:24px;text-align:right">
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap"><span>کد پیگیری سفارش:</span><strong style="color:var(--electric-blue);font-size:1.1rem">${e(ord.orderCode)}</strong></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap"><span>تحویل‌گیرنده:</span><strong>${e(ord.customerName)} (${e(ord.mobile)})</strong></div>
              <div style="display:flex;justify-content:space-between;margin-bottom:8px;gap:8px;flex-wrap:wrap"><span>روش ارسال:</span><span>${e(ord.shippingMethod)}</span></div>
              <div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap"><span>مبلغ سفارش:</span><strong class="num-fa" style="color:var(--success)">${f(ord.total)} تومان</strong></div>
            </div>
            <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
              <a href="tracking.html?code=${encodeURIComponent(ord.orderCode)}" class="btn btn-primary">پیگیری لحظه‌ای سفارش</a>
              <a href="index.html" class="btn btn-secondary">بازگشت به صفحه اصلی</a>
            </div>
          </div>
        `;
      };

      updateSummaryBox();
    }

    renderCheckoutShell();
    MrTeechnologyState.subscribe(updateSummaryBox);
    window.__mrtechRefreshActivePage = updateSummaryBox;
  }

  function sanitizeRedirectTarget(rawTarget) {
    if (!rawTarget) return '';
    const clean = String(rawTarget).trim();
    if (clean === 'account.html' || clean === 'auth.html') return '';
    if (/^[a-zA-Z0-9_-]+\.html(\?[a-zA-Z0-9_=&%-]+)?$/.test(clean)) {
      return clean;
    }
    return '';
  }

  function renderUnifiedAuthAndDashboard(host) {
    if (!host) return;
    const params = new URLSearchParams(window.location.search);
    const externalRedirect = sanitizeRedirectTarget(params.get('redirect'));
    const initialMode = params.get('mode') === 'register' ? 'register' : 'login';

    let authMode = initialMode;
    let activeTab = 'dashboard';
    let resetUserId = null;

    const e = MrTeechnologyState.escapeHTML;
    const f = MrTeechnologyState.formatPrice;
    const tf = MrTeechnologyState.toFaDigits;

    function render() {
      const curUser = MrTeechnologyState.getCurrentUser();

      if (curUser) {
        const orders = MrTeechnologyState.getUserOrders();
        const wishIds = MrTeechnologyState.getWishlistIds();
        const wishProducts = MrTeechnologyState.getProducts().filter(p => wishIds.includes(p.id));

        host.innerHTML = `
          <div style="display:grid;grid-template-columns:270px 1fr;gap:24px;align-items:start" class="shop-layout">
            <aside class="panel-card">
              <div style="padding-bottom:16px;margin-bottom:16px;border-bottom:1px solid var(--border-color)">
                <strong style="display:block;font-size:1.05rem">${e(curUser.firstName)} ${e(curUser.lastName)}</strong>
                <span style="font-size:0.82rem;color:var(--text-secondary)">${e(curUser.email || curUser.mobile)}</span>
              </div>
              <div style="display:flex;flex-direction:column;gap:6px">
                <button type="button" class="btn btn-sm ${activeTab === 'dashboard' ? 'btn-primary' : 'btn-secondary'}" style="justify-content:flex-start" data-acc-tab="dashboard">📊 داشبورد و خلاصه</button>
                <button type="button" class="btn btn-sm ${activeTab === 'profile' ? 'btn-primary' : 'btn-secondary'}" style="justify-content:flex-start" data-acc-tab="profile">👤 ویرایش اطلاعات فردی</button>
                <button type="button" class="btn btn-sm ${activeTab === 'addresses' ? 'btn-primary' : 'btn-secondary'}" style="justify-content:flex-start" data-acc-tab="addresses">📍 آدرس‌های ثبت‌شده</button>
                <button type="button" class="btn btn-sm ${activeTab === 'orders' ? 'btn-primary' : 'btn-secondary'}" style="justify-content:flex-start" data-acc-tab="orders">📦 تاریخچه سفارش‌ها (${tf(orders.length)})</button>
                <button type="button" class="btn btn-sm ${activeTab === 'wishlist' ? 'btn-primary' : 'btn-secondary'}" style="justify-content:flex-start" data-acc-tab="wishlist">❤️ علاقه‌مندی‌ها (${tf(wishProducts.length)})</button>
                <button type="button" class="btn btn-sm ${activeTab === 'password' ? 'btn-primary' : 'btn-secondary'}" style="justify-content:flex-start" data-acc-tab="password">🔒 تغییر رمز عبور</button>
                <a href="cart.html" class="btn btn-outline-neon btn-sm" style="justify-content:flex-start;margin-top:6px">🛒 مشاهده سبد خرید</a>
                <button type="button" id="account-logout-btn" class="btn btn-danger btn-sm" style="justify-content:flex-start;margin-top:6px">🚪 خروج از حساب کاربری</button>
              </div>
            </aside>

            <div class="panel-card">
              ${activeTab === 'dashboard' ? `
                <h1 style="font-size:1.45rem;margin-bottom:18px">داشبورد حساب کاربری</h1>
                <div class="account-stats-grid">
                  <div class="panel-card" style="background:var(--bg-card);text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--electric-blue)" class="num-fa">${tf(orders.length)}</div><div style="font-size:0.84rem;color:var(--text-secondary)">سفارش‌های ثبت‌شده</div></div>
                  <div class="panel-card" style="background:var(--bg-card);text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--success)" class="num-fa">${tf(wishProducts.length)}</div><div style="font-size:0.84rem;color:var(--text-secondary)">کالاهای مورد علاقه</div></div>
                  <div class="panel-card" style="background:var(--bg-card);text-align:center"><div style="font-size:1.6rem;font-weight:900;color:var(--purple-accent)" class="num-fa">${tf((curUser.addresses || []).length)}</div><div style="font-size:0.84rem;color:var(--text-secondary)">آدرس‌های فعال</div></div>
                </div>
                <h3 style="margin-bottom:12px">آخرین سفارش‌های شما</h3>
                ${orders.length ? orders.slice(0, 3).map(o => `
                  <div class="panel-card" style="background:var(--bg-card);margin-bottom:10px;display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px">
                    <div><strong style="color:var(--electric-blue)">${e(o.orderCode)}</strong><div style="font-size:0.82rem;color:var(--text-secondary)">${e(o.createdAt)} • ${e(o.status)}</div></div>
                    <div style="display:flex;align-items:center;gap:12px"><strong class="num-fa">${f(o.total)} تومان</strong><a href="tracking.html?code=${encodeURIComponent(o.orderCode)}" class="btn btn-outline-neon btn-sm">جزئیات و پیگیری</a></div>
                  </div>
                `).join('') : '<p style="color:var(--text-secondary)">هنوز سفارشی ثبت نکرده‌اید.</p>'}
              ` : activeTab === 'profile' ? `
                <h1 style="font-size:1.45rem;margin-bottom:18px">ویرایش اطلاعات شخصی</h1>
                <form id="acc-profile-form">
                  <div class="form-grid-2">
                    <div class="form-group"><label class="form-label" for="prof-fname">نام *</label><input type="text" id="prof-fname" class="form-control" required value="${e(curUser.firstName)}"></div>
                    <div class="form-group"><label class="form-label" for="prof-lname">نام خانوادگی *</label><input type="text" id="prof-lname" class="form-control" required value="${e(curUser.lastName)}"></div>
                  </div>
                  <div class="form-grid-2">
                    <div class="form-group"><label class="form-label" for="prof-mobile">شماره موبایل *</label><input type="tel" id="prof-mobile" class="form-control" required value="${e(curUser.mobile)}"></div>
                    <div class="form-group"><label class="form-label" for="prof-email">ایمیل *</label><input type="email" id="prof-email" class="form-control" required value="${e(curUser.email)}"></div>
                  </div>
                  <button type="submit" class="btn btn-primary">ذخیره تغییرات پروفایل</button>
                </form>
              ` : activeTab === 'addresses' ? `
                <h1 style="font-size:1.45rem;margin-bottom:18px">مدیریت آدرس‌های ارسال</h1>
                <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:22px">
                  ${(curUser.addresses || []).map(a => `
                    <div class="panel-card" style="background:var(--bg-card);display:flex;justify-content:space-between;align-items:center;gap:12px;flex-wrap:wrap">
                      <div><strong>${e(a.title)}</strong><div style="font-size:0.86rem;color:var(--text-secondary)">${e(a.province)}، ${e(a.city)} — ${e(a.address)} (کد پستی: ${e(a.postalCode)})</div></div>
                      <button type="button" class="btn btn-danger btn-sm" data-del-addr="${e(a.id)}">حذف</button>
                    </div>
                  `).join('') || '<p style="color:var(--text-secondary)">آدرسی ثبت نشده است.</p>'}
                </div>
                <form id="acc-add-addr-form" class="panel-card" style="background:var(--bg-card)">
                  <h3 style="margin-bottom:12px">افزودن آدرس جدید</h3>
                  <div class="form-grid-2">
                    <div class="form-group"><label class="form-label" for="addr-title">عنوان آدرس *</label><input type="text" id="addr-title" class="form-control" required placeholder="منزل / محل کار"></div>
                    <div class="form-group"><label class="form-label" for="addr-postal">کد پستی ۱۰ رقمی *</label><input type="text" id="addr-postal" class="form-control" maxlength="10" required></div>
                  </div>
                  <div class="form-grid-2">
                    <div class="form-group"><label class="form-label" for="addr-prov">استان *</label><input type="text" id="addr-prov" class="form-control" required value="تهران"></div>
                    <div class="form-group"><label class="form-label" for="addr-city">شهر *</label><input type="text" id="addr-city" class="form-control" required value="تهران"></div>
                  </div>
                  <div class="form-group"><label class="form-label" for="addr-full">آدرس کامل *</label><input type="text" id="addr-full" class="form-control" required></div>
                  <button type="submit" class="btn btn-primary btn-sm">ثبت آدرس</button>
                </form>
              ` : activeTab === 'orders' ? `
                <h1 style="font-size:1.45rem;margin-bottom:18px">تاریخچه و جزئیات سفارش‌ها</h1>
                ${orders.length ? orders.map(o => `
                  <div class="panel-card" style="background:var(--bg-card);margin-bottom:14px">
                    <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:10px;padding-bottom:10px;border-bottom:1px solid var(--border-color)">
                      <div><strong style="color:var(--electric-blue);font-size:1.05rem">${e(o.orderCode)}</strong><span style="font-size:0.82rem;color:var(--text-secondary);margin-right:10px">${e(o.createdAt)}</span></div>
                      <span style="color:var(--success);font-weight:700">${e(o.status)}</span>
                    </div>
                    <div style="padding:10px 0;font-size:0.88rem">${o.items.map(i => `<div>• ${e(i.name_fa)} (<span class="num-fa">${tf(i.qty)}</span> عدد) — <span class="num-fa">${f(i.unitPrice * i.qty)}</span> تومان</div>`).join('')}</div>
                    <div style="display:flex;justify-content:space-between;align-items:center;padding-top:10px;border-top:1px solid var(--border-color);flex-wrap:wrap;gap:10px"><strong class="num-fa">مبلغ کل: ${f(o.total)} تومان</strong><a href="tracking.html?code=${encodeURIComponent(o.orderCode)}" class="btn btn-outline-neon btn-sm">پیگیری مرسوله</a></div>
                  </div>
                `).join('') : '<p style="color:var(--text-secondary)">سفارشی یافت نشد.</p>'}
              ` : activeTab === 'wishlist' ? `
                <h1 style="font-size:1.45rem;margin-bottom:18px">لیست علاقه‌مندی‌های شما</h1>
                <div class="products-grid cols-3">${wishProducts.map(MrTeechnologyUI.renderProductCard).join('') || '<p style="color:var(--text-secondary)">لیست علاقه‌مندی‌ها خالی است.</p>'}</div>
              ` : `
                <h1 style="font-size:1.45rem;margin-bottom:18px">تغییر رمز عبور</h1>
                <form id="acc-pwd-form" style="max-width:420px">
                  <div class="form-group"><label class="form-label" for="old-pwd">رمز عبور فعلی *</label><input type="password" id="old-pwd" class="form-control" required></div>
                  <div class="form-group"><label class="form-label" for="new-pwd">رمز عبور جدید *</label><input type="password" id="new-pwd" class="form-control" required></div>
                  <button type="submit" class="btn btn-primary">به‌روزرسانی رمز عبور</button>
                </form>
              `}
              <div style="margin-top:24px;padding:12px 14px;background:var(--bg-card);border:1px solid var(--border-color);border-radius:10px;font-size:0.78rem;color:var(--text-muted)">
                توجه: این پروژه صرفاً یک نسخه فرانت‌اند (Front-End) بدون سرور است و اطلاعات حساب کاربری و سفارش‌ها صرفاً به‌صورت نمایشی در حافظه محلی مرورگر (localStorage) نگهداری می‌شود.
              </div>
            </div>
          </div>
        `;

        host.querySelectorAll('[data-acc-tab]').forEach(btn => {
          btn.onclick = () => { activeTab = btn.dataset.accTab; render(); };
        });

        document.getElementById('account-logout-btn').onclick = () => {
          MrTeechnologyState.logout(true);
          MrTeechnologyUI.showToast('با موفقیت از حساب کاربری خارج شدید.', 'info');
          authMode = 'login';
          render();
        };

        const profForm = document.getElementById('acc-profile-form');
        if (profForm) profForm.onsubmit = ev => {
          ev.preventDefault();
          const res = MrTeechnologyState.updateProfile({
            firstName: document.getElementById('prof-fname').value,
            lastName: document.getElementById('prof-lname').value,
            mobile: document.getElementById('prof-mobile').value,
            email: document.getElementById('prof-email').value
          });
          if (res.ok) {
            MrTeechnologyUI.showToast('اطلاعات پروفایل ذخیره شد.', 'success');
            render();
          } else {
            MrTeechnologyUI.showToast(res.error, 'error');
          }
        };

        const addrForm = document.getElementById('acc-add-addr-form');
        if (addrForm) addrForm.onsubmit = ev => {
          ev.preventDefault();
          const postalCode = MrTeechnologyState.toEnDigits(document.getElementById('addr-postal').value.trim());
          if (!/^\d{10}$/.test(postalCode)) return MrTeechnologyUI.showToast('کد پستی باید ۱۰ رقم باشد.', 'error');
          MrTeechnologyState.addAddress({
            title: document.getElementById('addr-title').value,
            province: document.getElementById('addr-prov').value,
            city: document.getElementById('addr-city').value,
            postalCode,
            address: document.getElementById('addr-full').value
          });
          MrTeechnologyUI.showToast('آدرس جدید اضافه شد.', 'success');
          render();
        };

        host.querySelectorAll('[data-del-addr]').forEach(b => {
          b.onclick = () => { MrTeechnologyState.removeAddress(b.dataset.delAddr); render(); };
        });

        const pwdForm = document.getElementById('acc-pwd-form');
        if (pwdForm) pwdForm.onsubmit = ev => {
          ev.preventDefault();
          const oldP = document.getElementById('old-pwd').value;
          const newP = document.getElementById('new-pwd').value;
          if (newP.length < 8) return MrTeechnologyUI.showToast('رمز عبور جدید باید حداقل ۸ کاراکتر باشد.', 'error');
          const res = MrTeechnologyState.changePassword(oldP, newP);
          if (res.ok) {
            MrTeechnologyUI.showToast('رمز عبور تغییر یافت.', 'success');
            pwdForm.reset();
          } else {
            MrTeechnologyUI.showToast(res.error, 'error');
          }
        };

        return;
      }

      const rememberedId = MrTeechnologyState.getRememberedId();

      host.innerHTML = `
        <div class="panel-card" style="max-width:540px;margin:0 auto">
          <h1 style="font-size:1.35rem;text-align:center;margin-bottom:16px">حساب کاربری mr.teechnology</h1>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;background:var(--bg-card);padding:6px;border-radius:12px;margin-bottom:24px">
            <button type="button" id="auth-tab-login" class="btn btn-sm ${authMode === 'login' ? 'btn-primary' : ''}">ورود به حساب</button>
            <button type="button" id="auth-tab-reg" class="btn btn-sm ${authMode === 'register' ? 'btn-primary' : ''}">ثبت‌نام کاربر جدید</button>
          </div>
          <div id="auth-alert" class="alert-box"></div>
          ${authMode === 'login' ? `
            <form id="login-form" novalidate>
              <div class="form-group"><label class="form-label" for="login-id">شماره موبایل یا ایمیل <span class="req">*</span></label><input type="text" id="login-id" class="form-control" required value="${e(rememberedId)}" placeholder="demo@mrteechnology.ir یا 09123456789"></div>
              <div class="form-group"><label class="form-label" for="login-pwd">رمز عبور <span class="req">*</span></label><div style="position:relative;display:flex"><input type="password" id="login-pwd" class="form-control" required style="flex:1"><button type="button" id="toggle-login-pwd" class="btn btn-secondary btn-sm" style="margin-right:6px">نمایش</button></div></div>
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;font-size:0.85rem;flex-wrap:wrap;gap:8px">
                <label style="display:flex;align-items:center;gap:6px;cursor:pointer"><input type="checkbox" id="login-remember" checked style="accent-color:var(--primary-blue)"><span>مرا به خاطر بسپار</span></label>
                <button type="button" id="go-forgot-btn" style="color:var(--electric-blue)">فراموشی رمز عبور؟</button>
              </div>
              <button type="submit" id="login-submit-btn" class="btn btn-primary btn-lg" style="width:100%">ورود به حساب کاربری</button>
              <div style="margin-top:14px;padding:10px 12px;background:var(--bg-card);border-radius:8px;font-size:0.8rem;color:var(--text-secondary)">حساب آزمایشی آماده تست: <strong>demo@mrteechnology.ir</strong> (یا <strong>09123456789</strong>) / رمز: <strong>Tech@1234</strong></div>
            </form>
          ` : authMode === 'register' ? `
            <form id="register-form" novalidate>
              <div class="form-grid-2">
                <div class="form-group"><label class="form-label" for="reg-fname">نام <span class="req">*</span></label><input type="text" id="reg-fname" class="form-control" required></div>
                <div class="form-group"><label class="form-label" for="reg-lname">نام خانوادگی <span class="req">*</span></label><input type="text" id="reg-lname" class="form-control" required></div>
              </div>
              <div class="form-grid-2">
                <div class="form-group"><label class="form-label" for="reg-mobile">شماره موبایل <span class="req">*</span></label><input type="tel" id="reg-mobile" class="form-control" required placeholder="09120000000"></div>
                <div class="form-group"><label class="form-label" for="reg-email">ایمیل <span class="req">*</span></label><input type="email" id="reg-email" class="form-control" required placeholder="name@example.com"></div>
              </div>
              <div class="form-group"><label class="form-label" for="reg-pwd">رمز عبور (حداقل ۸ کاراکتر شامل حروف و عدد) <span class="req">*</span></label><div style="position:relative;display:flex"><input type="password" id="reg-pwd" class="form-control" required style="flex:1"><button type="button" id="toggle-reg-pwd" class="btn btn-secondary btn-sm" style="margin-right:6px">نمایش</button></div></div>
              <div class="form-group"><label class="form-label" for="reg-pwd2">تکرار رمز عبور <span class="req">*</span></label><input type="password" id="reg-pwd2" class="form-control" required></div>
              <button type="submit" id="register-submit-btn" class="btn btn-primary btn-lg" style="width:100%">ایجاد حساب کاربری</button>
            </form>
          ` : `
            <div>
              <h3 style="margin-bottom:12px">بازیابی رمز عبور (کد آزمایشی نمایشی)</h3>
              <form id="forgot-req-form">
                <div class="form-group"><label class="form-label" for="forgot-id">ایمیل یا شماره موبایل ثبت‌شده <span class="req">*</span></label><input type="text" id="forgot-id" class="form-control" required placeholder="demo@mrteechnology.ir"></div>
                <button type="submit" class="btn btn-primary" style="width:100%">ایجاد کد تأیید آزمایشی</button>
              </form>
              <form id="forgot-confirm-form" style="display:none;margin-top:16px;padding-top:16px;border-top:1px solid var(--border-color)">
                <div class="form-group"><label class="form-label" for="forgot-otp">کد تأیید ۶ رقمی <span class="req">*</span></label><input type="text" id="forgot-otp" class="form-control" required></div>
                <div class="form-group"><label class="form-label" for="forgot-new-pwd">رمز عبور جدید <span class="req">*</span></label><input type="password" id="forgot-new-pwd" class="form-control" required></div>
                <button type="submit" class="btn btn-primary" style="width:100%">تغییر رمز عبور</button>
              </form>
            </div>
          `}
          <p style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border-color);font-size:0.76rem;color:var(--text-muted);text-align:center">
            این بخش جهت شبیه‌سازی ورود و حساب کاربری در نسخه Front-End طراحی شده است و فاقد احراز هویت سمت سرور است.
          </p>
        </div>
      `;

      const showAlert = (msg, type = 'error') => {
        const box = document.getElementById('auth-alert');
        if (!box) return;
        box.textContent = msg;
        box.className = `alert-box show ${type}`;
      };

      document.getElementById('auth-tab-login').onclick = () => { authMode = 'login'; render(); };
      document.getElementById('auth-tab-reg').onclick = () => { authMode = 'register'; render(); };

      if (authMode === 'login') {
        document.getElementById('toggle-login-pwd').onclick = function () {
          const inp = document.getElementById('login-pwd');
          inp.type = inp.type === 'password' ? 'text' : 'password';
          this.textContent = inp.type === 'password' ? 'نمایش' : 'مخفی';
        };
        document.getElementById('go-forgot-btn').onclick = () => { authMode = 'forgot'; render(); };
        document.getElementById('login-form').onsubmit = ev => {
          ev.preventDefault();
          const identifier = document.getElementById('login-id').value.trim();
          const password = document.getElementById('login-pwd').value;
          const rememberMe = document.getElementById('login-remember').checked;
          if (!identifier || !password) return showAlert('لطفاً شناسه کاربری و رمز عبور را وارد کنید.');

          const res = MrTeechnologyState.loginUser({ identifier, password, rememberMe });
          if (!res.ok) return showAlert(res.error);

          MrTeechnologyUI.showToast(`خوش آمدید ${res.user.firstName} عزیز!`, 'success');
          if (externalRedirect) {
            window.location.assign(externalRedirect);
            return;
          }
          activeTab = 'dashboard';
          render();
        };
      } else if (authMode === 'register') {
        document.getElementById('toggle-reg-pwd').onclick = function () {
          const inp = document.getElementById('reg-pwd');
          inp.type = inp.type === 'password' ? 'text' : 'password';
          this.textContent = inp.type === 'password' ? 'نمایش' : 'مخفی';
        };
        document.getElementById('register-form').onsubmit = ev => {
          ev.preventDefault();
          const firstName = document.getElementById('reg-fname').value.trim();
          const lastName = document.getElementById('reg-lname').value.trim();
          const mobile = MrTeechnologyState.toEnDigits(document.getElementById('reg-mobile').value.trim());
          const email = document.getElementById('reg-email').value.trim();
          const password = document.getElementById('reg-pwd').value;
          const pwd2 = document.getElementById('reg-pwd2').value;
          if (firstName.length < 2 || lastName.length < 2) return showAlert('نام و نام خانوادگی را به‌درستی وارد کنید.');
          if (!/^09\d{9}$/.test(mobile)) return showAlert('شماره موبایل باید ۱۱ رقم و با 09 شروع شود.');
          if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return showAlert('فرمت ایمیل وارد شده صحیح نیست.');
          if (password.length < 8 || !/[A-Za-z]/.test(password) || !/\d/.test(password)) return showAlert('رمز عبور باید حداقل ۸ کاراکتر و شامل حروف انگلیسی و عدد باشد.');
          if (password !== pwd2) return showAlert('تکرار رمز عبور مطابقت ندارد.');

          const res = MrTeechnologyState.registerUser({ firstName, lastName, mobile, email, password });
          if (!res.ok) return showAlert(res.error);

          MrTeechnologyUI.showToast('ثبت‌نام با موفقیت انجام شد!', 'success');
          if (externalRedirect) {
            window.location.assign(externalRedirect);
            return;
          }
          activeTab = 'dashboard';
          render();
        };
      } else {
        document.getElementById('forgot-req-form').onsubmit = ev => {
          ev.preventDefault();
          const res = MrTeechnologyState.requestPasswordReset(document.getElementById('forgot-id').value);
          if (!res.ok) return showAlert(res.error);
          resetUserId = res.userId;
          showAlert(`کد بازیابی ایجاد شد (کد آزمایشی شما: ${res.demoOtp} — اعتبار ۱۵ دقیقه)`, 'info');
          document.getElementById('forgot-confirm-form').style.display = 'block';
        };
        document.getElementById('forgot-confirm-form').onsubmit = ev => {
          ev.preventDefault();
          const otp = document.getElementById('forgot-otp').value;
          const np = document.getElementById('forgot-new-pwd').value;
          if (np.length < 8) return showAlert('رمز عبور جدید باید حداقل ۸ کاراکتر باشد.');
          const res = MrTeechnologyState.confirmPasswordReset(resetUserId, otp, np);
          if (!res.ok) return showAlert(res.error);
          MrTeechnologyUI.showToast('رمز عبور با موفقیت تغییر یافت.', 'success');
          authMode = 'login';
          render();
        };
      }
    }

    render();
    MrTeechnologyState.subscribe(() => {
      if (activeTab === 'wishlist' || activeTab === 'dashboard') {
        render();
      }
    });
    window.__mrtechRefreshActivePage = render;
  }

  function initAuthPage() {
    const host = document.getElementById('auth-page-host');
    if (host) renderUnifiedAuthAndDashboard(host);
  }

  function initAccountPage() {
    const host = document.getElementById('account-page-host');
    if (host) renderUnifiedAuthAndDashboard(host);
  }

  function initWishlistPage() {
    const host = document.getElementById('wishlist-page-host');
    if (!host) return;
    function renderWish() {
      const ids = MrTeechnologyState.getWishlistIds();
      const items = MrTeechnologyState.getProducts().filter(p => ids.includes(p.id));
      host.innerHTML = items.length ? `<div class="products-grid">${items.map(MrTeechnologyUI.renderProductCard).join('')}</div>` : `<div class="panel-card" style="text-align:center;padding:48px"><h2>لیست علاقه‌مندی‌های شما خالی است</h2><p style="color:var(--text-secondary);margin:12px 0 20px">با کلیک روی آیکون قلب در کارت محصولات، آن‌ها را ذخیره کنید.</p><a href="shop.html" class="btn btn-primary">مشاهده محصولات</a></div>`;
    }
    renderWish();
    MrTeechnologyState.subscribe(renderWish);
    window.__mrtechRefreshActivePage = renderWish;
  }

  function initTrackingPage() {
    const host = document.getElementById('tracking-page-host');
    if (!host) return;
    const params = new URLSearchParams(window.location.search);
    const initialCode = params.get('code') || 'TZ-2026-1001';
    const e = MrTeechnologyState.escapeHTML;
    const f = MrTeechnologyState.formatPrice;
    const tf = MrTeechnologyState.toFaDigits;

    function lookup(code, contact = '') {
      const ord = MrTeechnologyState.findOrderByCode(code, contact);
      const resBox = document.getElementById('tracking-result-box');
      if (!ord) { resBox.innerHTML = `<div class="alert-box error show" style="margin-top:16px">سفارشی با کد پیگیری وارد شده یافت نشد. کد نمونه قابل تست: <strong>TZ-2026-1001</strong></div>`; return; }
      const steps = ['ثبت سفارش', 'تأیید پرداخت و پردازش انبار', 'تحویل به واحد ارسال', 'تحویل به مشتری'];
      resBox.innerHTML = `
        <div class="panel-card" style="margin-top:20px">
          <div style="display:flex;justify-content:space-between;flex-wrap:wrap;gap:12px;margin-bottom:20px">
            <div><h3>کد سفارش: <span style="color:var(--electric-blue)">${e(ord.orderCode)}</span></h3><span style="font-size:0.84rem;color:var(--text-secondary)">تاریخ ثبت: ${e(ord.createdAt)}</span></div>
            <span class="savings-pill">${e(ord.status)}</span>
          </div>
          <div class="tracking-steps-grid">
            ${steps.map((st, idx) => `<div style="padding:12px;border-radius:10px;background:${idx < ord.statusStep ? 'rgba(22,199,132,0.15)' : 'var(--bg-card)'};border:1px solid ${idx < ord.statusStep ? 'var(--success)' : 'var(--border-color)'};text-align:center;font-size:0.84rem"><div style="font-weight:800;margin-bottom:4px">${idx < ord.statusStep ? '✓' : tf(idx + 1)}</div><div>${st}</div></div>`).join('')}
          </div>
          <div style="font-size:0.9rem;color:var(--text-secondary);margin-bottom:12px">گیرنده: <strong style="color:var(--text-primary)">${e(ord.customerName)}</strong> — آدرس: ${e(ord.province)}، ${e(ord.city)}، ${e(ord.address)}</div>
          ${ord.items && ord.items.length ? `<div style="padding:10px 0;border-top:1px solid rgba(37,51,74,0.5);font-size:0.86rem;color:var(--text-secondary)">${ord.items.map(i => `<div>• ${e(i.name_fa)} (<span class="num-fa">${tf(i.qty)}</span> عدد) — <span class="num-fa">${f(i.unitPrice * i.qty)}</span> تومان</div>`).join('')}</div>` : ''}
          <div style="border-top:1px solid var(--border-color);padding-top:12px;display:flex;justify-content:space-between;flex-wrap:wrap;gap:8px"><span>مبلغ نهایی فاکتور:</span><strong class="num-fa" style="color:var(--electric-blue)">${f(ord.total)} تومان</strong></div>
        </div>
      `;
    }

    host.innerHTML = `
      <div class="panel-card" style="max-width:760px;margin:0 auto">
        <h1 style="margin-bottom:8px">پیگیری وضعیت سفارش</h1>
        <p style="color:var(--text-secondary);margin-bottom:18px">کد پیگیری سفارش خود (مانند TZ-2026-1001) را وارد نمایید.</p>
        <form id="tracking-form" style="display:flex;gap:10px;flex-wrap:wrap">
          <input type="text" id="track-code-inp" class="form-control" style="flex:1;min-width:200px" value="${e(initialCode)}" placeholder="کد سفارش (مثلاً TZ-2026-1001)" aria-label="کد سفارش" required>
          <input type="text" id="track-contact-inp" class="form-control" style="flex:1;min-width:180px" placeholder="شماره موبایل یا ایمیل (اختیاری)" aria-label="شماره موبایل یا ایمیل">
          <button type="submit" class="btn btn-primary">جستجو و پیگیری</button>
        </form>
        <div id="tracking-result-box"></div>
      </div>
    `;
    document.getElementById('tracking-form').onsubmit = ev => { ev.preventDefault(); lookup(document.getElementById('track-code-inp').value, document.getElementById('track-contact-inp').value); };
    if (initialCode) lookup(initialCode);
  }

  function initContactPage() {
    const form = document.getElementById('contact-support-form');
    if (!form) return;
    form.onsubmit = ev => {
      ev.preventDefault();
      const name = document.getElementById('cnt-name').value.trim();
      const email = document.getElementById('cnt-email').value.trim();
      const phone = MrTeechnologyState.toEnDigits(document.getElementById('cnt-phone').value.trim());
      const subject = document.getElementById('cnt-subject').value.trim();
      const message = document.getElementById('cnt-message').value.trim();
      if (name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || message.length < 10) {
        return MrTeechnologyUI.showToast('لطفاً تمامی فیلدهای ستاره‌دار را به‌درستی تکمیل کنید.', 'error');
      }
      if (phone && !/^0\d{9,10}$/.test(phone)) {
        return MrTeechnologyUI.showToast('شماره تماس وارد شده معتبر نیست.', 'error');
      }
      const res = MrTeechnologyState.submitContactMessage({ name, email, phone, subject, message });
      const alertBox = document.getElementById('contact-alert-box');
      alertBox.className = 'alert-box success show';
      alertBox.innerHTML = `پیام شما با موفقیت ثبت شد. کد پیگیری پشتیبانی شما: <strong>${MrTeechnologyState.escapeHTML(res.ticketCode)}</strong>`;
      form.reset();
    };
  }

  function initFaqPage() {
    const host = document.getElementById('faq-accordion-host');
    if (!host) return;
    const faqs = [
      { q: 'آیا تمامی محصولات موجود در mr.teechnology دارای گارانتی اصلی هستند؟', a: 'بله، کلیه لپ‌تاپ‌ها، قطعات کامپیوتر و لوازم جانبی با گارانتی معتبر شرکتی و هولوگرام اصالت کالا عرضه می‌شوند.' },
      { q: 'زمان ارسال سفارش‌ها چقدر است؟', a: 'سفارش‌های شهر تهران در صورت انتخاب پیک اکسپرس همان روز و سفارش‌های سایر شهرها از طریق پست پیشتاز یا تیپاکس طی ۱ تا ۳ روز کاری تحویل می‌شوند.' },
      { q: 'شرایط بازگشت کالا و مهلت تست چگونه است؟', a: 'تمامی کالاها دارای ۷ روز ضمانت بازگشت در صورت وجود ایراد فنی یا مغایرت مشخصات هستند.' },
      { q: 'آیا امکان خرید اقساطی یا سازمانی وجود دارد؟', a: 'بله، برای سازمان‌ها و خریدهای تعداد بالا پیش‌فاکتور رسمی صادر می‌شود.' },
      { q: 'چگونه می‌توانم سفارش خود را پیگیری کنم؟', a: 'از منوی بالای سایت وارد بخش «پیگیری سفارش» شوید و کد سفارش (مانند TZ-2026-1001) را وارد نمایید.' }
    ];
    host.innerHTML = faqs.map((item, idx) => `
      <div class="panel-card" style="margin-bottom:12px;padding:0;overflow:hidden">
        <button type="button" data-faq-btn="${idx}" aria-expanded="${idx === 0 ? 'true' : 'false'}" style="width:100%;padding:18px 20px;text-align:right;font-weight:700;display:flex;justify-content:space-between;align-items:center;gap:12px"><span>${item.q}</span><span data-faq-icon="${idx}" style="color:var(--electric-blue);font-size:1.2rem">${idx === 0 ? '−' : '+'}</span></button>
        <div id="faq-ans-${idx}" style="display:${idx === 0 ? 'block' : 'none'};padding:0 20px 18px;color:var(--text-secondary);font-size:0.92rem;border-top:1px solid rgba(37,51,74,0.5)"><div style="padding-top:12px">${item.a}</div></div>
      </div>
    `).join('');
    host.querySelectorAll('[data-faq-btn]').forEach(btn => {
      btn.onclick = () => {
        const idx = btn.dataset.faqBtn;
        const ans = document.getElementById('faq-ans-' + idx);
        const ico = host.querySelector(`[data-faq-icon="${idx}"]`);
        const willOpen = ans.style.display === 'none';
        ans.style.display = willOpen ? 'block' : 'none';
        btn.setAttribute('aria-expanded', willOpen ? 'true' : 'false');
        if (ico) ico.textContent = willOpen ? '−' : '+';
      };
    });
  }

  function initBlogPage() {
    const host = document.getElementById('blog-page-host');
    if (!host) return;
    const esc = MrTeechnologyState.escapeHTML;
    const params = new URLSearchParams(window.location.search);
    const activeId = Number(params.get('article')) || 0;
    const selected = BLOG_ARTICLES.find(a => a.id === activeId);
    host.innerHTML = `
      ${selected ? `
        <article class="panel-card" style="margin-bottom:32px">
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:10px"><span class="hero-eyebrow">${esc(selected.category)}</span><a href="blog.html" class="btn btn-secondary btn-sm">← بازگشت به فهرست مقالات</a></div>
          <h2 style="font-size:1.55rem;margin-bottom:10px">${esc(selected.title)}</h2>
          <div style="font-size:0.84rem;color:var(--text-muted);margin-bottom:20px">${esc(selected.date)} • ${esc(selected.readTime)}</div>
          <img src="${selected.image}" alt="${esc(selected.title)}" style="max-height:280px;margin:0 auto 20px;object-fit:contain" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'">
          <p style="font-size:1.02rem;line-height:1.9;color:var(--text-primary)">${esc(selected.content)}</p>
        </article>
      ` : ''}
      <div class="products-grid cols-3">
        ${BLOG_ARTICLES.map(a => `
          <article class="product-card">
            <a href="blog.html?article=${a.id}" class="product-card-img" style="height:170px"><img src="${a.image}" alt="${esc(a.title)}" loading="lazy" onerror="this.src='${MrTeechnologyUI.FALLBACK_SVG}'"></a>
            <div class="product-card-meta"><span class="product-brand-tag">${esc(a.category)}</span><span class="num-fa">${esc(a.date)}</span></div>
            <a href="blog.html?article=${a.id}" class="product-card-title">${esc(a.title)}</a>
            <p style="font-size:0.85rem;color:var(--text-secondary);margin-bottom:14px">${esc(a.summary)}</p>
            <a href="blog.html?article=${a.id}" class="btn btn-outline-neon btn-sm" style="margin-top:auto">مطالعه کامل مقاله ←</a>
          </article>
        `).join('')}
      </div>
    `;
  }

  document.addEventListener('DOMContentLoaded', () => {
    MrTeechnologyUI.renderHeader();
    MrTeechnologyUI.renderFooter();
    const pageType = document.body.dataset.page || '';
    if (pageType === 'home') initHomePage();
    else if (pageType === 'shop') initCatalogPage('shop');
    else if (pageType === 'category') initCatalogPage('category');
    else if (pageType === 'search') initCatalogPage('search');
    else if (pageType === 'product') initProductPage();
    else if (pageType === 'cart') initCartPage();
    else if (pageType === 'checkout') initCheckoutPage();
    else if (pageType === 'auth') initAuthPage();
    else if (pageType === 'account') initAccountPage();
    else if (pageType === 'wishlist') initWishlistPage();
    else if (pageType === 'tracking') initTrackingPage();
    else if (pageType === 'contact') initContactPage();
    else if (pageType === 'faq') initFaqPage();
    else if (pageType === 'blog') initBlogPage();
  });
})();
