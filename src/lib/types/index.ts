export type InstitutionType = 'bank' | 'mfo' | 'lizinq' | 'konsalting' | 'boshqa'

/**
 * Islom moliya instrumentlari — to'liq tasnif (src/lib/instruments.ts dagi
 * 6 guruh bilan mos). Yangi tur qo'shilsa shu yerga ham, schema.sql dagi
 * contract_type CHECK ga ham qo'shilishi kerak.
 */
export type ContractType =
  // Sheriklikka asoslangan
  | 'musharaka'
  | 'kamayuvchi_musharaka'
  | 'mudarabah'
  // Savdo va aktivga asoslangan
  | 'murabaha'
  | 'salam'
  | 'istisna'
  | 'musavama'
  | 'tavarruq'
  // Xizmat ko'rsatish va agentlik
  | 'vakola'
  | 'kafola'
  | 'havola'
  | 'juala'
  // Ijtimoiy va xayriya
  | 'qard_hasan'
  | 'zakot'
  | 'vaqf'
  | 'sadaqa'
  // Kapital bozori va himoya
  | 'sukuk'
  | 'takaful'
  // Ijaraga asoslangan
  | 'ijarah'
  | 'ijara_muntahiya'
export type ProductCategory = 'uy' | 'mashina' | 'biznes' | 'depozit' | 'boshqa'
export type Currency = 'UZS' | 'USD'
export type ClientTarget = 'jismoniy' | 'yuridik' | 'ikkalasi'
export type LeadStatus = 'new' | 'sent' | 'converted' | 'rejected'
export type B2BPlan = 'starter' | 'pro' | 'premium'
export type OrgType = 'bank' | 'mfo' | 'lizinq' | 'audit' | 'boshqa'

export interface Institution {
  id: string
  name_uz: string
  type: InstitutionType
  logo_url?: string
  website?: string
  phone?: string
  license_number?: string
  is_active: boolean
  is_featured: boolean
  created_at: string
}

export interface Product {
  id: string
  institution_id: string
  institution?: Institution
  name_uz: string
  category: ProductCategory
  contract_type: ContractType
  min_amount: number
  max_amount: number
  profit_rate_min: number
  profit_rate_max: number
  term_min_months: number
  term_max_months: number
  currency: Currency
  target_client: ClientTarget
  description_uz?: string
  is_active: boolean
  updated_at: string
}

export interface Instrument {
  slug: ContractType
  group_slug: string
  name_uz: string
  short_uz: string
  sort_order: number
  updated_at: string
}

export interface Article {
  id: string
  slug: string
  title_uz: string
  tag?: string
  content_uz: string
  is_published: boolean
  created_at: string
  updated_at: string
}

export interface Lead {
  id: string
  product_id: string
  institution_id: string
  client_type: 'jismoniy' | 'yuridik'
  full_name: string
  phone: string
  email?: string
  company_name?: string
  inn?: string
  amount_requested?: number
  status: LeadStatus
  utm_source?: string
  created_at: string
}

export interface ContactMessage {
  id: string
  name: string
  email: string
  message: string
  created_at: string
}

export interface B2BLead {
  id: string
  company_name: string
  email: string
  phone?: string
  org_type: OrgType
  plan?: string
  created_at: string
}

// ── AI Agent ──────────────────────────────────

export type AgentSourceType = 'sayt' | 'telegram'
export type AgentItemKind = 'yangi_mahsulot' | 'mahsulot_yangilash' | 'yangi_institut' | 'malumot'
export type AgentItemStatus = 'pending' | 'approved' | 'rejected'

export interface AgentSource {
  id: string
  name: string
  type: AgentSourceType
  url: string
  is_active: boolean
  last_checked_at?: string
  last_status?: string
  created_at: string
}

/** Mahsulotning agent taklif qila oladigan maydonlari */
export interface AgentProductFields {
  name_uz?: string
  category?: ProductCategory
  contract_type?: ContractType
  min_amount?: number
  max_amount?: number
  profit_rate_min?: number
  profit_rate_max?: number
  term_min_months?: number
  term_max_months?: number
  currency?: Currency
  target_client?: ClientTarget
  description_uz?: string
}

export interface AgentItemPayload {
  // yangi_mahsulot
  institution_name?: string
  institution_type?: InstitutionType
  product?: AgentProductFields
  // mahsulot_yangilash
  product_id?: string
  product_name?: string
  changes?: AgentProductFields
  current?: AgentProductFields
  // yangi_institut
  institution?: {
    name_uz: string
    type: InstitutionType
    website?: string
    phone?: string
  }
}

export interface AgentItem {
  id: string
  source_id?: string
  source?: { name: string }
  source_url?: string
  kind: AgentItemKind
  title_uz: string
  summary_uz: string
  payload: AgentItemPayload
  dedupe_hash: string
  status: AgentItemStatus
  reviewed_at?: string
  apply_error?: string
  created_at: string
}

export interface B2BSubscriber {
  id: string
  company_name: string
  contact_email: string
  contact_phone?: string
  org_type: OrgType
  plan: B2BPlan
  price_usd: number
  api_key: string
  api_requests_limit: number
  requests_used: number
  usage_reset_at: string
  is_active: boolean
  start_date: string
  end_date?: string
}
