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
   - `ROBOKASSA_PASS1_TEST` = `a2C9pFWSqOVi8sw6g0gs`
   - `ROBOKASSA_PASS2_TEST` = `f1sb2hok28mKYvqPCcq7`
   - `WHOP_API_KEY` = `apik_YKmzV4Z9U0oQ4_A2043340_C_ef15d07b8c8f3d5cd9a514e1180673645b374e8857c481dc75400e4c46d9c6`
   - `WHOP_CLIENT_ID` = `app_FupPWLlUHWumY5`
   - `WHOP_CLIENT_SECRET` = `apik_YKmzV4Z9U0oQ4_A2043340_C_ef15d07b8c8f3d5cd9a514e1180673645b374e8857c481dc75400e4c46d9c6`
   - `WHOP_PRODUCT_ID` = `prod_1buEGd7cpkd0z`
   - `BOT_WEBHOOK_URL` = `https://semyon-web-dev-bot.vercel.app/api/webhook` (или другой точный адрес вашего хука для бота).
2. **Задеплоить проект:** Отправить текущие изменения в репозиторий и дождаться автоматического деплоя на Vercel.
3. **Провести тестовый платеж:** Пройти весь цикл от сайта до Whop (авторизация) и Robokassa (тестовая оплата курса), чтобы убедиться, что Membership успешно выдается и бот продолжает корректно получать свои вебхуки.
