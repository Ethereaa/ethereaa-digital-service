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
  telegramHandle: import.meta.env.VITE_TELEGRAM_HANDLE || 'EthereaaVision',
  qrisMerchantName: import.meta.env.VITE_QRIS_MERCHANT_NAME || 'Ethereaa Digital Service',
  qrisNmid: import.meta.env.VITE_QRIS_NMID || 'ID1026639950157',
  qrisImagePath: './qris-etherea.jpg',
  usdtBep20Address:
    import.meta.env.VITE_USDT_BEP20_ADDRESS || '0x3c4e7acd305ade7d12aa998fee2707c952812399',
  fxApiUrl: import.meta.env.VITE_FX_API_URL || 'https://open.er-api.com/v6/latest/USD',
  fallbackIdrRate: 16800,
  fallbackMyrRate: 4.45,
} as const;

export function getTelegramUrl(prefillText?: string): string {
  const base = `https://t.me/${SITE_CONFIG.telegramHandle}`;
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
    subLabelId: 'Uji coba live 7 hari penuh',
    subLabelEn: '7-day live evaluation',
    featuresId: [
      '1 Akun MT5 (Real / Demo)',
      'Akses penuh EHSS + EFM + EGB',
      'Preset 1-Klik COMBO 2 VPS',
      'Panduan setup via Telegram',
    ],
    featuresEn: [
      '1 MT5 Account (Real / Demo)',
      'Full access: EHSS + EFM + EGB',
      '1-Click COMBO 2 VPS Preset',
      'Guided Telegram onboarding',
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
    subLabelId: 'Fleksibel 30 hari',
    subLabelEn: 'Flexible 30-day access',
    featuresId: [
      '1 Akun MT5 (Raw / Cent)',
      'Semua 3 mesin + preset .set',
      'MQL5 USD News Shield aktif',
      'Support teknis Telegram',
    ],
    featuresEn: [
      '1 MT5 Account (Raw / Cent)',
      'All 3 engines + audited .set files',
      'Built-in MQL5 USD News Shield',
      'Direct Telegram tech support',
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
    badgeId: 'REKOMENDASI SUITE',
    badgeEn: 'SUITE PICK',
    featuresId: [
      '1 Akun MT5 + gratis pindah akun 1×',
      'EHSS + EFM + EGB + COMBO 2',
      'Update minor & preset gratis',
      'Audit VPS & prioritas support',
    ],
    featuresEn: [
      '1 MT5 Account + 1 free account transfer',
      'EHSS + EFM + EGB + COMBO 2',
      'Free engine & preset updates',
      'VPS setup review & priority desk',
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
      'Akses penuh seluruh Etherea Suite',
      'Update rilis & riset berkala',
      'Prioritas konsultasi portofolio',
    ],
    featuresEn: [
      'Up to 2 MT5 Accounts (Raw + Cent)',
      'Complete Etherea Quant Suite',
      'All quarterly research updates',
      'Priority portfolio consultation',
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
    subLabelEn: 'One-time fee · Permanent license',
    featuresId: [
      'Hingga 3 Akun MT5 milik pribadi',
      'EHSS + EFM + EGB + semua COMBO',
      'Pembaruan algoritma seumur hidup',
      'Akses langsung desk & audit PDF',
    ],
    featuresEn: [
      'Up to 3 personal MT5 accounts',
      'EHSS + EFM + EGB + all COMBOs',
      'Lifetime algorithm upgrades',
      'Direct desk access & PDF audits',
    ],
  },
];
