This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Supabase'ga ulanish

`.env` fayli yo'q bo'lsa sayt `src/lib/demo-data.ts` dagi namunaviy ma'lumotlar bilan ishlaydi. Real ma'lumotlar bilan ishga tushirish uchun:

1. [supabase.com](https://supabase.com)'da yangi loyiha yarating.
2. Supabase Dashboard > SQL Editor'da `supabase/schema.sql` faylining butun mazmunini ishga tushiring (jadvallar, RLS siyosatlari va namunaviy institut/mahsulotlarni yaratadi).
3. Dashboard > Project Settings > API sahifasidan quyidagilarni oling: Project URL, `anon` kalit, `service_role` kaliti.
4. `.env.example`'ni `.env.local`'ga nusxalab, qadriyatlarni to'ldiring:
   ```bash
   cp .env.example .env.local
   ```
   `ADMIN_SECRET_TOKEN` uchun kuchli, tasodifiy qiymat generatsiya qiling: `openssl rand -hex 32`.
5. Deploy qilishda (masalan Vercel) xuddi shu 4 ta o'zgaruvchini hosting muhitida sozlang — `vercel.json`da ular allaqachon ro'yxatga olingan.
6. `/admin-login` sahifasida `ADMIN_SECRET_TOKEN` qiymati bilan kirib, Institutlar/Mahsulotlar bo'limlaridan real ma'lumot kiritishni boshlang.

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
