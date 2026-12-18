'use strict';

const PRICES = { loft: 1800, cyclorama: 2200, newyear: 2500 };

function calcTotal() {
  const hallEl = document.getElementById('hall');
  if (!hallEl) return 0;

  const hall = hallEl.value;
  const hoursEl = document.getElementById('hours');
  const hours = Math.max(1, parseInt((hoursEl && hoursEl.value) || '1', 10));
  const timeEl = document.getElementById('time');
  const time = (timeEl && timeEl.value) || '09:00';
  const dateEl = document.getElementById('date');
  const date = (dateEl && dateEl.value) || '';

  let total = (PRICES[hall] || 0) * hours;

  const d = date ? new Date(date) : new Date();
  const weekday = d.getDay() >= 1 && d.getDay() <= 5;
  const hour = parseInt(time.split(':')[0], 10);
  if (weekday && hour >= 9 && hour < 12) total *= 0.8;

  const el = document.getElementById('total');
  if (el) el.textContent = total.toLocaleString('ru-RU') + ' ₽';
  const hidden = document.getElementById('total_price');
  if (hidden) hidden.value = total;
  return total;
}

function initForm() {
  const form = document.getElementById('lead-form');
  if (!form) return;

  const params = new URLSearchParams(location.search);
  ['utm_source', 'utm_medium', 'utm_campaign', 'utm_content'].forEach(key => {
    const input = form.elements.namedItem(key);
    if (input) input.value = params.get(key) || '';
  });

  form.addEventListener('change', () => {
    const total = calcTotal();
    if (window.analyticsSend) {
      window.analyticsSend('slot_select', {
        hall_id: form.elements.namedItem('hall').value,
        slot_date: form.elements.namedItem('date').value,
        slot_time: form.elements.namedItem('time').value,
        hours: form.elements.namedItem('hours').value,
        total_price: total
      });
    }
  });

  const req = form.elements.namedItem('request_id');
  form.addEventListener('submit', () => {
    if (req && !req.value) req.value = 'REQ-' + crypto.randomUUID().toUpperCase();
  });

  const iframe = document.getElementById('submission-frame');
  if (iframe) {
    iframe.addEventListener('load', () => {
      try {
        const text = iframe.contentDocument.body.innerText;
        if (!text) return;
        const data = JSON.parse(text);
        if (data.ok) {
          if (window.analyticsSend) {
            window.analyticsSend('generate_lead', {
              lead_hall: form.elements.namedItem('hall').value,
              hours: form.elements.namedItem('hours').value,
              value: form.elements.namedItem('total_price').value,
              currency: 'RUB'
            });
          }
          const status = document.getElementById('form-status');
          if (status) status.textContent = 'Бронь принята: ' + data.request_id;
          location.href = 'thanks.html';
        } else {
          if (window.analyticsSend) {
            window.analyticsSend('form_error', {
              field_name: data.error || 'unknown',
              error_type: 'server'
            });
          }
          const status = document.getElementById('form-status');
          if (status) status.textContent = 'Ошибка: ' + (data.error || 'сервер');
        }
      } catch (e) { /* пустой ответ / CORS — не критично */ }
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  calcTotal();
  initForm();
});