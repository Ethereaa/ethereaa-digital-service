export interface LicenseTier {
  id: string;
  code: string;
  durationId: string;
  durationEn: string;
  priceIdr: number;
  priceShortId: string;
  priceShortEn: string;
  subLabelId: string;
  subLabelEn: string;
  featured?: boolean;
  badgeId?: string;
  badgeEn?: string;
  featuresId: string[];
  featuresEn: string[];
}

export const SITE_CONFIG = {
  brandName: 'Ethereaa Digital Service',
  whatsappNumber: import.meta.env.VITE_WHATSAPP_NUMBER || '6285187034541',
  whatsappDisplay: import.meta.env.VITE_WHATSAPP_DISPLAY || '+62 851-8703-4541',
  qrisMerchantName: import.meta.env.VITE_QRIS_MERCHANT_NAME || 'Ethereaa Digital Service',
  qrisNmid: import.meta.env.VITE_QRIS_NMID || 'ID1026639950157',
  qrisImagePath: '/qris-etherea.jpg',
  usdtBep20Address:
    import.meta.env.VITE_USDT_BEP20_ADDRESS || '0x3c4e7acd305ade7d12aa998fee2707c952812399',
  fxApiUrl: import.meta.env.VITE_FX_API_URL || 'https://open.er-api.com/v6/latest/USD',
  fallbackIdrRate: 16800,
  fallbackMyrRate: 4.45,
} as const;

export function getWhatsAppUrl(prefillText?: string): string {
  const cleanNum = SITE_CONFIG.whatsappNumber.replace(/[^0-9]/g, '');
  const base = `https://wa.me/${cleanNum}`;
  if (!prefillText) return base;
  return `${base}?text=${encodeURIComponent(prefillText)}`;
}

export const LICENSE_TIERS: readonly LicenseTier[] = [
  {
    id: 'trial-7d',
    code: 'TRIAL_7D',
    durationId: '7 HARI',
    durationEn: '7 DAYS',
    priceIdr: 199000,
    priceShortId: 'Rp 199rb',
    priceShortEn: 'Rp 199K',
    subLabelId: 'Uji coba penuh 7 hari',
    subLabelEn: '7-day full evaluation',
    featuresId: [
      '1 Akun MT5 (Real / Demo)',
      'Akses penuh EHSS + EFM + EGB',
      'Preset 1-Klik COMBO 2 VPS',
      'Pendampingan setup via WhatsApp',
    ],
    featuresEn: [
      '1 MT5 Account (Real / Demo)',
      'Full access: EHSS + EFM + EGB',
      '1-Click COMBO 2 VPS Preset',
      'Guided WhatsApp onboarding',
    ],
  },
  {
    id: 'monthly',
    code: 'BULAN_1',
    durationId: '1 BULAN',
    durationEn: '1 MONTH',
    priceIdr: 499000,
    priceShortId: 'Rp 499rb',
    priceShortEn: 'Rp 499K',
    subLabelId: 'Fleksibel 30 hari penuh',
    subLabelEn: 'Flexible 30-day license',
    featuresId: [
      '1 Akun MT5 (Raw / Cent)',
      'Semua 3 mesin + preset .set teruji',
      'MQL5 USD News Shield aktif otomatis',
      'Support teknis langsung via WhatsApp',
    ],
    featuresEn: [
      '1 MT5 Account (Raw / Cent)',
      'All 3 engines + audited .set presets',
      'Built-in MQL5 USD News Shield',
      'Direct WhatsApp tech support',
    ],
  },
  {
    id: 'quarterly',
    code: 'QUARTER_3M',
    durationId: '3 BULAN',
    durationEn: '3 MONTHS',
    priceIdr: 999000,
    priceShortId: 'Rp 999rb',
    priceShortEn: 'Rp 999K',
    subLabelId: '≈ Rp 333rb / bulan · Hemat 33%',
    subLabelEn: '≈ Rp 333K / mo · Save 33%',
    featured: true,
    badgeId: 'PALING DIMINATI',
    badgeEn: 'MOST POPULAR',
    featuresId: [
      '1 Akun MT5 + gratis pindah akun 1×',
      'EHSS + EFM + EGB + COMBO 2 Live Preset',
      'Update rutin & optimalisasi preset gratis',
      'Review setup VPS & prioritas WhatsApp',
    ],
    featuresEn: [
      '1 MT5 Account + 1 free account transfer',
      'EHSS + EFM + EGB + COMBO 2 Live Preset',
      'Free engine & preset refinements',
      'VPS setup review & priority WhatsApp',
    ],
  },
  {
    id: 'annual',
    code: 'ANNUAL_1Y',
    durationId: '1 TAHUN',
    durationEn: '1 YEAR',
    priceIdr: 1999000,
    priceShortId: 'Rp 1.999rb',
    priceShortEn: 'Rp 1,999K',
    subLabelId: '≈ Rp 167rb / bulan · Hemat 67%',
    subLabelEn: '≈ Rp 167K / mo · Save 67%',
    featuresId: [
      'Hingga 2 Akun MT5 (Raw + Cent)',
      'Akses lengkap seluruh Ethereaa Suite',
      'Update rilis & riset berkala sepanjang tahun',
      'Konsultasi alokasi portofolio prioritas',
    ],
    featuresEn: [
      'Up to 2 MT5 Accounts (Raw + Cent)',
      'Complete Ethereaa Algorithmic Suite',
      'Year-round releases & research updates',
      'Priority portfolio sizing guidance',
    ],
  },
  {
    id: 'lifetime',
    code: 'LIFETIME',
    durationId: 'LIFETIME',
    durationEn: 'LIFETIME',
    priceIdr: 3999000,
    priceShortId: 'Rp 3.999rb',
    priceShortEn: 'Rp 3,999K',
    subLabelId: 'Bayar sekali · Akses permanen',
    subLabelEn: 'One-time fee · Permanent access',
    featuresId: [
      'Hingga 3 Akun MT5 milik pribadi',
      'EHSS + EFM + EGB + semua preset COMBO',
      'Pembaruan algoritma seumur hidup',
      'Akses prioritas VIP Desk & laporan PDF',
    ],
    featuresEn: [
      'Up to 3 personal MT5 accounts',
      'EHSS + EFM + EGB + all COMBO presets',
      'Lifetime algorithm upgrades',
      'VIP WhatsApp Desk & audit PDF briefs',
    ],
  },
];
