'use strict';
(function () {
  function send(name, params) {
    if (typeof window.gtag === 'function') window.gtag('event', name, params || {});
  }
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-event]');
    if (!el) return;
    const params = {};
    if (el.dataset.buttonName) params.button_name = el.dataset.buttonName;
    if (el.dataset.pageSection) params.page_section = el.dataset.pageSection;
    if (el.dataset.hallId) params.hall_id = el.dataset.hallId;
    if (el.dataset.contactType) params.contact_type = el.dataset.contactType;
    if (el.dataset.messenger) params.messenger = el.dataset.messenger;
    if (el.dataset.network) params.network = el.dataset.network;
    if (el.dataset.promoCode) params.promo_code = el.dataset.promoCode;
    send(el.dataset.event, params);
  });
  window.analyticsSend = send;
})();