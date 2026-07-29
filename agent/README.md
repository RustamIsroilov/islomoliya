# AI Agent — avtomatik ma'lumot yig'uvchi

Har kuni belgilangan manbalarni (saytlar va Telegram kanallar) tekshirib,
islom moliyasi bozoriga oid yangi ma'lumotlarni topadi va ularni **admin
tasdig'iga** tayyorlab qo'yadi. Admin tasdiqlamaguncha saytga hech narsa
chiqmaydi.

```
GitHub Actions (har kuni 07:00 Toshkent)
        │
        ▼
agent/collect.ts ──► manbalarni o'qiydi (sayt HTML / t.me/s/kanal)
        │
        ▼
Claude API ──► bozor ma'lumotlarini ajratadi, hozirgi baza bilan solishtiradi
        │
        ▼
Supabase: agent_items (status = pending)
        │
        ▼
Admin: /admin/agent ──► Tasdiqlash → products/institutions jadvaliga yoziladi
                    └─► Rad etish → hech narsa o'zgarmaydi
```

## Bir martalik sozlash

1. **Baza jadvallari** — Supabase Dashboard → SQL Editor → `supabase/agent.sql`
   faylini ishga tushiring (bir marta). Boshlang'ich manba sifatida Apex Moliya
   avtomatik qo'shiladi.

2. **API kaliti** — [console.anthropic.com](https://console.anthropic.com) dan
   API kalit oling va repo'ga qo'shing:
   GitHub → Settings → Secrets and variables → Actions → New repository secret:

   | Nomi | Qiymati |
   |---|---|
   | `ANTHROPIC_API_KEY` | `sk-ant-...` |

   Qolgan kerakli secretlar (`NEXT_PUBLIC_SUPABASE_URL`,
   `SUPABASE_SERVICE_ROLE_KEY`, `TELEGRAM_BOT_TOKEN`, `TELEGRAM_CHAT_ID`)
   deploy uchun allaqachon qo'shilgan — qayta kiritish shart emas.

3. Tayyor. Keyingi kuni ertalab birinchi takliflar `/admin/agent` sahifasida
   paydo bo'ladi. Kutmasdan sinash uchun: GitHub → Actions → **AI Agent** →
   Run workflow.

## Manba qo'shish / boshqarish

Admin panel → **AI Agent** → **Manbalar** bo'limida:

- **Sayt**: to'liq URL kiriting (masalan `https://apexmoliya.uz/uz/`).
  Agent asosiy sahifa bilan birga mahsulot/yangilikka o'xshagan ichki
  sahifalarni ham o'qiydi.
- **Telegram**: `@kanal` yoki `t.me/kanal` ko'rinishida kiriting. Ochiq
  (public) kanallar API kalitsiz o'qiladi — kanalning oxirgi ~20 posti
  tekshiriladi. Yopiq kanallar o'qilmaydi.

Manbani vaqtincha to'xtatish uchun "Faol" belgisini bosing.

## Takliflar turlari

| Turi | Tasdiqlanganda nima bo'ladi |
|---|---|
| Yangi mahsulot | `products` jadvaliga qo'shiladi (tashkilot bazada bo'lmasa, avtomatik yaratiladi) |
| Mahsulot o'zgarishi | Bazadagi mahsulotning faqat o'zgargan maydonlari yangilanadi (eski → yangi qiymat ko'rsatiladi) |
| Yangi tashkilot | `institutions` jadvaliga qo'shiladi |
| Ma'lumot | Bazaga yozilmaydi — faqat xabardor bo'lish uchun |

Bir xil taklif qayta-qayta tushmaydi: har taklifning "barmoq izi"
(`dedupe_hash`) saqlanadi, rad etilgan taklif ham qayta ko'rinmaydi.

Yangi takliflar topilganda Telegram'ga xabarnoma boradi
(`TELEGRAM_BOT_TOKEN`/`TELEGRAM_CHAT_ID` sozlangan bo'lsa).

## Lokal ishga tushirish (test uchun)

```bash
NEXT_PUBLIC_SUPABASE_URL=... \
SUPABASE_SERVICE_ROLE_KEY=... \
ANTHROPIC_API_KEY=... \
npm run agent
```

## Model va xarajat

Standart model — `claude-haiku-4-5` (tez va arzon). Bitta manba uchun kunlik
xarajat taxminan $0.03–0.06, ya'ni 3–4 manba bilan oyiga ~$3–7 atrofida.
Modelni almashtirish uchun GitHub → Settings → Secrets and variables →
Actions → **Variables** bo'limida `AGENT_MODEL` o'zgaruvchisini qo'shing
(masalan `claude-sonnet-4-5` — aniqroq, lekin qimmatroq).

## Fayllar

| Fayl | Vazifasi |
|---|---|
| `agent/collect.ts` | Asosiy jarayon: manbalar → Claude → takliflar |
| `agent/fetchers.ts` | Sayt va Telegram sahifalarini o'qish/tozalash |
| `agent/claude.ts` | Anthropic API bilan ishlash (SDK'siz, retry bilan) |
| `.github/workflows/agent.yml` | Kunlik jadval (cron) va qo'lda ishga tushirish |
| `supabase/agent.sql` | `agent_sources` va `agent_items` jadvallari |
| `src/app/(admin)/admin/agent/` | Tasdiqlash sahifasi |
| `src/app/api/admin/agent/` | Admin API (takliflar, manbalar) |
