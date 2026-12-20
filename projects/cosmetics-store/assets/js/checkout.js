/**
 * mr.teechnology — Demo Checkout & Order Simulation Manager (checkout.js)
 * - Strictly Demo Front-End flow: no real payment gateway, no bank card collection
 * - Auto-fills from logged-in user's profile and clears immediately upon logout
 * - Clears active cart ONLY after successful demo order creation
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  var Checkout = {
    getOrders: function () {
      var Persistence = MrTechStore.Persistence;
      var orders = Persistence.get(Persistence.KEYS.DEMO_ORDERS, []);
      return Array.isArray(orders) ? orders : [];
    },

    getUserOrders: function (userId) {
      if (!userId) return [];
      return this.getOrders().filter(function (o) {
        return o && o.userId === userId;
      });
    },

    submitDemoOrder: function (formData) {
      var Validation = MrTechStore.Validation;
      var Cart = MrTechStore.Cart;
      var Auth = MrTechStore.Auth;
      var Persistence = MrTechStore.Persistence;

      var summary = Cart.getCartSummary();
      if (!summary.items || summary.items.length === 0) {
        return { ok: false, message: 'سبد خرید شما خالی است. ابتدا محصولی اضافه کنید.' };
      }

      var fullName = String(formData.fullName || '').trim();
      var mobile = Validation.toEnglishDigits(String(formData.mobile || '')).replace(/[\s\-]/g, '');
      var city = String(formData.city || '').trim();
      var postalCode = Validation.toEnglishDigits(String(formData.postalCode || '')).replace(/[\s\-]/g, '');
      var address = String(formData.address || '').trim();
      var note = String(formData.note || '').trim();

      if (fullName.length < 3) {
        return { ok: false, field: 'fullName', message: 'نام و نام خانوادگی گیرنده الزامی است (حداقل ۳ کاراکتر).' };
      }
      if (!Validation.isValidIranMobile(mobile)) {
        return { ok: false, field: 'mobile', message: 'شماره موبایل معتبر ۱۱ رقمی با شروع 09 وارد کنید.' };
      }
      if (city.length < 2) {
        return { ok: false, field: 'city', message: 'نام شهر مقصد را وارد کنید.' };
      }
      if (!Validation.isValidPostalCode(postalCode)) {
        return { ok: false, field: 'postalCode', message: 'کد پستی باید ۱۰ رقم بدون خط تیره باشد.' };
      }
      if (address.length < 10) {
        return { ok: false, field: 'address', message: 'لطفاً آدرس دقیق پستی (حداقل ۱۰ کاراکتر) را وارد کنید.' };
      }

      var randomCode = Math.floor(100000 + Math.random() * 900000);
      var orderId = 'BT-1405-' + randomCode;
      var currentUser = Auth.isLoggedIn() ? Auth.getCurrentUser() : null;

      var demoOrder = {
        orderId: orderId,
        userId: currentUser ? currentUser.id : 'guest',
        isDemo: true,
        status: 'ثبت آزمایشی (Demo)',
        createdAt: '۱۴۰۵/۰۹/۱۵ - ' + new Date().toTimeString().slice(0, 5),
        recipient: {
          fullName: fullName,
          mobile: mobile,
          city: city,
          postalCode: postalCode,
          address: address,
          note: note
        },
        shippingMethod: summary.shippingMethod.title,
        items: summary.items.map(function (it) {
          return {
            productId: it.product.id,
            name: it.product.name,
            brand: it.product.brand,
            image: it.product.images[0],
            qty: it.qty,
            unitPrice: it.unitPrice,
            rowTotal: it.rowTotal
          };
        }),
        financials: {
          subtotal: summary.subtotal,
          productSavings: summary.productSavings,
          couponCode: summary.activeCoupon ? summary.activeCoupon.code : null,
          couponDiscount: summary.couponDiscount,
          shipping: summary.shipping,
          total: summary.total
        }
      };

      var orders = this.getOrders();
      orders.unshift(demoOrder);
      Persistence.set(Persistence.KEYS.DEMO_ORDERS, orders);

      // Clear active cart ONLY after successful demo order creation
      Cart.clearCart();

      return { ok: true, order: demoOrder };
    }
  };

  MrTechStore.Checkout = Checkout;
})(window);
