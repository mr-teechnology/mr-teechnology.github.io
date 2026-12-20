/**
 * mr.teechnology — Single-Source-of-Truth Shopping Cart & Financial Calculator (cart.js)
 * - Unified state in Persistence under 'store_cart_state' ({ carts: { guest: [], [userId]: [] } })
 * - Empty array [] with higher revision is authoritative and never overwritten by stale layers
 * - Guest cart merges seamlessly into User cart on login without duplicate product rows
 * - Central getCartSummary() feeds Header, Mini Cart, cart.html & checkout.html identically
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};
  var MAX_QTY_PER_ITEM = 20;
  var FREE_SHIPPING_THRESHOLD = 1500000;

  var SHIPPING_METHODS = {
    standard: { id: 'standard', title: 'ارسال پیشتاز سراسر کشور (۲ تا ۴ روز کاری)', baseCost: 45000 },
    express:  { id: 'express',  title: 'ارسال اکسپرس ویژه تهران (تحویل همان روز)', baseCost: 65000 }
  };

  function getActiveScope() {
    var Auth = MrTechStore.Auth;
    if (Auth && Auth.isLoggedIn()) {
      var u = Auth.getCurrentUser();
      if (u && u.id) return u.id;
    }
    return 'guest';
  }

  function readCartState() {
    var Persistence = MrTechStore.Persistence;
    var raw = Persistence.get(Persistence.KEYS.CART_STATE, null);
    if (!raw || typeof raw !== 'object' || !raw.carts || typeof raw.carts !== 'object') {
      return { carts: { guest: [] } };
    }
    if (!Array.isArray(raw.carts.guest)) {
      raw.carts.guest = [];
    }
    return raw;
  }

  function sanitizeItems(items) {
    var Products = MrTechStore.Products;
    if (!Array.isArray(items)) return [];
    var map = {};
    var order = [];
    items.forEach(function (entry) {
      if (!entry || typeof entry.productId !== 'string') return;
      var prod = Products.getById(entry.productId);
      if (!prod || !prod.inStock) return;
      var qty = Math.floor(Number(entry.qty) || 0);
      if (qty <= 0) return;
      if (!map[prod.id]) {
        map[prod.id] = { productId: prod.id, qty: Math.min(MAX_QTY_PER_ITEM, qty) };
        order.push(prod.id);
      } else {
        map[prod.id].qty = Math.min(MAX_QTY_PER_ITEM, map[prod.id].qty + qty);
      }
    });
    return order.map(function (id) { return map[id]; });
  }

  function writeScopeItems(scope, items) {
    var Persistence = MrTechStore.Persistence;
    var state = readCartState();
    state.carts[scope] = sanitizeItems(items);
    Persistence.set(Persistence.KEYS.CART_STATE, state);
    return state.carts[scope];
  }

  var Cart = {
    MAX_QTY_PER_ITEM: MAX_QTY_PER_ITEM,
    FREE_SHIPPING_THRESHOLD: FREE_SHIPPING_THRESHOLD,
    SHIPPING_METHODS: SHIPPING_METHODS,

    getItems: function () {
      var scope = getActiveScope();
      var state = readCartState();
      return sanitizeItems(state.carts[scope] || []);
    },

    addItem: function (productId, qty) {
      var Products = MrTechStore.Products;
      var prod = Products.getById(productId);
      if (!prod) return { ok: false, message: 'محصول مورد نظر یافت نشد.' };
      if (!prod.inStock) return { ok: false, message: 'این محصول در حال حاضر ناموجود است.' };

      var addQty = Math.max(1, Math.floor(Number(qty) || 1));
      var scope = getActiveScope();
      var items = this.getItems();
      var found = false;

      for (var i = 0; i < items.length; i++) {
        if (items[i].productId === productId) {
          if (items[i].qty >= MAX_QTY_PER_ITEM) {
            return { ok: false, message: 'حداکثر تعداد مجاز برای هر کالا ۲۰ عدد است.' };
          }
          items[i].qty = Math.min(MAX_QTY_PER_ITEM, items[i].qty + addQty);
          found = true;
          break;
        }
      }

      if (!found) {
        items.push({ productId: productId, qty: Math.min(MAX_QTY_PER_ITEM, addQty) });
      }

      writeScopeItems(scope, items);
      return { ok: true, product: prod };
    },

    updateQty: function (productId, newQty) {
      var scope = getActiveScope();
      var items = this.getItems();
      var parsed = Math.floor(Number(newQty) || 0);

      if (parsed <= 0) {
        return this.removeItem(productId);
      }

      var clamped = Math.min(MAX_QTY_PER_ITEM, parsed);
      var updated = items.map(function (it) {
        return it.productId === productId ? { productId: it.productId, qty: clamped } : it;
      });
      writeScopeItems(scope, updated);
      return { ok: true };
    },

    changeQty: function (productId, delta) {
      var items = this.getItems();
      for (var i = 0; i < items.length; i++) {
        if (items[i].productId === productId) {
          return this.updateQty(productId, items[i].qty + delta);
        }
      }
      return { ok: false };
    },

    removeItem: function (productId) {
      var Persistence = MrTechStore.Persistence;
      var scope = getActiveScope();
      var filtered = this.getItems().filter(function (it) {
        return it.productId !== productId;
      });
      writeScopeItems(scope, filtered);
      if (filtered.length === 0) {
        Persistence.remove(Persistence.KEYS.COUPON);
      }
      return { ok: true };
    },

    clearCart: function () {
      var Persistence = MrTechStore.Persistence;
      var scope = getActiveScope();
      writeScopeItems(scope, []);
      Persistence.remove(Persistence.KEYS.COUPON);
      return { ok: true };
    },

    mergeGuestCartToUser: function (userId) {
      if (!userId || userId === 'guest') return;
      var Persistence = MrTechStore.Persistence;
      var state = readCartState();
      var guestItems = sanitizeItems(state.carts.guest || []);
      var userItems = sanitizeItems(state.carts[userId] || []);

      if (guestItems.length === 0) return;

      var mergedMap = {};
      var order = [];

      userItems.forEach(function (it) {
        mergedMap[it.productId] = it.qty;
        order.push(it.productId);
      });

      guestItems.forEach(function (it) {
        if (mergedMap[it.productId] !== undefined) {
          mergedMap[it.productId] = Math.min(MAX_QTY_PER_ITEM, mergedMap[it.productId] + it.qty);
        } else {
          mergedMap[it.productId] = Math.min(MAX_QTY_PER_ITEM, it.qty);
          order.push(it.productId);
        }
      });

      state.carts[userId] = order.map(function (id) {
        return { productId: id, qty: mergedMap[id] };
      });
      state.carts.guest = [];
      Persistence.set(Persistence.KEYS.CART_STATE, state);
    },

    getSelectedShippingMethod: function () {
      var Persistence = MrTechStore.Persistence;
      var settings = Persistence.get(Persistence.KEYS.SETTINGS, {}) || {};
      var methodId = settings.shippingMethod || 'standard';
      return SHIPPING_METHODS[methodId] || SHIPPING_METHODS.standard;
    },

    setSelectedShippingMethod: function (methodId) {
      if (!SHIPPING_METHODS[methodId]) return;
      var Persistence = MrTechStore.Persistence;
      var settings = Persistence.get(Persistence.KEYS.SETTINGS, {}) || {};
      settings.shippingMethod = methodId;
      Persistence.set(Persistence.KEYS.SETTINGS, settings);
    },

    applyCoupon: function (codeRaw) {
      var Persistence = MrTechStore.Persistence;
      var Validation = MrTechStore.Validation;
      var Products = MrTechStore.Products;

      var code = Validation.toEnglishDigits(String(codeRaw || '')).trim().toUpperCase();
      if (!code) {
        return { ok: false, message: 'لطفاً کد تخفیف را وارد کنید.' };
      }

      var couponDef = Products.DEMO_COUPONS[code];
      if (!couponDef) {
        return { ok: false, message: 'کد تخفیف واردشده معتبر نیست. (کدهای نمونه: MRTECH10 یا MRTECH20)' };
      }

      var items = this.getItems();
      if (items.length === 0) {
        return { ok: false, message: 'سبد خرید شما خالی است.' };
      }

      var subtotal = 0;
      items.forEach(function (it) {
        var p = Products.getById(it.productId);
        if (p) subtotal += p.price * it.qty;
      });

      if (couponDef.minOrder > 0 && subtotal < couponDef.minOrder) {
        return {
          ok: false,
          message: 'حداقل مبلغ خرید برای کد ' + code + ' برابر با ' + Validation.formatPrice(couponDef.minOrder) + ' است.'
        };
      }

      Persistence.set(Persistence.KEYS.COUPON, { code: code });
      return { ok: true, coupon: couponDef };
    },

    removeCoupon: function () {
      var Persistence = MrTechStore.Persistence;
      Persistence.remove(Persistence.KEYS.COUPON);
    },

    /**
     * Single Source of Financial Truth across all pages & widgets
     */
    getCartSummary: function () {
      var Persistence = MrTechStore.Persistence;
      var Products = MrTechStore.Products;
      var rawItems = this.getItems();

      var detailedItems = [];
      var totalItems = 0;
      var originalSubtotal = 0;
      var subtotal = 0;

      rawItems.forEach(function (it) {
        var prod = Products.getById(it.productId);
        if (!prod) return;
        var unitPrice = Math.round(Number(prod.price) || 0);
        var unitOriginal = Math.max(unitPrice, Math.round(Number(prod.originalPrice) || unitPrice));
        var rowTotal = unitPrice * it.qty;
        var rowOriginalTotal = unitOriginal * it.qty;

        totalItems += it.qty;
        subtotal += rowTotal;
        originalSubtotal += rowOriginalTotal;

        detailedItems.push({
          product: prod,
          qty: it.qty,
          unitPrice: unitPrice,
          unitOriginal: unitOriginal,
          rowTotal: rowTotal,
          rowSavings: rowOriginalTotal - rowTotal
        });
      });

      var productSavings = Math.max(0, originalSubtotal - subtotal);

      // Validate active coupon against current subtotal
      var savedCoupon = Persistence.get(Persistence.KEYS.COUPON, null);
      var activeCoupon = null;
      var couponDiscount = 0;

      if (savedCoupon && savedCoupon.code && subtotal > 0) {
        var def = Products.DEMO_COUPONS[savedCoupon.code];
        if (def && subtotal >= (def.minOrder || 0)) {
          activeCoupon = def;
          if (def.type === 'percent') {
            couponDiscount = Math.round((subtotal * def.value) / 100);
            if (def.maxDiscount) {
              couponDiscount = Math.min(couponDiscount, def.maxDiscount);
            }
          } else {
            couponDiscount = Math.min(subtotal, def.value);
          }
          couponDiscount = Math.max(0, Math.min(subtotal, couponDiscount));
        } else {
          // Automatically remove invalid/empty-cart coupon via Tombstone
          Persistence.remove(Persistence.KEYS.COUPON);
        }
      } else if (savedCoupon && subtotal === 0) {
        Persistence.remove(Persistence.KEYS.COUPON);
      }

      var afterCoupon = Math.max(0, subtotal - couponDiscount);
      var shippingMethod = this.getSelectedShippingMethod();
      var shipping = 0;
      var isFreeShipping = false;

      if (subtotal > 0) {
        if (afterCoupon >= FREE_SHIPPING_THRESHOLD) {
          shipping = 0;
          isFreeShipping = true;
        } else {
          shipping = shippingMethod.baseCost;
        }
      }

      var total = Math.max(0, afterCoupon + shipping);

      return {
        items: detailedItems,
        totalItems: totalItems,
        originalSubtotal: originalSubtotal,
        productSavings: productSavings,
        subtotal: subtotal,
        activeCoupon: activeCoupon,
        couponDiscount: couponDiscount,
        shippingMethod: shippingMethod,
        shipping: shipping,
        isFreeShipping: isFreeShipping,
        total: total
      };
    }
  };

  MrTechStore.Cart = Cart;
})(window);
