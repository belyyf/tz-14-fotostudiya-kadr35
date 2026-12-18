# События GA4 · ТЗ-14 «Кадр 35»

| № | Событие | Тип | Когда | Параметры | Файл |
|---|---|---|---|---|---|
| 1 | page_view | авто | открытие страницы | page_location, page_title | gtag.js |
| 2 | scroll | авто | прокрутка до 90 % | percent_scrolled | gtag.js |
| 3 | click | авто | внешняя ссылка | link_url, outbound | gtag.js |
| 4 | file_download | авто | скачивание PDF | file_name, file_extension | gtag.js |
| 5 | form_start | авто | первое взаимодействие с формой | form_id | gtag.js |
| 6 | form_submit | авто | отправка формы | form_id | gtag.js |
| 7 | generate_lead | своё (ключевое) | ответ `{"ok":true}` | lead_hall, hours, value, currency | js/analytics.js |
| 8 | cta_click | своё | клик по кнопке заявки | button_name, page_section | js/analytics.js |
| 9 | hall_view | своё | клик по карточке зала | hall_id | js/analytics.js |
| 10 | slot_select | своё | выбор зала/даты/времени/часов | hall_id, slot_date, slot_time, hours, total_price | js/analytics.js |
| 11 | equipment_calc | своё | расчёт оборудования | items_count, total_price | js/analytics.js |
| 12 | photographer_filter | своё | выбор жанра | genre | js/analytics.js |
| 13 | photographer_view | своё | клик по карточке фотографа | photographer_id, genre | js/analytics.js |
| 14 | idea_open | своё | раскрытие идеи | idea_id | js/analytics.js |
| 15 | contact_click | своё (ключевое) | клик по телефону/e-mail | contact_type | js/analytics.js |
| 16 | messenger_click | своё (ключевое) | клик Telegram/WhatsApp | messenger | js/analytics.js |
| 17 | social_click | своё | иконка соцсети | network, page_section | js/analytics.js |
| 18 | form_error | своё | ошибка поля/сервера | field_name, error_type | js/analytics.js |
| 19 | promo_copy | своё (по выбору) | копирование промокода | promo_code | js/analytics.js |
| 20 | gallery_view | своё (по выбору) | открытие кадра крупно | hall_id, photo_index | js/analytics.js |