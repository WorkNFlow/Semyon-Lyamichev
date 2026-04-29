# Контекст Проекта (CONTEXT.md)

## Что сделано
- Настроен базовый роутинг вебхуков (`api/payment/webhook.ts`), который перенаправляет запросы либо Telegram боту (по `shp_source=bot`), либо обрабатывает их на сайте (`shp_source=site`).
- Реализован OAuth процесс для авторизации пользователя через Whop (`api/auth/whop-callback.ts`) и дальнейший редирект на оплату в Robokassa.
- Создана страница оплаты курса на фронтенде (`src/pages/CoursePayment/CoursePayment.tsx`) с кнопкой редиректа на Whop.
- Внедрен **тестовый режим Robokassa**: теперь при наличии переменной окружения `ROBOKASSA_TEST_MODE=true` система автоматически использует тестовые пароли и передает параметр `IsTest=1`.
- Интегрировано прямое создание Membership в Whop (используя endpoint `/api/v2/memberships`), избавляясь от использования waitlist.

## Текущее состояние
- Роутинг и оплата настроены без заглушек. Процесс включает генерацию ссылок, валидацию подписей и прямую выдачу доступов (Membership) к продукту на Whop.
- Логика готова для деплоя на Vercel (https://semyon-lyamichev.vercel.app/).

## Следующие шаги: первые 3 задачи которые нужно выполнить по порядку
1. **Настроить переменные окружения на Vercel:** Вам нужно добавить в настройки проекта на Vercel следующие переменные:
   - `ROBOKASSA_TEST_MODE` = `true` (на период тестирования)
   - `ROBOKASSA_PASS1_TEST` = `<PASS1_TEST>`
   - `ROBOKASSA_PASS2_TEST` = `<PASS2_TEST>`
   - `WHOP_API_KEY` = `<YOUR_WHOP_API_KEY>`
   - `WHOP_CLIENT_ID` = `<YOUR_WHOP_CLIENT_ID>`
   - `WHOP_CLIENT_SECRET` = *(не требуется в режиме Public, можно удалить)*
   - `WHOP_REDIRECT_URI` = `https://semyon-lyamichev.vercel.app/api/auth/whop-callback` (Public OAuth, PKCE используется, без client_secret)
   - **Новый эндпоинт** `api/auth/whop-login.ts` генерирует `code_verifier`, сохраняет его в cookie `whop_code_verifier` и редиректит пользователя на Whop с `code_challenge` (PKCE).
2. **Задеплоить проект:** Отправить текущие изменения в репозиторий и дождаться автоматического деплоя на Vercel.
3. **Провести тестовый платеж:** Пройти весь цикл от сайта до Whop (авторизация) и Robokassa (тестовая оплата курса), чтобы убедиться, что Membership успешно выдается и бот продолжает корректно получать свои вебхуки.
