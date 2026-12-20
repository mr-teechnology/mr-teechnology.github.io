// ==================== XSS-SAFE HTML ESCAPE & DIGIT HELPERS ====================
function escapeHtml(str) {
  return String(str ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function toEnDigitsSafe(str) {
  if (typeof toEnDigits === "function") return toEnDigits(str);
  return String(str ?? "")
    .replace(/[۰-۹]/g, d => String("۰۱۲۳۴۵۶۷۸۹".indexOf(d)))
    .replace(/[٠-٩]/g, d => String("٠١٢٣٤٥٦٧٨٩".indexOf(d)));
}

function simpleHashPass(pass) {
  const s = String(pass ?? "");
  let h1 = 0xdeadbeef, h2 = 0x41c6ce57;
  for (let i = 0; i < s.length; i++) {
    const ch = s.charCodeAt(i);
    h1 = Math.imul(h1 ^ ch, 2654435761);
    h2 = Math.imul(h2 ^ ch, 1597334677);
  }
  h1 = Math.imul(h1 ^ (h1 >>> 16), 2246822507) ^ Math.imul(h2 ^ (h2 >>> 13), 3266489909);
  h2 = Math.imul(h2 ^ (h2 >>> 16), 2246822507) ^ Math.imul(h1 ^ (h1 >>> 13), 3266489909);
  return (4294967296 * (2097151 & h2) + (h1 >>> 0)).toString(16);
}

// ==================== UNIFIED MULTI-LAYER REVISION-BASED PERSISTENCE (v3) ====================
const Persistence = {
  _prefix: "MRTECH_PERFUME_V3:",
  _isFile: window.location.protocol === "file:",
  _curPath: window.location.pathname || "",
  _mem: {},
  _lsUsable: null,

  _canUseLS() {
    if (this._lsUsable !== null) return this._lsUsable;
    try {
      const k = "__mrtech_test__";
      localStorage.setItem(k, "1");
      localStorage.removeItem(k);
      this._lsUsable = true;
    } catch (e) {
      this._lsUsable = false;
    }
    return this._lsUsable;
  },

  _readWinBag() {
    try {
      if (typeof window.name === "string" && window.name.startsWith(this._prefix)) {
        const parsed = JSON.parse(window.name.slice(this._prefix.length));
        if (parsed && typeof parsed === "object" && parsed.entries) return parsed;
      }
    } catch (e) {}
    return { lastPath: "", entries: { ...this._mem } };
  },

  _writeWinBag(bag) {
    this._mem = { ...(bag.entries || {}) };
    try {
      window.name = this._prefix + JSON.stringify(bag);
    } catch (e) {}
  },

  _isEnvelope(obj) {
    return Boolean(obj && typeof obj === "object" && obj.__v === 3 && Number.isFinite(Number(obj.rev)));
  },

  _parseLayer(raw) {
    if (raw === null || raw === undefined || raw === "") return null;
    try {
      const parsed = JSON.parse(raw);
      return this._isEnvelope(parsed) ? parsed : { __v: 3, rev: 0, ts: 0, value: parsed };
    } catch (e) {
      return null;
    }
  },

  _clearAuthCookies() {
    try {
      ["mrtech_user", "mrtech_session", "mrtech_token", "mrtech_auth"].forEach(name => {
        document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
      });
    } catch (e) {}
  },

  _stripLegacyCartUrlParam() {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.has("cart")) {
        url.searchParams.delete("cart");
        window.history.replaceState({}, document.title, url.toString());
      }
    } catch (e) {}
  },

  initPageSync() {
    this._stripLegacyCartUrlParam();
    const lsOk = this._canUseLS();
    const bag = this._readWinBag();
    let lsKeyCount = 0;
    if (lsOk) {
      try {
        for (let i = 0; i < localStorage.length; i++) {
          const k = localStorage.key(i);
          if (k && k.startsWith("mrtech_")) lsKeyCount++;
        }
      } catch (e) {}
    }

    const clearedOnHttp = !this._isFile && lsOk && lsKeyCount === 0;
    const clearedSameFile = this._isFile && lsOk && lsKeyCount === 0 && bag.lastPath === this._curPath;

    if (clearedOnHttp || clearedSameFile) {
      try {
        for (let i = sessionStorage.length - 1; i >= 0; i--) {
          const k = sessionStorage.key(i);
          if (k && k.startsWith("mrtech_")) sessionStorage.removeItem(k);
        }
      } catch (e) {}
      this._writeWinBag({ lastPath: this._curPath, entries: {} });
      return;
    }

    bag.lastPath = this._curPath;
    this._writeWinBag(bag);
  },

  _readEnvelope(key) {
    const candidates = [];

    if (this._canUseLS()) {
      try {
        const envLs = this._parseLayer(localStorage.getItem(key));
        if (envLs) candidates.push({ src: "ls", env: envLs });
      } catch (e) {}
    }

    if (this._isFile || !this._canUseLS()) {
      try {
        const envSs = this._parseLayer(sessionStorage.getItem(key));
        if (envSs) candidates.push({ src: "ss", env: envSs });
      } catch (e) {}

      const bag = this._readWinBag();
      const winEnv = bag.entries && bag.entries[key];
      if (this._isEnvelope(winEnv)) {
        candidates.push({ src: "win", env: winEnv });
      }
    }

    if (!candidates.length) return null;

    candidates.sort((a, b) => {
      const revDiff = Number(b.env.rev) - Number(a.env.rev);
      if (revDiff !== 0) return revDiff;
      return Number(b.env.ts) - Number(a.env.ts);
    });

    const winner = candidates[0].env;
    const needsSync = candidates.some(c => c.env.rev !== winner.rev || c.env.ts !== winner.ts) ||
      ((this._isFile || !this._canUseLS()) && candidates.length < 3);
    if (needsSync) {
      this._writeEnvelope(key, winner);
    }

    return winner;
  },

  _writeEnvelope(key, env) {
    const serialized = JSON.stringify(env);
    if (this._canUseLS()) {
      try { localStorage.setItem(key, serialized); } catch (e) {}
    }
    try { sessionStorage.setItem(key, serialized); } catch (e) {}
    const bag = this._readWinBag();
    bag.lastPath = this._curPath;
    bag.entries = bag.entries || {};
    bag.entries[key] = env;
    this._writeWinBag(bag);
  },

  has(key) {
    const env = this._readEnvelope(key);
    return Boolean(env && env.value !== null && env.value !== undefined);
  },

  get(key, fallback) {
    const env = this._readEnvelope(key);
    if (!env || env.value === null || env.value === undefined) return fallback;
    return env.value;
  },

  set(key, val, silent = false, isSeed = false) {
    const existing = this._readEnvelope(key);
    if (isSeed && existing && existing.rev > 0) return;
    const nextRev = isSeed ? 0 : ((existing ? Number(existing.rev) : 0) + 1);
    const nextTs = isSeed ? 0 : Math.max(Date.now(), (existing ? Number(existing.ts) : 0) + 1);
    const env = { __v: 3, rev: nextRev, ts: nextTs, value: val };
    this._writeEnvelope(key, env);
    if (!silent) {
      window.dispatchEvent(new CustomEvent("mrtech:statechange", { detail: { key, val } }));
    }
  },

  remove(key, silent = false) {
    this.set(key, null, silent, false);
  }
};

// ==================== SINGLE-SOURCE-OF-TRUTH VERSIONED CART STORAGE ====================
const CartStorage = {
  STATE_KEY: "mrtech_cart_state",

  _sanitizeItems(items) {
    if (!Array.isArray(items)) return [];
    const productsList = typeof PRODUCTS_DATA !== "undefined" ? PRODUCTS_DATA : [];
    const prodMap = new Map(productsList.map(p => [Number(p.id), p]));
    const merged = [];

    items.forEach(item => {
      if (!item || typeof item !== "object") return;
      const id = Number(item.id);
      if (!Number.isFinite(id)) return;
      const prod = prodMap.get(id);
      if (prodMap.size > 0 && !prod) return;
      const qty = Math.max(0, Math.floor(Number(item.qty) || 0));
      if (qty <= 0) return;

      const requestedSize = String(item.volumeSize || (prod && prod.volumes && prod.volumes[0] ? prod.volumes[0].size : "۱۰۰ میل")).trim();
      let resolvedVol = null;
      if (prod && Array.isArray(prod.volumes)) {
        resolvedVol = prod.volumes.find(v => v.size === requestedSize) || prod.volumes[0];
      }
      const volumeSize = resolvedVol ? resolvedVol.size : requestedSize;
      const computedPrice = prod && resolvedVol
        ? Math.round(prod.price * resolvedVol.multiplier)
        : Math.max(0, Math.round(Number(item.price) || 0));

      const existing = merged.find(m => m.id === id && m.volumeSize === volumeSize);
      if (existing) {
        existing.qty = Math.min(50, existing.qty + qty);
      } else {
        merged.push({ id, volumeSize, price: computedPrice, qty: Math.min(50, qty) });
      }
    });
    return merged;
  },

  _defaultState() {
    return {
      version: 3,
      activeOwner: "guest",
      carts: { guest: [] }
    };
  },

  readState() {
    const saved = Persistence.get(this.STATE_KEY, null);
    if (!saved || typeof saved !== "object" || !saved.carts) {
      return this._defaultState();
    }
    const normalizedCarts = { guest: this._sanitizeItems(saved.carts.guest || []) };
    Object.keys(saved.carts).forEach(ownerKey => {
      if (ownerKey !== "guest") {
        normalizedCarts[ownerKey] = this._sanitizeItems(saved.carts[ownerKey]);
      }
    });
    return {
      version: 3,
      activeOwner: String(saved.activeOwner || "guest"),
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

    Persistence.set(this.STATE_KEY, draft, silent);
    return draft;
  }
};

// ==================== SEED DEMO ACCOUNT FOR FRONT-END TESTING ====================
function ensureDemoAccountSeed() {
  if (!Persistence.has("mrtech_accounts")) {
    Persistence.set("mrtech_accounts", [
      {
        name: "آریا علی‌زاده",
        phone: "09123456789",
        email: "demo@mrteechnology.ir",
        province: "تهران",
        city: "تهران",
        postalCode: "1417613151",
        address: "تهران، خیابان ولیعصر، بالاتر از میدان ونک، ساختمان mr.teechnology، واحد ۴",
        passHash: simpleHashPass("Demo@1234"),
        rememberMe: true,
        joinedAt: "۱۴۰۵/۰۸/۱۰"
      }
    ], true, true);
  }
}

// ==================== UNIFIED USER, CART, COUPON & WISHLIST STORE ====================
const Store = {
  _userIdFromObj(userObj) {
    if (!userObj || typeof userObj !== "object") return "";
    return String(userObj.phone || userObj.email || "").trim().toLowerCase();
  },

  _userScopeKey(baseKey, userObj = null) {
    const u = userObj || this.getUser();
    const id = this._userIdFromObj(u);
    return id ? `${baseKey}_user_${id}` : `${baseKey}_guest`;
  },

  getUser() {
    const user = Persistence.get("mrtech_user", null);
    if (!user || typeof user !== "object" || (!user.phone && !user.email && !user.name)) {
      return null;
    }
    return user;
  },

  setUser(user) {
    if (!user) {
      this.logout();
      return;
    }

    const userId = this._userIdFromObj(user) || "guest";
    const sessionUser = {
      ...user,
      isAuthenticated: true
    };
    delete sessionUser.passHash;

    CartStorage.writeState((draft) => {
      const guestItems = draft.carts.guest || [];
      const existingUserItems = draft.carts[userId] || [];

      if (draft.activeOwner === "guest" && userId !== "guest" && guestItems.length > 0) {
        const merged = [...existingUserItems];
        guestItems.forEach(gItem => {
          const found = merged.find(uItem => uItem.id === gItem.id && uItem.volumeSize === gItem.volumeSize);
          if (found) {
            found.qty = Math.min(50, found.qty + gItem.qty);
          } else {
            merged.push({ ...gItem });
          }
        });
        draft.carts[userId] = merged;
        draft.carts.guest = [];
      } else if (!draft.carts[userId]) {
        draft.carts[userId] = [];
      }

      draft.activeOwner = userId;
    }, true);

    const guestWish = Persistence.get("mrtech_wishlist_guest", []);
    const userWishKey = this._userScopeKey("mrtech_wishlist", sessionUser);
    const existingUserWish = Persistence.get(userWishKey, []);
    const mergedWish = [...new Set([
      ...(Array.isArray(existingUserWish) ? existingUserWish : []),
      ...(Array.isArray(guestWish) ? guestWish : [])
    ].map(Number))];

    if (Array.isArray(guestWish) && guestWish.length > 0) {
      Persistence.set("mrtech_wishlist_guest", [], true);
    }

    Persistence.set(userWishKey, mergedWish, true);
    Persistence.set("mrtech_wishlist", mergedWish, true);
    Persistence.set("mrtech_user", sessionUser, false);

    updateUserHeaderState();
    updateHeaderCounters();
    renderCartDrawer();
  },

  logout() {
    const prevUser = this.getUser();
    const prevUserId = this._userIdFromObj(prevUser);

    Persistence.remove("mrtech_user", true);
    Persistence.remove("mrtech_coupon", true);
    Persistence._clearAuthCookies();

    CartStorage.writeState((draft) => {
      const currentOwner = prevUserId || draft.activeOwner || "guest";
      const currentItems = draft.carts[currentOwner] || [];
      if (currentOwner !== "guest") {
        draft.carts.guest = [...currentItems];
      }
      draft.activeOwner = "guest";
    }, true);

    const guestWish = Persistence.get("mrtech_wishlist_guest", []);
    Persistence.set("mrtech_wishlist", Array.isArray(guestWish) ? guestWish : [], false);

    updateUserHeaderState();
    updateHeaderCounters();
    renderCartDrawer();
  },

  getCart() {
    const user = this.getUser();
    const owner = this._userIdFromObj(user) || "guest";
    const state = CartStorage.readState();
    return [...(state.carts[owner] || [])];
  },

  saveCart(cart) {
    const user = this.getUser();
    const owner = this._userIdFromObj(user) || "guest";
    const cleanCart = Array.isArray(cart) ? [...cart] : [];
    if (!cleanCart.length) {
      Persistence.remove("mrtech_coupon", true);
    }
    CartStorage.writeState((draft) => {
      draft.activeOwner = owner;
      draft.carts[owner] = cleanCart;
    });
    updateHeaderCounters();
    renderCartDrawer();
    if (typeof renderCartPage === "function") {
      renderCartPage();
    }
  },

  clearCart() {
    this.saveCart([]);
    showToast("سبد خرید شما خالی شد.");
  },

  getCoupon() {
    return Persistence.get("mrtech_coupon", null);
  },

  setCoupon(couponObj) {
    if (!couponObj) Persistence.remove("mrtech_coupon", false);
    else Persistence.set("mrtech_coupon", couponObj, false);
  },

  addToCart(productId, volumeIdx = 0, qty = 1, openDrawer = true) {
    const product = PRODUCTS_DATA.find(p => p.id === Number(productId));
    if (!product) return;
    const vol = product.volumes[volumeIdx] || product.volumes[0];
    const unitPrice = Math.round(product.price * vol.multiplier);
    const addQty = Math.max(1, Math.floor(Number(qty) || 1));

    const cart = this.getCart();
    const existing = cart.find(item => item.id === product.id && item.volumeSize === vol.size);
    if (existing) {
      existing.qty = Math.min(50, existing.qty + addQty);
    } else {
      cart.push({
        id: product.id,
        volumeSize: vol.size,
        price: unitPrice,
        qty: addQty
      });
    }
    this.saveCart(cart);
    showToast(`«${product.nameFa}» (${vol.size}) به سبد خرید اضافه شد.`);
    if (openDrawer) openCartDrawer();
  },

  updateCartQty(index, delta) {
    const cart = this.getCart();
    if (!cart[index]) return;
    cart[index].qty = Math.min(50, cart[index].qty + (Number(delta) || 0));
    if (cart[index].qty <= 0) {
      cart.splice(index, 1);
    }
    this.saveCart(cart);
  },

  removeCartItem(index) {
    const cart = this.getCart();
    if (!cart[index]) return;
    const removed = cart[index];
    const prod = PRODUCTS_DATA.find(p => p.id === removed.id);
    cart.splice(index, 1);
    this.saveCart(cart);
    if (prod) {
      showToast(`«${prod.nameFa}» از سبد خرید حذف شد.`);
    }
  },

  getWishlist() {
    const user = this.getUser();
    if (user) {
      const scopedKey = this._userScopeKey("mrtech_wishlist", user);
      const scoped = Persistence.get(scopedKey, null);
      if (Array.isArray(scoped)) return scoped.map(Number);
    }
    const guest = Persistence.get("mrtech_wishlist_guest", []);
    return Array.isArray(guest) ? guest.map(Number) : [];
  },

  toggleWishlist(productId) {
    const id = Number(productId);
    let list = this.getWishlist();
    const product = PRODUCTS_DATA.find(p => p.id === id);
    if (list.includes(id)) {
      list = list.filter(x => x !== id);
      showToast(`«${product ? product.nameFa : "محصول"}» از علاقه‌مندی‌ها حذف شد.`);
    } else {
      list.push(id);
      showToast(`«${product ? product.nameFa : "محصول"}» به علاقه‌مندی‌ها اضافه شد.`);
    }
    const user = this.getUser();
    const scopedKey = this._userScopeKey("mrtech_wishlist", user);
    Persistence.set(scopedKey, list, true);
    Persistence.set("mrtech_wishlist", list, false);
    updateHeaderCounters();
    syncWishlistButtons();
    if (window.location.pathname.endsWith("auth.html") && typeof renderAuthPage === "function") {
      renderAuthPage();
    }
  },

  getOrders() {
    const user = this.getUser();
    if (!user) return [];
    const allOrders = Persistence.get("mrtech_orders", []);
    const userId = this._userIdFromObj(user);
    if (!userId) return [];
    return allOrders.filter(o => String(o.userId || "").trim().toLowerCase() === userId);
  },

  addOrder(order) {
    const user = this.getUser();
    const userId = this._userIdFromObj(user) || "guest";
    const orders = Persistence.get("mrtech_orders", []);
    const nextOrders = [{ ...order, userId }, ...orders];
    Persistence.set("mrtech_orders", nextOrders, false);
  }
};

// ==================== PRODUCT IMAGE LIGHTBOX & ZOOM VIEWER ====================
const LightboxState = {
  scale: 1,
  minScale: 1,
  maxScale: 3.2,
  translateX: 0,
  translateY: 0,
  isDragging: false,
  startX: 0,
  startY: 0
};

function openImageLightbox(src, titleFa = "", titleEn = "") {
  const modal = document.getElementById("mrtech-lightbox-modal");
  const img = document.getElementById("lightbox-main-img");
  const titleFaEl = document.getElementById("lightbox-title-fa");
  const titleEnEl = document.getElementById("lightbox-title-en");
  if (!modal || !img || !src) return;

  LightboxState.scale = 1;
  LightboxState.translateX = 0;
  LightboxState.translateY = 0;
  LightboxState.isDragging = false;

  img.src = src;
  img.alt = titleFa || "تصویر بزرگ محصول";
  if (titleFaEl) titleFaEl.textContent = titleFa || "نمای بزرگ محصول";
  if (titleEnEl) titleEnEl.textContent = titleEn || "";

  applyLightboxTransform();
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeImageLightbox() {
  const modal = document.getElementById("mrtech-lightbox-modal");
  if (!modal) return;
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function applyLightboxTransform() {
  const img = document.getElementById("lightbox-main-img");
  const zoomLabel = document.getElementById("lightbox-zoom-level");
  if (!img) return;
  if (LightboxState.scale <= 1) {
    LightboxState.translateX = 0;
    LightboxState.translateY = 0;
    img.style.cursor = "zoom-in";
  } else {
    img.style.cursor = LightboxState.isDragging ? "grabbing" : "grab";
  }
  img.style.transform = `translate3d(${LightboxState.translateX}px, ${LightboxState.translateY}px, 0) scale(${LightboxState.scale.toFixed(2)})`;
  if (zoomLabel) {
    zoomLabel.textContent = `${Math.round(LightboxState.scale * 100)}٪`;
  }
}

function zoomLightbox(delta) {
  LightboxState.scale = Math.max(
    LightboxState.minScale,
    Math.min(LightboxState.maxScale, +(LightboxState.scale + delta).toFixed(2))
  );
  applyLightboxTransform();
}

function resetLightboxZoom() {
  LightboxState.scale = 1;
  LightboxState.translateX = 0;
  LightboxState.translateY = 0;
  applyLightboxTransform();
}

function setupLightboxEvents() {
  const modal = document.getElementById("mrtech-lightbox-modal");
  const stage = document.getElementById("lightbox-stage");
  const img = document.getElementById("lightbox-main-img");
  if (!modal || !stage || !img) return;

  modal.addEventListener("click", (e) => {
    if (e.target === modal || e.target === stage) {
      closeImageLightbox();
    }
  });

  stage.addEventListener("wheel", (e) => {
    if (!modal.classList.contains("open")) return;
    e.preventDefault();
    zoomLightbox(e.deltaY < 0 ? 0.35 : -0.35);
  }, { passive: false });

  let movedDuringDrag = false;
  img.addEventListener("mousedown", (e) => {
    if (LightboxState.scale <= 1) return;
    e.preventDefault();
    movedDuringDrag = false;
    LightboxState.isDragging = true;
    LightboxState.startX = e.clientX - LightboxState.translateX;
    LightboxState.startY = e.clientY - LightboxState.translateY;
    applyLightboxTransform();
  });

  window.addEventListener("mousemove", (e) => {
    if (!LightboxState.isDragging) return;
    movedDuringDrag = true;
    LightboxState.translateX = e.clientX - LightboxState.startX;
    LightboxState.translateY = e.clientY - LightboxState.startY;
    applyLightboxTransform();
  });

  window.addEventListener("mouseup", () => {
    if (LightboxState.isDragging) {
      LightboxState.isDragging = false;
      applyLightboxTransform();
    }
  });

  img.addEventListener("click", (e) => {
    e.stopPropagation();
    if (movedDuringDrag) {
      movedDuringDrag = false;
      return;
    }
    if (LightboxState.scale === 1) zoomLightbox(1.0);
    else resetLightboxZoom();
  });

  img.addEventListener("touchstart", (e) => {
    if (LightboxState.scale <= 1 || e.touches.length !== 1) return;
    LightboxState.isDragging = true;
    LightboxState.startX = e.touches[0].clientX - LightboxState.translateX;
    LightboxState.startY = e.touches[0].clientY - LightboxState.translateY;
  }, { passive: true });

  img.addEventListener("touchmove", (e) => {
    if (!LightboxState.isDragging || e.touches.length !== 1) return;
    LightboxState.translateX = e.touches[0].clientX - LightboxState.startX;
    LightboxState.translateY = e.touches[0].clientY - LightboxState.startY;
    applyLightboxTransform();
  }, { passive: true });

  img.addEventListener("touchend", () => {
    LightboxState.isDragging = false;
  });
}

// ==================== SHARED LAYOUT (HEADER, MEGA MENU, CART DRAWER, QUIZ, LIGHTBOX, FOOTER) ====================
function injectSharedChrome() {
  Persistence.initPageSync();
  ensureDemoAccountSeed();

  const headerMount = document.getElementById("shared-header");
  if (headerMount) {
    const brands = [...new Set(PRODUCTS_DATA.map(p => p.brand))];
    const totalCount = PRODUCTS_DATA.length.toLocaleString("fa-IR");
    headerMount.innerHTML = `
      <div class="topbar">
        <div class="container topbar-inner">
          <div class="topbar-features">
            <span class="topbar-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>
              ضمانت اصالت ۱۰۰٪ اورجینال و بچ‌کد معتبر
            </span>
            <span class="topbar-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>
              ارسال رایگان برای سفارش‌های بالای ۵ میلیون تومان
            </span>
            <span class="topbar-item">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z"/></svg>
              مشاوره تخصصی انتخاب عطر: ۰۲۱-۸۸۴۴۲۰۲۰
            </span>
          </div>
          <div class="topbar-right">
            <span class="promo-pill">کد تخفیف جشنواره: <strong>MRTECH30</strong></span>
          </div>
        </div>
      </div>

      <header class="main-header">
        <div class="container header-inner">
          <a href="index.html" class="brand-logo" aria-label="mr.teechnology — صفحه اصلی">
            <div class="brand-crown">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                <path d="M2 17L5 7l7 5 7-5 3 10H2z"/><path d="M4 21h16"/>
              </svg>
            </div>
            <div class="brand-titles">
              <span class="en-brand brand-wordmark">mr.teechnology</span>
              <span>عمارت تخصصی عطر و ادکلن نیش</span>
            </div>
          </a>

          <nav class="main-nav" aria-label="منوی اصلی">
            <a href="index.html" class="nav-link" data-page="index.html">خانه</a>
            <a href="shop.html" class="nav-link" data-page="shop.html">فروشگاه</a>

            <div class="has-dropdown">
              <a href="shop.html" class="nav-link">
                دسته‌بندی‌ها
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </a>
              <div class="mega-menu mega-menu-text-list">
                <div class="mega-text-grid">
                  ${Object.values(CATEGORIES_DATA).map(cat => {
                    const cnt = getProductsByCategory(cat.slug).length.toLocaleString("fa-IR");
                    return `
                      <a href="shop.html?cat=${cat.slug}" class="mega-text-item">
                        <div class="mega-text-item-top">
                          <h4>${escapeHtml(cat.title)}</h4>
                          <span class="en-serif">${escapeHtml(cat.enTitle)}</span>
                        </div>
                        <span class="mega-text-count">${cnt} عطر ←</span>
                      </a>
                    `;
                  }).join("")}
                </div>
                <div class="mega-footer">
                  <span>کالکشن کامل ${totalCount} عطر اورجینال و نیش در ۸ دسته‌بندی تخصصی</span>
                  <a href="shop.html" class="gold-text" style="font-weight:700;">مشاهده تمام محصولات فروشگاه ←</a>
                </div>
              </div>
            </div>

            <div class="has-dropdown">
              <a href="shop.html" class="nav-link">
                برندها
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="6 9 12 15 18 9"/></svg>
              </a>
              <div class="mega-menu brands-dropdown">
                <div class="brands-list-grid">
                  ${brands.map(b => {
                    const count = PRODUCTS_DATA.filter(p => p.brand === b).length.toLocaleString("fa-IR");
                    return `<a href="shop.html?brand=${encodeURIComponent(b)}" class="brand-drop-item">
                      <span class="en-serif">${escapeHtml(b)}</span>
                      <span style="font-size:0.75rem;color:var(--gold-primary);">${count} عطر</span>
                    </a>`;
                  }).join("")}
                </div>
              </div>
            </div>

            <a href="about.html" class="nav-link" data-page="about.html">درباره ما</a>
            <a href="contact.html" class="nav-link" data-page="contact.html">تماس با ما</a>
          </nav>

          <div class="header-actions">
            <div class="search-box-wrap">
              <input type="text" id="global-search-input" class="search-input" placeholder="جستجوی عطر، برند، دسته‌بندی یا نت..." aria-label="جستجوی محصولات" autocomplete="off">
              <button type="button" class="search-icon-btn" onclick="submitGlobalSearch()" aria-label="جستجو">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
              </button>
              <div id="global-search-results" class="search-results-dropdown"></div>
            </div>

            <a href="auth.html?tab=wishlist" class="icon-action-btn" title="علاقه‌مندی‌ها" aria-label="علاقه‌مندی‌ها">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>
              <span class="badge-count" id="wishlist-badge">۰</span>
            </a>

            <button type="button" class="icon-action-btn" onclick="openCartDrawer()" title="سبد خرید" aria-label="سبد خرید">
              <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>
              <span class="badge-count" id="cart-badge">۰</span>
            </button>

            <a href="auth.html" id="header-user-btn" class="user-pill-btn" title="حساب کاربری">
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>
              <span id="header-user-label">ورود / ثبت‌نام</span>
            </a>

            <button type="button" class="icon-action-btn mobile-menu-toggle" onclick="toggleMobileNav()" aria-label="منو">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>
            </button>
          </div>
        </div>

        <div id="mobile-nav-panel" style="display:none;background:#0F1014;border-top:1px solid var(--border-subtle);padding:16px 24px;">
          <form onsubmit="event.preventDefault();submitMobileSearch();" style="display:flex;gap:8px;margin-bottom:14px;">
            <input type="search" id="mobile-search-input" class="search-input" placeholder="جستجوی عطر، برند یا نت..." aria-label="جستجو در موبایل">
            <button type="submit" class="btn-gold-solid" style="padding:8px 16px;font-size:0.82rem;white-space:nowrap;">جستجو</button>
          </form>
          <div style="display:flex;flex-direction:column;gap:12px;">
            <a href="index.html">خانه</a>
            <a href="shop.html">تمام محصولات (${totalCount})</a>
            ${Object.values(CATEGORIES_DATA).map(c => {
              const cnt = getProductsByCategory(c.slug).length.toLocaleString("fa-IR");
              return `<a href="shop.html?cat=${c.slug}">${escapeHtml(c.title)} (${cnt})</a>`;
            }).join("")}
            <a href="cart.html">سبد خرید و تسویه حساب</a>
            <a href="about.html">درباره ما</a>
            <a href="contact.html">تماس با ما</a>
            <a href="auth.html" id="mobile-nav-user-link">ورود و ثبت‌نام</a>
          </div>
        </div>
      </header>
    `;
  }

  const footerMount = document.getElementById("shared-footer");
  if (footerMount) {
    footerMount.innerHTML = `
      <footer class="main-footer">
        <div class="container">
          <div class="footer-grid">
            <div>
              <a href="index.html" class="brand-logo" style="margin-bottom:16px;">
                <div class="brand-crown">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M2 17L5 7l7 5 7-5 3 10H2z"/><path d="M4 21h16"/></svg>
                </div>
                <div class="brand-titles">
                  <span class="en-brand brand-wordmark">mr.teechnology</span>
                  <span>LUXURY FRAGRANCE BOUTIQUE</span>
                </div>
              </a>
              <p style="color:var(--text-secondary);font-size:0.88rem;line-height:1.8;">
                mr.teechnology مرجع تخصصی عرضه عطرهای اورجینال، نیش و کلکسیونی جهان با ضمانت اصالت کالا، بچ‌کد قابل استعلام و بسته‌بندی ویژه هدیه.
              </p>
              <div class="social-row">
                <a href="contact.html" class="social-icon" aria-label="Instagram">IG</a>
                <a href="contact.html" class="social-icon" aria-label="Telegram">TG</a>
                <a href="contact.html" class="social-icon" aria-label="YouTube">YT</a>
                <a href="contact.html" class="social-icon" aria-label="WhatsApp">WA</a>
              </div>
            </div>

            <div>
              <h4 style="color:var(--gold-light);margin-bottom:16px;">راهنمای فروشگاه و مجوزها</h4>
              <ul class="footer-links">
                <li><a href="about.html">قوانین و مقررات</a></li>
                <li><a href="about.html">حریم خصوصی</a></li>
                <li><a href="contact.html">سوالات متداول</a></li>
                <li><a href="contact.html">ارتباط با ما</a></li>
                <li><a href="contact.html">آدرس</a></li>
                <li><a href="about.html">نماد الکترونیک</a></li>
              </ul>
            </div>

            <div>
              <h4 style="color:var(--gold-light);margin-bottom:16px;">خدمات مشتریان</h4>
              <ul class="footer-links">
                <li><a href="auth.html">حساب کاربری و پیگیری سفارش</a></li>
                <li><a href="cart.html">سبد خرید و تسویه حساب</a></li>
                <li><a href="shop.html">فروشگاه عطر و ادکلن</a></li>
                <li><a href="auth.html?tab=wishlist">لیست علاقه‌مندی‌ها</a></li>
                <li><a href="about.html">ضمانت اصالت و استعلام بچ‌کد</a></li>
              </ul>
            </div>

            <div>
              <h4 style="color:var(--gold-light);margin-bottom:12px;">عضویت در باشگاه مشتریان VIP</h4>
              <p style="color:var(--text-secondary);font-size:0.85rem;">
                از جدیدترین عطرهای ترند جهان و کدهای تخفیف اختصاصی mr.teechnology مطلع شوید.
              </p>
              <form class="newsletter-form" onsubmit="handleNewsletter(event)">
                <input type="email" required placeholder="ایمیل خود را وارد کنید..." aria-label="ایمیل خبرنامه">
                <button type="submit" class="newsletter-send" title="عضویت" aria-label="عضویت در خبرنامه">←</button>
              </form>
            </div>
          </div>

          <div class="footer-bottom">
            <span>© ۲۰۲۶ فروشگاه تخصصی عطر mr.teechnology — تمامی حقوق محفوظ است.</span>
            <span>نسخه فرانت‌اند استاتیک — هویت بصری Luxury Dark Gold</span>
          </div>
        </div>
      </footer>

      <div id="cart-backdrop" class="drawer-backdrop" onclick="closeAllOverlays()"></div>
      <aside id="cart-drawer" class="cart-drawer" aria-label="سبد خرید سریع">
        <div class="drawer-header">
          <h3 style="font-size:1.1rem;">سبد خرید شما (<span id="drawer-count">۰</span>)</h3>
          <button type="button" class="icon-action-btn" onclick="closeAllOverlays()" aria-label="بستن سبد خرید">✕</button>
        </div>
        <div id="drawer-items-container" class="drawer-body"></div>
        <div class="drawer-footer">
          <div style="display:flex;justify-content:space-between;margin-bottom:14px;">
            <span style="color:var(--text-secondary);">جمع کل قابل پرداخت:</span>
            <strong id="drawer-subtotal" style="color:var(--gold-light);font-size:1.05rem;">۰ تومان</strong>
          </div>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
            <a href="cart.html" id="drawer-view-cart-link" class="btn-gold-outline" style="justify-content:center;padding:11px;">مشاهده سبد</a>
            <a href="cart.html?checkout=1" id="drawer-checkout-link" class="btn-gold-solid" style="padding:11px;">تکمیل خرید</a>
          </div>
        </div>
      </aside>

      <div id="quiz-modal" class="modal-box" role="dialog" aria-label="مشاوره هوشمند عطر">
        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:18px;">
          <span class="section-kicker">مشاوره هوشمند عطر mr.teechnology</span>
          <button type="button" class="icon-action-btn" onclick="closeAllOverlays()" aria-label="بستن">✕</button>
        </div>
        <div id="quiz-body"></div>
      </div>

      <div id="mrtech-lightbox-modal" class="mrtech-lightbox" aria-hidden="true" role="dialog" aria-label="بزرگ‌نمایی تصویر محصول">
        <div class="lightbox-topbar">
          <div class="lightbox-titles">
            <strong id="lightbox-title-fa">نمای بزرگ محصول</strong>
            <span id="lightbox-title-en" class="en-serif"></span>
          </div>
          <div class="lightbox-controls">
            <button type="button" class="lb-ctrl-btn" onclick="zoomLightbox(0.4)" title="بزرگ‌نمایی (+)">+</button>
            <span id="lightbox-zoom-level" class="lb-zoom-badge">۱۰۰٪</span>
            <button type="button" class="lb-ctrl-btn" onclick="zoomLightbox(-0.4)" title="کوچک کردن (-)">−</button>
            <button type="button" class="lb-ctrl-btn lb-reset-btn" onclick="resetLightboxZoom()" title="بازگشت به اندازه اولیه">بازنشانی</button>
            <button type="button" class="lb-ctrl-btn lb-close-btn" onclick="closeImageLightbox()" aria-label="بستن" title="بستن (Esc)">✕</button>
          </div>
        </div>
        <div id="lightbox-stage" class="lightbox-stage">
          <img id="lightbox-main-img" src="" alt="تصویر محصول">
        </div>
        <div class="lightbox-hint">برای بزرگ‌نمایی روی تصویر کلیک کنید یا از دکمه‌های بالا استفاده نمایید • بستن با کلید Esc یا کلیک بیرون تصویر</div>
      </div>

      <div id="toast-container" class="toast-container"></div>
    `;
  }

  CartStorage.readState();
  highlightActiveNav();
  setupGlobalSearch();
  setupLightboxEvents();
  updateHeaderCounters();
  updateUserHeaderState();
  renderCartDrawer();
  initScrollReveal();

  try {
    const flashMsg = sessionStorage.getItem("mrtech_flash_toast");
    if (flashMsg) {
      sessionStorage.removeItem("mrtech_flash_toast");
      showToast(flashMsg);
    }
  } catch (e) {}
}

function toggleMobileNav() {
  const panel = document.getElementById("mobile-nav-panel");
  if (panel) panel.style.display = panel.style.display === "none" ? "block" : "none";
}

function submitMobileSearch() {
  const inp = document.getElementById("mobile-search-input");
  const q = (inp?.value || "").trim();
  if (!q) {
    window.location.href = "shop.html";
    return;
  }
  const { matchedCategories } = searchProductsByQuery(q);
  if (matchedCategories.length === 1 && normalizeFa(matchedCategories[0].title).includes(normalizeFa(q))) {
    window.location.href = `shop.html?cat=${matchedCategories[0].slug}`;
  } else {
    window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
  }
}

function highlightActiveNav() {
  const path = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-link[data-page]").forEach(link => {
    if (link.dataset.page === path) link.classList.add("active");
  });
}

function updateHeaderCounters() {
  const cart = Store.getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const wishCount = Store.getWishlist().length;
  const cartBadge = document.getElementById("cart-badge");
  const wishBadge = document.getElementById("wishlist-badge");
  if (cartBadge) cartBadge.textContent = totalQty.toLocaleString("fa-IR");
  if (wishBadge) wishBadge.textContent = wishCount.toLocaleString("fa-IR");
}

function syncWishlistButtons() {
  const wishList = Store.getWishlist();
  document.querySelectorAll(".wishlist-card-btn[data-id]").forEach(btn => {
    const id = Number(btn.dataset.id);
    btn.classList.toggle("active", wishList.includes(id));
  });
  if (typeof syncPdpWishlistButton === "function") {
    syncPdpWishlistButton();
  }
}

function updateUserHeaderState() {
  const user = Store.getUser();
  const btn = document.getElementById("header-user-btn");
  const label = document.getElementById("header-user-label");
  const mobileLink = document.getElementById("mobile-nav-user-link");

  if (btn && label) {
    if (user && user.name) {
      btn.classList.add("is-logged-in");
      btn.href = "auth.html";
      btn.title = `پروفایل کاربری: ${user.name}`;
      label.textContent = user.name;
    } else {
      btn.classList.remove("is-logged-in");
      btn.href = "auth.html";
      btn.title = "ورود یا ثبت‌نام";
      label.textContent = "ورود / ثبت‌نام";
    }
  }

  if (mobileLink) {
    mobileLink.textContent = user && user.name ? `پروفایل کاربری (${user.name})` : "ورود و ثبت‌نام";
  }
}

function syncAllPagesState() {
  Persistence.initPageSync();
  ensureDemoAccountSeed();
  CartStorage.readState();
  updateUserHeaderState();
  updateHeaderCounters();
  syncWishlistButtons();
  renderCartDrawer();
  if (typeof renderCartPage === "function") {
    renderCartPage();
  }
  if (window.location.pathname.endsWith("auth.html") && typeof renderAuthPage === "function") {
    renderAuthPage();
  }
}

window.addEventListener("storage", (e) => {
  if (!e.key || e.key.startsWith("mrtech_")) {
    syncAllPagesState();
  }
});

window.addEventListener("pageshow", () => {
  syncAllPagesState();
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden) {
    syncAllPagesState();
  }
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") {
    const lb = document.getElementById("mrtech-lightbox-modal");
    if (lb && lb.classList.contains("open")) {
      closeImageLightbox();
      return;
    }
    const sr = document.getElementById("global-search-results");
    if (sr) sr.classList.remove("open");
    closeAllOverlays();
  }
});

// ==================== SMART PERSIAN & ENGLISH SEARCH ====================
function searchProductsByQuery(rawQuery) {
  const q = normalizeFa(rawQuery);
  if (!q) return { products: [], matchedCategories: [] };

  const matchedCategories = Object.values(CATEGORIES_DATA).filter(cat => {
    const tFa = normalizeFa(cat.title);
    const tEn = normalizeFa(cat.enTitle);
    const sub = normalizeFa(cat.subtitle);
    return tFa.includes(q) || q.includes(tFa) || tEn.includes(q) || sub.includes(q);
  });

  const matchedCatSlugs = new Set(matchedCategories.map(c => c.slug));

  const products = PRODUCTS_DATA.filter(p => {
    if (matchedCatSlugs.has(p.category)) return true;
    if (Array.isArray(p.categories) && p.categories.some(c => matchedCatSlugs.has(c))) return true;

    const allNotes = [
      ...(p.notes?.top || []),
      ...(p.notes?.heart || []),
      ...(p.notes?.base || [])
    ].join(" ");
    const catTitles = (p.categories || []).map(slug => CATEGORIES_DATA[slug]?.title || "").join(" ");
    const haystack = normalizeFa([
      p.nameFa,
      p.nameEn,
      p.brand,
      p.brandFa,
      p.categoryName,
      catTitles,
      p.family,
      p.temper,
      p.season,
      p.concentration,
      p.shortDesc,
      allNotes
    ].join(" "));
    return haystack.includes(q);
  });

  return { products, matchedCategories };
}

function submitGlobalSearch() {
  const input = document.getElementById("global-search-input");
  const q = (input?.value || "").trim();
  if (!q) {
    window.location.href = "shop.html";
    return;
  }
  const { matchedCategories } = searchProductsByQuery(q);
  if (matchedCategories.length === 1 && normalizeFa(matchedCategories[0].title).includes(normalizeFa(q))) {
    window.location.href = `shop.html?cat=${matchedCategories[0].slug}`;
  } else {
    window.location.href = `shop.html?q=${encodeURIComponent(q)}`;
  }
}

function setupGlobalSearch() {
  const input = document.getElementById("global-search-input");
  const box = document.getElementById("global-search-results");
  if (!input || !box) return;

  input.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      submitGlobalSearch();
    }
  });

  const runLiveSearch = () => {
    const raw = input.value.trim();
    if (!raw) {
      box.classList.remove("open");
      return;
    }
    const { products, matchedCategories } = searchProductsByQuery(raw);
    const topMatches = products.slice(0, 7);

    let html = "";
    if (matchedCategories.length > 0) {
      html += matchedCategories.slice(0, 2).map(cat => {
        const catCount = getProductsByCategory(cat.slug).length.toLocaleString("fa-IR");
        return `
          <a href="shop.html?cat=${cat.slug}" class="search-res-item" style="background:rgba(197,160,89,0.12);border:1px solid var(--border-gold);margin-bottom:6px;">
            <img src="${cat.image}" alt="${escapeHtml(cat.title)}">
            <div style="flex:1;">
              <div style="font-size:0.86rem;font-weight:800;color:var(--gold-light);">مشاهده کل دسته‌بندی «${escapeHtml(cat.title)}»</div>
              <div style="font-size:0.74rem;color:var(--text-secondary);">نمایش هر ${catCount} عطر این دسته ←</div>
            </div>
          </a>
        `;
      }).join("");
    }

    if (!topMatches.length && !matchedCategories.length) {
      html = `<div style="padding:14px;text-align:center;color:var(--text-secondary);font-size:0.84rem;">عطر، برند یا دسته‌بندی با این عبارت یافت نشد.</div>`;
    } else {
      html += topMatches.map(p => `
        <a href="product.html?id=${p.id}" class="search-res-item">
          <img src="${p.image}" alt="${escapeHtml(p.nameFa)}">
          <div style="flex:1;">
            <div style="font-size:0.85rem;font-weight:700;">${escapeHtml(p.nameFa)}</div>
            <div style="font-size:0.74rem;color:var(--text-secondary);">${escapeHtml(p.brand)} • ${escapeHtml(p.categoryName)}</div>
          </div>
          <div style="font-size:0.8rem;color:var(--gold-light);font-weight:700;">${formatPrice(p.price)}</div>
        </a>
      `).join("");

      if (products.length > 0) {
        html += `
          <a href="shop.html?q=${encodeURIComponent(raw)}" style="display:block;text-align:center;padding:9px;font-size:0.8rem;color:var(--gold-light);font-weight:700;background:rgba(197,160,89,0.08);border-radius:8px;margin-top:4px;">
            مشاهده همه ${products.length.toLocaleString("fa-IR")} نتیجه در فروشگاه ←
          </a>
        `;
      }
    }

    box.innerHTML = html;
    box.classList.add("open");
  };

  input.addEventListener("input", runLiveSearch);
  input.addEventListener("focus", () => {
    if (input.value.trim()) runLiveSearch();
  });

  document.addEventListener("click", (e) => {
    if (!e.target.closest(".search-box-wrap")) box.classList.remove("open");
  });
}

function openCartDrawer() {
  renderCartDrawer();
  document.getElementById("cart-backdrop")?.classList.add("open");
  document.getElementById("cart-drawer")?.classList.add("open");
}

function closeAllOverlays() {
  document.getElementById("cart-backdrop")?.classList.remove("open");
  document.getElementById("cart-drawer")?.classList.remove("open");
  document.getElementById("quiz-modal")?.classList.remove("open");
  document.getElementById("pdp-review-modal")?.classList.remove("open");
}

function renderCartDrawer() {
  const container = document.getElementById("drawer-items-container");
  const subtotalEl = document.getElementById("drawer-subtotal");
  const countEl = document.getElementById("drawer-count");
  if (!container) return;

  const cart = Store.getCart();
  const totalQty = cart.reduce((s, i) => s + i.qty, 0);
  if (countEl) countEl.textContent = totalQty.toLocaleString("fa-IR");

  if (!cart.length) {
    container.innerHTML = `
      <div style="text-align:center;padding:56px 16px;color:var(--text-secondary);">
        <p style="margin-bottom:16px;">سبد خرید شما در حال حاضر خالی است.</p>
        <a href="shop.html" class="btn-gold-outline" onclick="closeAllOverlays()">مشاهده کالکشن عطرها</a>
      </div>
    `;
    if (subtotalEl) subtotalEl.textContent = "۰ تومان";
    return;
  }

  let total = 0;
  container.innerHTML = cart.map((item, idx) => {
    const product = PRODUCTS_DATA.find(p => p.id === item.id);
    if (!product) return "";
    total += item.price * item.qty;
    return `
      <div class="cart-item-row">
        <img src="${product.image}" alt="${escapeHtml(product.nameFa)}">
        <div style="flex:1;min-width:0;">
          <a href="product.html?id=${product.id}" style="font-size:0.88rem;font-weight:700;display:block;">${escapeHtml(product.nameFa)}</a>
          <div style="font-size:0.76rem;color:var(--text-secondary);margin:3px 0;">${escapeHtml(product.brand)} | حجم: ${escapeHtml(item.volumeSize)}</div>
          <div style="display:flex;align-items:center;justify-content:space-between;margin-top:8px;gap:8px;flex-wrap:wrap;">
            <span style="color:var(--gold-light);font-weight:700;font-size:0.85rem;">${formatPrice(item.price * item.qty)}</span>
            <div style="display:flex;align-items:center;gap:6px;">
              <button type="button" class="tab-pill" style="padding:2px 9px;" onclick="Store.updateCartQty(${idx}, -1)" aria-label="کاهش تعداد">-</button>
              <span style="font-size:0.85rem;">${item.qty.toLocaleString("fa-IR")}</span>
              <button type="button" class="tab-pill" style="padding:2px 9px;" onclick="Store.updateCartQty(${idx}, 1)" aria-label="افزایش تعداد">+</button>
              <button type="button" class="tab-pill" style="padding:2px 8px;color:#F87171;border-color:rgba(239,68,68,0.35);" onclick="Store.removeCartItem(${idx})" title="حذف کالا" aria-label="حذف کالا">✕</button>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join("");

  if (subtotalEl) subtotalEl.textContent = formatPrice(total);
}

function showToast(msg) {
  const container = document.getElementById("toast-container");
  if (!container) return;
  const el = document.createElement("div");
  el.className = "toast-msg";
  el.innerHTML = `<span style="color:var(--gold-primary);font-size:1.1rem;">✦</span><span>${escapeHtml(msg)}</span>`;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    setTimeout(() => el.remove(), 300);
  }, 3200);
}

function handleNewsletter(e) {
  e.preventDefault();
  const inp = e.target.querySelector('input[type="email"]');
  const email = (inp?.value || "").trim().toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    showToast("لطفاً یک ایمیل معتبر وارد کنید.");
    return;
  }
  const list = Persistence.get("mrtech_newsletter", []);
  if (list.includes(email)) {
    showToast("این ایمیل قبلاً در باشگاه مشتریان mr.teechnology ثبت شده است.");
    return;
  }
  Persistence.set("mrtech_newsletter", [...list, email], true);
  e.target.reset();
  showToast("عضویت شما در باشگاه مشتریان VIP mr.teechnology با موفقیت ثبت شد.");
}

// ==================== PRODUCT CARD TEMPLATE ====================
function openProductLightboxById(productId) {
  const p = PRODUCTS_DATA.find(item => item.id === Number(productId));
  if (!p) return;
  openImageLightbox(p.image, p.nameFa, p.nameEn);
}

function renderProductCard(product) {
  const isWished = Store.getWishlist().includes(product.id);
  return `
    <article class="product-card reveal-on-scroll">
      <div class="product-badges">
        ${product.discount ? `<span class="badge-tag badge-discount">${product.discount.toLocaleString("fa-IR")}٪ تخفیف</span>` : ""}
        <span class="badge-tag badge-conc">${escapeHtml(product.concentration)}</span>
      </div>
      <button type="button" class="wishlist-card-btn ${isWished ? "active" : ""}" data-id="${product.id}" onclick="Store.toggleWishlist(${product.id})" title="افزودن به علاقه‌مندی" aria-label="افزودن به علاقه‌مندی">
        ♥
      </button>
      <button type="button" class="card-zoom-btn" onclick="openProductLightboxById(${product.id})" title="بزرگ‌نمایی تصویر" aria-label="بزرگ‌نمایی تصویر">
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="7"/><line x1="21" y1="21" x2="16.65" y2="16.65"/><line x1="11" y1="8" x2="11" y2="14"/><line x1="8" y1="11" x2="14" y2="11"/></svg>
      </button>
      <a href="product.html?id=${product.id}" class="product-img-box">
        <img src="${product.image}" alt="${escapeHtml(product.nameFa)}" loading="lazy">
      </a>
      <div class="product-body">
        <div class="product-brand-row">
          <span class="en-serif" style="font-weight:600;">${escapeHtml(product.brand)}</span>
          <span>${escapeHtml(product.categoryName)}</span>
        </div>
        <a href="product.html?id=${product.id}" class="product-title">${escapeHtml(product.nameFa)}</a>
        <div class="product-en-sub en-serif">${escapeHtml(product.nameEn)}</div>
        <div class="product-meta-pills">
          <span class="meta-chip">${escapeHtml(product.family)}</span>
          <span class="meta-chip">${escapeHtml(product.volumes[0].size)}</span>
        </div>
        <div class="product-rating">
          ★★★★★ <strong style="color:var(--text-primary);">${product.rating}</strong>
          <span>(${product.reviewsCount.toLocaleString("fa-IR")} دیدگاه)</span>
        </div>
        <div class="product-footer">
          <div class="price-stack">
            ${product.oldPrice ? `<span class="old-price">${formatPrice(product.oldPrice)}</span>` : ""}
            <span class="current-price">${formatPrice(product.price)}</span>
          </div>
          <button type="button" class="add-cart-circle" onclick="Store.addToCart(${product.id}, 0, 1)" title="افزودن به سبد خرید" aria-label="افزودن به سبد خرید">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"/><line x1="12" y1="11" x2="12" y2="17"/><line x1="9" y1="14" x2="15" y2="14"/></svg>
          </button>
        </div>
      </div>
    </article>
  `;
}

// ==================== SIGNATURE SCENT QUIZ ====================
const QUIZ_STEPS = [
  {
    q: "۱. رایحه را برای چه سبکی جستجو می‌کنید؟",
    options: [
      { label: "مردانه، مقتدر و کاریزماتیک", value: "men" },
      { label: "زنانه، لطیف و اشرافی", value: "women" },
      { label: "یونی‌سکس، خاص و نیش (Niche)", value: "niche" },
      { label: "عطرهای محبوب و کلکسیونی جهان", value: "popular" }
    ]
  },
  {
    q: "۲. کدام فضای بویایی بیشتر با شخصیت شما هماهنگ است؟",
    options: [
      { label: "چوبی، دودی، عود و ادویه‌های گرم", value: "warm" },
      { label: "مرکباتی، خنک، دریایی و تازه", value: "fresh" },
      { label: "گلی، وانیلی، کهربایی و شیرین", value: "sweet" }
    ]
  }
];
let quizAnswers = {};

function openScentQuiz() {
  quizAnswers = {};
  document.getElementById("cart-backdrop")?.classList.add("open");
  document.getElementById("quiz-modal")?.classList.add("open");
  renderQuizStep(0);
}

function renderQuizStep(stepIdx) {
  const body = document.getElementById("quiz-body");
  if (!body) return;
  if (stepIdx < QUIZ_STEPS.length) {
    const step = QUIZ_STEPS[stepIdx];
    body.innerHTML = `
      <h3 style="font-size:1.3rem;margin-bottom:18px;">${step.q}</h3>
      <div>
        ${step.options.map(opt => `
          <button type="button" class="quiz-option-btn" onclick="selectQuizOption(${stepIdx}, '${opt.value}')">
            <span>${opt.label}</span>
            <span style="color:var(--gold-primary);">←</span>
          </button>
        `).join("")}
      </div>
    `;
  } else {
    let candidates = getProductsByCategory(quizAnswers[0]);
    if (quizAnswers[1]) {
      const styleCandidates = candidates.filter(p => (p.categories || []).includes(quizAnswers[1]));
      if (styleCandidates.length) candidates = styleCandidates;
    }
    const match = candidates[0] || PRODUCTS_DATA[0];
    body.innerHTML = `
      <div style="text-align:center;">
        <p style="color:var(--gold-light);font-weight:700;margin-bottom:8px;">امضای بویایی پیشنهادی شما کشف شد:</p>
        <img src="${match.image}" alt="${escapeHtml(match.nameFa)}" style="width:180px;height:180px;margin:12px auto;border-radius:20px;object-fit:contain;">
        <h3 style="font-size:1.35rem;">${escapeHtml(match.nameFa)}</h3>
        <div class="en-serif" style="color:var(--gold-primary);margin-bottom:10px;">${escapeHtml(match.brand)} — ${escapeHtml(match.nameEn)}</div>
        <p style="color:var(--text-secondary);font-size:0.88rem;margin-bottom:20px;">${escapeHtml(match.shortDesc)}</p>
        <div style="display:flex;gap:12px;justify-content:center;flex-wrap:wrap;">
          <a href="product.html?id=${match.id}" class="btn-gold-solid">مشاهده صفحه اختصاصی عطر</a>
          <button type="button" class="btn-gold-outline" onclick="Store.addToCart(${match.id}, 0, 1); closeAllOverlays();">افزودن به سبد خرید</button>
        </div>
      </div>
    `;
  }
}

function selectQuizOption(stepIdx, val) {
  quizAnswers[stepIdx] = val;
  renderQuizStep(stepIdx + 1);
}

// ==================== SMOOTH SCROLL REVEAL ANIMATION ====================
function initScrollReveal() {
  const els = document.querySelectorAll(".reveal-on-scroll");
  if (!("IntersectionObserver" in window)) {
    els.forEach(el => el.classList.add("revealed"));
    return;
  }
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("revealed");
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.06 });
  els.forEach(el => obs.observe(el));
}

// ==================== INITIALIZE ON DOM READY ====================
document.addEventListener("DOMContentLoaded", () => {
  injectSharedChrome();
});
