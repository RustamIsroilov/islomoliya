-- =============================================
-- islomoliya.uz — Supabase Database Schema
-- Supabase Dashboard > SQL Editor > Run
-- =============================================

-- Extensions
create extension if not exists "uuid-ossp";

-- ─────────────────────────────────────────────
-- 1. INSTITUTIONS
-- ─────────────────────────────────────────────
create table if not exists institutions (
  id              uuid primary key default uuid_generate_v4(),
  name_uz         text not null,
  name_ru         text not null,
  type            text not null check (type in ('bank','mfo','lizinq','konsalting','boshqa')),
  logo_url        text,
  website         text,
  phone           text,
  license_number  text,
  is_active       boolean not null default true,
  is_featured     boolean not null default false,
  created_at      timestamptz not null default now()
);

-- ─────────────────────────────────────────────
-- 2. PRODUCTS
-- ─────────────────────────────────────────────
create table if not exists products (
  id                  uuid primary key default uuid_generate_v4(),
  institution_id      uuid not null references institutions(id) on delete cascade,
  name_uz             text not null,
  name_ru             text not null,
  category            text not null check (category in ('uy','mashina','biznes','depozit','boshqa')),
  contract_type       text not null check (contract_type in (
                        'musharaka','kamayuvchi_musharaka','mudarabah',
                        'murabaha','salam','istisna','musavama','tavarruq',
                        'vakola','kafola','havola','juala',
                        'qard_hasan','zakot','vaqf','sadaqa',
                        'sukuk','takaful',
                        'ijarah','ijara_muntahiya')),
  min_amount          bigint not null,
  max_amount          bigint not null,
  profit_rate_min     numeric(5,2) not null,
  profit_rate_max     numeric(5,2) not null,
  term_min_months     int not null,
  term_max_months     int not null,
  currency            text not null default 'UZS' check (currency in ('UZS','USD')),
  target_client       text not null check (target_client in ('jismoniy','yuridik','ikkalasi')),
  description_uz      text,
  description_ru      text,
  requirements_uz     text,
  is_active           boolean not null default true,
  updated_at          timestamptz not null default now()
);

create index if not exists idx_products_institution on products(institution_id);
create index if not exists idx_products_category    on products(category);
create index if not exists idx_products_contract    on products(contract_type);
create index if not exists idx_products_active      on products(is_active);

-- auto-update updated_at
create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin new.updated_at = now(); return new; end;
$$;

create trigger products_updated_at
  before update on products
  for each row execute function set_updated_at();

-- ─────────────────────────────────────────────
-- 3. LEADS
-- ─────────────────────────────────────────────
create table if not exists leads (
  id               uuid primary key default uuid_generate_v4(),
  product_id       uuid not null references products(id),
  institution_id   uuid not null references institutions(id),
  client_type      text not null check (client_type in ('jismoniy','yuridik')),
  full_name        text not null,
  phone            text not null,
  email            text,
  company_name     text,
  inn              text,
  amount_requested bigint,
  status           text not null default 'new' check (status in ('new','sent','converted','rejected')),
  utm_source       text,
  notes            text,
  created_at       timestamptz not null default now()
);

create index if not exists idx_leads_status     on leads(status);
create index if not exists idx_leads_created_at on leads(created_at desc);

-- ─────────────────────────────────────────────
-- 4. B2B SUBSCRIBERS
-- ─────────────────────────────────────────────
create table if not exists b2b_subscribers (
  id                    uuid primary key default uuid_generate_v4(),
  company_name          text not null,
  contact_email         text not null unique,
  contact_phone         text,
  org_type              text not null check (org_type in ('bank','mfo','lizinq','audit','boshqa')),
  plan                  text not null check (plan in ('starter','pro','premium')),
  price_usd             numeric(10,2) not null,
  api_key               text not null unique default encode(gen_random_bytes(32), 'hex'),
  api_requests_limit    int not null default 1000,
  is_active             boolean not null default true,
  start_date            date not null default current_date,
  end_date              date,
  created_at            timestamptz not null default now()
);

-- ─────────────────────────────────────────────
-- 4b. CONTACT MESSAGES (Aloqa forma)
-- ─────────────────────────────────────────────
create table if not exists contact_messages (
  id          uuid primary key default uuid_generate_v4(),
  name        text not null,
  email       text not null,
  message     text not null,
  created_at  timestamptz not null default now()
);

-- ─────────────────────────────────────────────
-- 4c. B2B LEADS (B2B so'rov forma)
-- ─────────────────────────────────────────────
create table if not exists b2b_leads (
  id            uuid primary key default uuid_generate_v4(),
  company_name  text not null,
  email         text not null,
  phone         text,
  org_type      text not null check (org_type in ('bank','mfo','lizinq','audit','boshqa')),
  plan          text,
  created_at    timestamptz not null default now()
);

-- ─────────────────────────────────────────────
-- 5. ROW LEVEL SECURITY
-- ─────────────────────────────────────────────

-- institutions: hamma o'qiy oladi, faqat service_role yoza oladi
alter table institutions enable row level security;
create policy "institutions_public_read"  on institutions for select using (is_active = true);

-- products: hamma o'qiy oladi, faqat service_role yoza oladi
alter table products enable row level security;
create policy "products_public_read"  on products for select using (is_active = true);

-- leads: faqat insert (ariza berish), o'qish yo'q
alter table leads enable row level security;
create policy "leads_public_insert" on leads for insert with check (true);

-- contact_messages: faqat insert (Aloqa forma), o'qish yo'q
alter table contact_messages enable row level security;
create policy "contact_messages_public_insert" on contact_messages for insert with check (true);

-- b2b_leads: faqat insert (B2B so'rov forma), o'qish yo'q
alter table b2b_leads enable row level security;
create policy "b2b_leads_public_insert" on b2b_leads for insert with check (true);

-- b2b_subscribers: faqat service_role
alter table b2b_subscribers enable row level security;

-- ─────────────────────────────────────────────
-- 6. SEED DATA
-- ─────────────────────────────────────────────
insert into institutions (id, name_uz, name_ru, type, website, is_active, is_featured) values
  ('a1000000-0000-0000-0000-000000000001', 'Ipak Yo''li Bank', 'Ипак Йули Банк', 'bank', 'https://ipakyulibank.uz', true, true),
  ('a1000000-0000-0000-0000-000000000002', 'Agrobank', 'Агробанк', 'bank', 'https://agrobank.uz', true, true),
  ('a1000000-0000-0000-0000-000000000003', 'Hamkorbank', 'Хамкорбанк', 'bank', 'https://hamkorbank.uz', true, false),
  ('a1000000-0000-0000-0000-000000000004', 'Anor MFO', 'Анор МФО', 'mfo', null, true, false)
on conflict (id) do nothing;

insert into products (institution_id, name_uz, name_ru, category, contract_type, min_amount, max_amount, profit_rate_min, profit_rate_max, term_min_months, term_max_months, currency, target_client, description_uz) values
  ('a1000000-0000-0000-0000-000000000001', 'Murabaha — Uy xaridi', 'Мурабаха — Покупка жилья', 'uy', 'murabaha', 50000000, 1500000000, 18, 24, 12, 120, 'UZS', 'jismoniy',
   'Uy-joy xaridi uchun murabaha asosida moliyalashtirish. Bank kerakli mulkni sotib olib, sizga bo''lib-bo''lib to''lash sharti bilan beradi.'),
  ('a1000000-0000-0000-0000-000000000001', 'Ijarah — Avtomobil', 'Иджара — Автомобиль', 'mashina', 'ijarah', 30000000, 500000000, 20, 26, 12, 60, 'UZS', 'ikkalasi',
   'Avtomobil sotib olish uchun ijarah asosida moliyalashtirish.'),
  ('a1000000-0000-0000-0000-000000000002', 'Murabaha — Biznes', 'Мурабаха — Бизнес', 'biznes', 'murabaha', 100000000, 5000000000, 19, 25, 6, 60, 'UZS', 'yuridik',
   'Kichik va o''rta biznesni moliyalashtirish uchun murabaha shartnomasi.'),
  ('a1000000-0000-0000-0000-000000000002', 'Ijarah — Ko''chmas mulk', 'Иджара — Недвижимость', 'biznes', 'ijarah', 200000000, 10000000000, 21, 27, 12, 84, 'UZS', 'yuridik',
   'Tijorat ko''chmas mulki uchun ijarah asosida uzoq muddatli moliyalashtirish.'),
  ('a1000000-0000-0000-0000-000000000003', 'Mudarabah — Depozit', 'Мударабах — Депозит', 'depozit', 'mudarabah', 5000000, 999999999, 15, 22, 3, 36, 'UZS', 'ikkalasi',
   'Foyda va zararni taqsimlash asosidagi islomiy depozit.'),
  ('a1000000-0000-0000-0000-000000000004', 'Murabaha — Mikro biznes', 'Мурабаха — Микробизнес', 'biznes', 'murabaha', 5000000, 100000000, 22, 30, 3, 24, 'UZS', 'jismoniy',
   'Mikro tadbirkorlar uchun kichik murabaha moliyalashtirish.')
;
