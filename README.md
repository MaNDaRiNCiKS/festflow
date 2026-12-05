# FestFlow — квитки на фестивалі України та Європи

Курсовий проєкт: каталог реальних фестивалів (сезон 2027), купівля квитків з вибором місць на схемі, QR-квитки, особистий розклад виступів і кабінет організатора.

> Оплата **імітується**, гроші не списуються. Дати 2027 року й лайнапи орієнтовні. Фото — тематичні з Unsplash, не офіційні фото фестивалів.

**Стек:** React 18 · Vite · TypeScript · Tailwind · shadcn/ui · MagicUI · lucide-react · Convex (бекенд і БД) · Clerk (акаунти) · Vitest + convex-test · Playwright

## Можливості

- **Каталог:** 14 фестивалів (6 українських, 8 європейських), фільтри, пошук за артистом, містом або країною.
- **Купівля:** SVG-схема майданчика. Fan Zone і General продаються без місць, VIP-трибуна й Lounge мають конкретні ряд і місце. Обране місце тримається за покупцем 10 хвилин; інші бачать його жовтим наживо. Далі демо-оплата, конфеті і QR-квиток у профілі.
- **Захист від подвійного продажу:** мутації Convex виконуються транзакційно, ціни рахує сервер, а не браузер.
- **Профіль:** квитки з QR, скасування з поверненням місць у продаж, обране, тема (світла, темна чи системна), дані профілю.
- **Мій розклад:** виступи за днями та сценами, позначка накладок у часі.
- **Адмінка** (роль `admin`): графіки продажів, створення фестивалів, перемикачі trending/featured, сканер QR на вході.
- **Адаптивність:** закріплена кнопка «Купити» на телефоні, вікно купівлі на весь екран.

## Запуск

Потрібен **Node.js 22+**, бо Convex його вимагає.

```bash
npm install
npm run dev:backend   # перший раз: створить проєкт Convex і запише .env.local
npm run seed          # заповнить базу фестивалями (в іншому терміналі)
npm run dev           # http://localhost:5173
```


### Clerk

1. Створіть застосунок на dashboard.clerk.com і впишіть `VITE_CLERK_PUBLISHABLE_KEY` у `.env.local`.
2. **Configure → JWT Templates → New → Convex**. Назва шаблону має бути `convex`. Додайте claim:
   ```json
   { "role": "{{user.public_metadata.role}}" }
   ```
3. Вкажіть Convex адресу Issuer з шаблону:
   ```bash
   npx convex env set CLERK_JWT_ISSUER_DOMAIN https://<your-app>.clerk.accounts.dev
   ```
4. **Адмін:** у Clerk → Users → ваш користувач → Public metadata: `{ "role": "admin" }`.

Без ключа Clerk сайт теж працює: каталог і сторінки фестивалів відкриваються, а вхід і купівля вимкнені.

## Тести

```bash
npm test           # бекенд (convex-test): бронь місць, таймер, оплата, скасування, check-in, права
npm run test:e2e   # Playwright, десктоп + Pixel 7 (потрібен запущений backend)
```

Наскрізний тест повної купівлі запускається, лише коли задані `CLERK_SECRET_KEY`, `E2E_CLERK_USER_EMAIL` і `E2E_CLERK_USER_PASSWORD` (див. `.env.example`).

## Структура

```
convex/            бекенд: schema, festivals, seats (бронь), orders (оплата/квитки/check-in), favorites, schedule, users
convex/shared/     чиста логіка, спільна з фронтендом (місця, накладки розкладу)
convex/data/       дані фестивалів для seed
src/components/    UI; booking/SeatMap — схема майданчика; ui/ — shadcn + MagicUI
src/pages/         Home, Catalog, FestivalDetail, Profile, Admin
e2e/               Playwright
```
