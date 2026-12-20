/**
 * mr.teechnology — Accessible Toast Notification System (notifications.js)
 */
(function (global) {
  'use strict';

  var MrTechStore = global.MrTechStore = global.MrTechStore || {};

  function ensureContainer() {
    var el = document.getElementById('mrtech-toast-container');
    if (!el) {
      el = document.createElement('div');
      el.id = 'mrtech-toast-container';
      el.className = 'toast-container';
      el.setAttribute('aria-live', 'polite');
      el.setAttribute('aria-atomic', 'true');
      document.body.appendChild(el);
    }
    return el;
  }

  var Notifications = {
    show: function (message, type, duration) {
      var container = ensureContainer();
      var toast = document.createElement('div');
      toast.className = 'toast-item ' + (type || 'info');

      var textSpan = document.createElement('span');
      textSpan.textContent = String(message || '');

      var closeBtn = document.createElement('button');
      closeBtn.type = 'button';
      closeBtn.setAttribute('aria-label', 'بستن اعلان');
      closeBtn.textContent = '×';
      closeBtn.style.fontWeight = '700';
      closeBtn.style.fontSize = '1.1rem';

      toast.appendChild(textSpan);
      toast.appendChild(closeBtn);
      container.appendChild(toast);

      var removed = false;
      function dismiss() {
        if (removed) return;
        removed = true;
        toast.style.opacity = '0';
        toast.style.transform = 'translateY(10px)';
        setTimeout(function () {
          if (toast.parentNode) toast.parentNode.removeChild(toast);
        }, 220);
      }

      closeBtn.addEventListener('click', dismiss);
      setTimeout(dismiss, duration || 3400);
    }
  };

  MrTechStore.Notifications = Notifications;
})(window);
