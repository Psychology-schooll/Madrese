# روانلاین | Ravanlain

زیست‌بوم دیجیتال خودشناسی، آموزش روان‌شناختی و خدمات تخصصی.

## تصمیم‌های نسخه نخست
- بازار هدف: ایران
- دامنه‌ها: `.ir` و `.com`
- توسعه موازی وب و موبایل با API و پایگاه داده مشترک
- وب: Next.js / موبایل: Expo React Native / API: NestJS / DB: PostgreSQL

## ساختار
- `apps/web`: وب‌اپ
- `apps/mobile`: اپ Android و iOS
- `apps/api`: API مشترک
- `packages/contracts`: قراردادهای مشترک
- `packages/database`: مدل داده و مهاجرت‌ها

## اجرای محلی
نیازمندی‌ها: Node.js 20.11+، pnpm 9+ و Docker.

1. `cp .env.example .env`
2. `docker compose up -d`
3. `pnpm install`
4. `pnpm dev`

وب: http://localhost:3000  
API health: http://localhost:4000/api/health

این مخزن در حال توسعه است و هنوز برای استفاده بالینی یا نگهداری اطلاعات واقعی مراجعان آماده نیست.
