# Serverga joylashtirish (VPS + GitHub Actions)

Server (95.46.96.231), domen va SSL allaqachon sozlangan. Build endi
**GitHub'ning o'z serverida** (RAM cheklovisiz) bajariladi — VPS'ga faqat
tayyor natija (`standalone` bundle) yuboriladi, u yerda `npm install`/`build`
umuman ishlamaydi. Shu sababli kichik (1GB RAM) VPS'da build paytida
"out of memory" bo'lish xavfi yo'q.

## GitHub Secrets

Repo → **Settings → Secrets and variables → Actions → New repository secret**
orqali quyidagilarni qo'shing:

| Nomi | Qiymati |
|---|---|
| `SSH_HOST` | `95.46.96.231` |
| `SSH_PASSWORD` | serverning root paroli |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase loyihasi URL'i (hozircha bo'sh qoldirish mumkin) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase anon key (hozircha bo'sh qoldirish mumkin) |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase service role key (hozircha bo'sh qoldirish mumkin) |
| `ADMIN_SECRET_TOKEN` | admin panel paroli |
| `TELEGRAM_BOT_TOKEN` | ixtiyoriy — lead xabarnomasi uchun |
| `TELEGRAM_CHAT_ID` | ixtiyoriy — lead xabarnomasi uchun |

`NEXT_PUBLIC_SUPABASE_*` secretlar bo'sh bo'lsa ham deploy ishlayveradi —
sayt shunchaki demo ma'lumotlar bilan ko'rinadi (Supabase ulanmaguncha).

## Doimiy deploy

Shundan keyin `main` branch'ga har bir `git push` avtomatik ravishda
**Deploy** workflow'ni ishga tushiradi: GitHub'ning o'zida build qiladi,
tayyor natijani serverga yuboradi, PM2 orqali qayta ishga tushiradi.
Qo'lda ishga tushirish uchun: **Actions** tab → **Deploy** → **Run workflow**.
