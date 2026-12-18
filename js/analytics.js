'use strict';

// Все вызовы gtag('event', ...) — только здесь (ТЗ 4.3).
(function () {
  function send(name, params) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', name, params || {});
    }
  }

  // Декларативные кнопки: data-event="cta_click" data-button-name="hero_booking" data-page-section="hero"
  document.addEventListener('click', function (e) {
    const el = e.target.closest('[data-event]');
    if (!el) return;
    const event = el.dataset.event;
    const params = {};
    if (el.dataset.buttonName) params.button_name = el.dataset.buttonName;
    if (el.dataset.pageSection) params.page_section = el.dataset.pageSection;
    if (el.dataset.hallId) params.hall_id = el.dataset.hallId;
    if (el.dataset.genre) params.genre = el.dataset.genre;
    if (el.dataset.photographerId) params.photographer_id = el.dataset.photographerId;
    if (el.dataset.ideaId) params.idea_id = el.dataset.ideaId;
    if (el.dataset.contactType) params.contact_type = el.dataset.contactType;
    if (el.dataset.messenger) params.messenger = el.dataset.messenger;
    if (el.dataset.network) params.network = el.dataset.network;
    if (el.dataset.promoCode) params.promo_code = el.dataset.promoCode;
    if (el.dataset.hallId && el.dataset.photoIndex) params.photo_index = el.dataset.photoIndex;
    send(event, params);
  });

  // Экспортируем для формы/калькулятора
  window.analyticsSend = send;
})();