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
  requests_used         int not null default 0,
  usage_reset_at        date not null default current_date,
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
-- 4d. INSTRUMENTS (Instrumentlar sahifasi kontenti)
-- ─────────────────────────────────────────────
create table if not exists instruments (
  slug        text primary key check (slug in (
                'musharaka','kamayuvchi_musharaka','mudarabah',
                'murabaha','salam','istisna','musavama','tavarruq',
                'vakola','kafola','havola','juala',
                'qard_hasan','zakot','vaqf','sadaqa',
                'sukuk','takaful',
                'ijarah','ijara_muntahiya')),
  group_slug  text not null,
  name_uz     text not null,
  short_uz    text not null,
  sort_order  int not null default 0,
  updated_at  timestamptz not null default now()
);

create trigger instruments_updated_at
  before update on instruments
  for each row execute function set_updated_at();

-- ─────────────────────────────────────────────
-- 4e. ARTICLES (Maqolalar)
-- ─────────────────────────────────────────────
create table if not exists articles (
  id            uuid primary key default uuid_generate_v4(),
  slug          text not null unique,
  title_uz      text not null,
  tag           text,
  content_uz    text not null,
  is_published  boolean not null default true,
  created_at    timestamptz not null default now(),
  updated_at    timestamptz not null default now()
);

create index if not exists idx_articles_published on articles(is_published);

create trigger articles_updated_at
  before update on articles
  for each row execute function set_updated_at();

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

-- instruments: hamma o'qiy oladi, faqat service_role yoza oladi
alter table instruments enable row level security;
create policy "instruments_public_read" on instruments for select using (true);

-- articles: hamma o'qiy oladi (faqat e'lon qilinganlar), faqat service_role yoza oladi
alter table articles enable row level security;
create policy "articles_public_read" on articles for select using (is_published = true);

-- ─────────────────────────────────────────────
-- 6. SEED DATA
-- ─────────────────────────────────────────────
insert into institutions (id, name_uz, type, website, is_active, is_featured) values
  ('a1000000-0000-0000-0000-000000000001', 'Ipak Yo''li Bank', 'bank', 'https://ipakyulibank.uz', true, true),
  ('a1000000-0000-0000-0000-000000000002', 'Agrobank', 'bank', 'https://agrobank.uz', true, true),
  ('a1000000-0000-0000-0000-000000000003', 'Hamkorbank', 'bank', 'https://hamkorbank.uz', true, false),
  ('a1000000-0000-0000-0000-000000000004', 'Anor MFO', 'mfo', null, true, false)
on conflict (id) do nothing;

insert into products (institution_id, name_uz, category, contract_type, min_amount, max_amount, profit_rate_min, profit_rate_max, term_min_months, term_max_months, currency, target_client, description_uz) values
  ('a1000000-0000-0000-0000-000000000001', 'Murabaha — Uy xaridi', 'uy', 'murabaha', 50000000, 1500000000, 18, 24, 12, 120, 'UZS', 'jismoniy',
   'Uy-joy xaridi uchun murabaha asosida moliyalashtirish. Bank kerakli mulkni sotib olib, sizga bo''lib-bo''lib to''lash sharti bilan beradi.'),
  ('a1000000-0000-0000-0000-000000000001', 'Ijarah — Avtomobil', 'mashina', 'ijarah', 30000000, 500000000, 20, 26, 12, 60, 'UZS', 'ikkalasi',
   'Avtomobil sotib olish uchun ijarah asosida moliyalashtirish.'),
  ('a1000000-0000-0000-0000-000000000002', 'Murabaha — Biznes', 'biznes', 'murabaha', 100000000, 5000000000, 19, 25, 6, 60, 'UZS', 'yuridik',
   'Kichik va o''rta biznesni moliyalashtirish uchun murabaha shartnomasi.'),
  ('a1000000-0000-0000-0000-000000000002', 'Ijarah — Ko''chmas mulk', 'biznes', 'ijarah', 200000000, 10000000000, 21, 27, 12, 84, 'UZS', 'yuridik',
   'Tijorat ko''chmas mulki uchun ijarah asosida uzoq muddatli moliyalashtirish.'),
  ('a1000000-0000-0000-0000-000000000003', 'Mudarabah — Depozit', 'depozit', 'mudarabah', 5000000, 999999999, 15, 22, 3, 36, 'UZS', 'ikkalasi',
   'Foyda va zararni taqsimlash asosidagi islomiy depozit.'),
  ('a1000000-0000-0000-0000-000000000004', 'Murabaha — Mikro biznes', 'biznes', 'murabaha', 5000000, 100000000, 22, 30, 3, 24, 'UZS', 'jismoniy',
   'Mikro tadbirkorlar uchun kichik murabaha moliyalashtirish.')
;

insert into instruments (slug, group_slug, name_uz, short_uz, sort_order) values
  ('musharaka', 'sheriklik', 'Musharaka', 'Ikki yoki undan ortiq tomon kapital qo''shadi; foyda va zarar ulush asosida taqsimlanadi.', 1),
  ('kamayuvchi_musharaka', 'sheriklik', 'Kamayuvchi musharaka', 'Bank ulushi asta-sekin mijozga sotiladi; oxirida mulk to''liq mijozniki bo''ladi.', 2),
  ('mudarabah', 'sheriklik', 'Mudaraba', 'Bir tomon kapital, ikkinchisi mehnat/boshqaruv beradi; foyda kelishilgan nisbatda.', 3),
  ('murabaha', 'savdo', 'Murabaha', 'Bank aktivni sotib olib, foyda qo''shilgan narxda bo''lib-bo''lib sotadi.', 4),
  ('salam', 'savdo', 'Salam', 'Tovar narxi oldindan to''lanadi, yetkazib berish keyin amalga oshiriladi.', 5),
  ('istisna', 'savdo', 'Istisno', 'Buyurtma asosida ishlab chiqarish yoki qurilishni bosqichma-bosqich moliyalash.', 6),
  ('musavama', 'savdo', 'Musavama', 'Tannarxi oshkor qilinmagan oddiy oldi-sotdi shartnomasi.', 7),
  ('tavarruq', 'savdo', 'Tavarruq', 'Likvidlik olish uchun aktivni sotib olib, uchinchi shaxsga qayta sotish.', 8),
  ('vakola', 'xizmat', 'Vakola', 'Vakillik — bank mijoz nomidan kelishilgan haq evaziga ish bajaradi.', 9),
  ('kafola', 'xizmat', 'Kafola', 'Kafillik — uchinchi tomon majburiyat bajarilishiga kafolat beradi.', 10),
  ('havola', 'xizmat', 'Havola', 'Qarz yoki pul o''tkazmasini bir shaxsdan boshqasiga o''tkazish.', 11),
  ('juala', 'xizmat', 'Ju''ala', 'Ma''lum natija uchun mukofot (komissiya) to''lash shartnomasi.', 12),
  ('qard_hasan', 'ijtimoiy', 'Qarzul hasan', 'Foizsiz, savob niyatidagi qarz; faqat asosiy summa qaytariladi.', 13),
  ('zakot', 'ijtimoiy', 'Zakot', 'Boylikning shariat belgilagan ulushini muhtojlarga berish (farz).', 14),
  ('vaqf', 'ijtimoiy', 'Vaqf', 'Mol-mulkni doimiy xayriya maqsadida vaqf qilish.', 15),
  ('sadaqa', 'ijtimoiy', 'Sadaqa', 'Ixtiyoriy xayriya ehsoni.', 16),
  ('sukuk', 'kapital', 'Sukuk', 'Islomiy obligatsiya — real aktivga asoslangan investitsiya guvohnomasi.', 17),
  ('takaful', 'kapital', 'Takaful', 'Islomiy sug''urta — a''zolarning o''zaro yordam jamg''armasi.', 18),
  ('ijarah', 'ijara', 'Ijara', 'Aktivdan foydalanish huquqini ijaraga berish (lizing).', 19),
  ('ijara_muntahiya', 'ijara', 'Ijara muntahiya bittamlik', 'Ijara muddati tugagach aktiv mijoz mulkiga o''tadigan lizing.', 20)
on conflict (slug) do nothing;

insert into articles (slug, title_uz, tag, content_uz, is_published) values
  ('islom-moliya-nima', 'Islom moliyasi nima va u oddiy bankdan qanday farq qiladi?', 'Asoslar',
   'Islom moliyasi — shariat (islom huquqi) qoidalariga asoslangan moliyaviy tizim. Asosiy farq: an''anaviy bankda pul o''ziga pul topadi (riba/foiz), islom moliyasida esa haqiqiy tovar yoki xizmat ayirboshlovi bo''ladi.', true),
  ('murabaha-qanday-ishlaydi', 'Murabaha shartnomasi: uy xaridi uchun qanday ishlaydi?', 'Murabaha',
   'Murabaha shartnomasida bank kerakli mulkni sotib oladi, so''ng uni belgilangan foyda marjasi bilan mijozga bo''lib-bo''lib to''lash sharti bilan sotadi.', true),
  ('ijarah-vs-ipoteka', 'Ijarah va an''anaviy ipoteka: qaysi biri foydali?', 'Ijarah',
   'Ijarah — aktivdan foydalanish huquqini ijaraga berish. An''anaviy ipotekadan farqli o''laroq, mulk egaligi ijara muddati davomida bankda qoladi.', true)
on conflict (slug) do nothing;
