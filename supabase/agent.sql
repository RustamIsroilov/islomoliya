-- =============================================
-- islomoliya.uz — AI Agent jadvallari
-- Supabase Dashboard > SQL Editor > Run (bir marta)
-- schema.sql dan KEYIN ishga tushiriladi.
-- =============================================

-- ─────────────────────────────────────────────
-- 1. AGENT MANBALARI (kuzatiladigan saytlar va Telegram kanallar)
-- ─────────────────────────────────────────────
create table if not exists agent_sources (
  id              uuid primary key default uuid_generate_v4(),
  name            text not null,
  type            text not null check (type in ('sayt','telegram')),
  -- sayt uchun: to'liq URL (https://...), telegram uchun: kanal username yoki t.me havolasi
  url             text not null unique,
  is_active       boolean not null default true,
  last_checked_at timestamptz,
  -- oxirgi yig'ish natijasi: 'ok: N ta taklif' yoki xato matni
  last_status     text,
  created_at      timestamptz not null default now()
);

-- ─────────────────────────────────────────────
-- 2. AGENT TAKLIFLARI (AI topgan, admin tasdig'ini kutayotgan ma'lumotlar)
-- ─────────────────────────────────────────────
create table if not exists agent_items (
  id           uuid primary key default uuid_generate_v4(),
  source_id    uuid references agent_sources(id) on delete set null,
  -- ma'lumot topilgan aniq sahifa/post havolasi
  source_url   text,
  kind         text not null check (kind in ('yangi_mahsulot','mahsulot_yangilash','yangi_institut','malumot')),
  title_uz     text not null,
  summary_uz   text not null,
  -- tasdiqlanganda bazaga qanday o'zgarish kiritilishi (JSON):
  --   yangi_mahsulot     → { institution_name, institution_type?, product: {...} }
  --   mahsulot_yangilash → { product_id, product_name, institution_name, changes: {...}, current: {...} }
  --   yangi_institut     → { institution: { name_uz, type, website?, phone? } }
  --   malumot            → {} (bazaga yozilmaydi, faqat ma'lumot uchun)
  payload      jsonb not null default '{}'::jsonb,
  -- bir xil taklif qayta-qayta tushmasligi uchun barmoq izi
  dedupe_hash  text not null unique,
  status       text not null default 'pending' check (status in ('pending','approved','rejected')),
  reviewed_at  timestamptz,
  -- tasdiqlashda xatolik bo'lsa sababi shu yerda ko'rinadi
  apply_error  text,
  created_at   timestamptz not null default now()
);

create index if not exists idx_agent_items_status  on agent_items(status);
create index if not exists idx_agent_items_created on agent_items(created_at desc);

-- ─────────────────────────────────────────────
-- 3. ROW LEVEL SECURITY — faqat service_role
-- (public policy yo'q: anon kalit bilan o'qib ham, yozib ham bo'lmaydi)
-- ─────────────────────────────────────────────
alter table agent_sources enable row level security;
alter table agent_items   enable row level security;

-- ─────────────────────────────────────────────
-- 4. BOSHLANG'ICH MANBA
-- ─────────────────────────────────────────────
insert into agent_sources (name, type, url) values
  ('Apex Moliya', 'sayt', 'https://apexmoliya.uz/uz/')
on conflict (url) do nothing;
