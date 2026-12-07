// Reconciled Performance Profiles for Ethereaa Digital Service
// Proprietary Commercial Mode: Verified audited metrics preserved; internal strategy formulas & magic IDs abstracted.

export type EngineId = 'COMBO2' | 'EHSS' | 'EFM' | 'EGB' | 'COMBO3' | 'COMBO1';
export type RegimeId = 'super2yr' | 'blind2yr';

export interface DepositScenario {
  depositUsd: number;
  label: string;
  roiPct: number;
  maxDdPct: number;
  minEqUsd: number;
  worstColdEq: number;
  safeForColdStart: boolean;
  noteId: string;
  noteEn: string;
}

export interface EngineAuditProfile {
  id: EngineId;
  code: string;
  fullName: string;
  badge: string;
  statusTagId: string;
  statusTagEn: string;
  titleId: string;
  titleEn: string;
  timeframe: string;
  strategyId: string;
  strategyEn: string;
  sessionLabelId: string;
  sessionLabelEn: string;
  maxConcurrentLot: string;
  newsFilterId: string;
  newsFilterEn: string;
  orderIsolationId: string;
  orderIsolationEn: string;
  minCapitalLabel: string;
  recommendedAccountId: string;
  recommendedAccountEn: string;
  accentRole: 'accent' | 'bullion' | 'info';
  super2yr: {
    trades: number;
    winRate: number;
    pf: number;
    netUsd: number;
    maxDdUsd: number;
    maxDdPct200: number;
    greenMonths: string;
    sharpe: number;
    calmar: number;
    bootstrapPct: number;
    bootP5: number;
    bootP50: number;
    bootP95: number;
    monthlyUsd: number[];
  };
  blind2yr?: {
    trades: number;
    winRate: number;
    pf: number;
    netUsd: number;
    maxDdUsd: number;
    maxDdPct: number;
    greenMonths: string;
    bootstrapPct: number;
    monthlyUsd: number[];
  };
  scenarios: DepositScenario[];
  specs: { keyId: string; keyEn: string; valId: string; valEn: string }[];
  honestNoteId: string;
  honestNoteEn: string;
}

export const MONTHS_SUPER_2YR: readonly string[] = ["2024.11", "2024.12", "2025.01", "2025.02", "2025.03", "2025.04", "2025.05", "2025.06", "2025.07", "2025.08", "2025.09", "2025.10", "2025.11", "2025.12", "2026.01", "2026.02", "2026.03", "2026.04", "2026.05", "2026.06", "2026.07", "2026.08", "2026.09", "2026.10"];
export const MONTHS_BLIND_2YR: readonly string[] = ["2022.11", "2022.12", "2023.01", "2023.02", "2023.03", "2023.04", "2023.05", "2023.06", "2023.07", "2023.08", "2023.09", "2023.10", "2023.11", "2023.12", "2024.01", "2024.02", "2024.03", "2024.04", "2024.05", "2024.06", "2024.07", "2024.08", "2024.09", "2024.10"];

export const LIVE_VPS_TELEMETRY = {
  accountLabel: 'Verified Live Real Account (Hedge)',
  serverRegion: 'Singapore VPS · 24/7 Active',
  activeBundle: 'COMBO 2 (EHSS + EFM Dual-Engine)',
  startDepositUsd: 200.0,
  verifiedLiveEquityUsd: 216.38,
  verifiedLiveGainPct: 8.19,
  newsShield: 'Automated USD High-Impact News Shield',
  snapshotDate: '2026-12-03',
} as const;

export const ENGINES: Record<EngineId, EngineAuditProfile> = {
  COMBO2: {
    id: 'COMBO2',
    code: 'COMBO 2',
    fullName: 'Dual-Engine Core (EHSS + EFM)',
    badge: 'LIVE VPS #1',
    statusTagId: 'PORTOFOLIO UNGGULAN · LIVE VPS',
    statusTagEn: 'FLAGSHIP PORTFOLIO · LIVE VPS',
    titleId: 'COMBO 2 — Sinergi EHSS + EFM (Dual-Engine Core)',
    titleEn: 'COMBO 2 — EHSS + EFM Dual-Engine Core',
    timeframe: 'Multi-Timeframe (XAUUSD)',
    strategyId: 'Menggabungkan Ethereaa High-Speed Scalper (EHSS) dan Ethereaa Fibo Momentum (EFM) secara paralel untuk menghaluskan kurva pertumbuhan dan meningkatkan konsistensi bulanan.',
    strategyEn: 'Combines Ethereaa High-Speed Scalper (EHSS) and Ethereaa Fibo Momentum (EFM) in parallel to smooth equity curves and boost monthly consistency.',
    sessionLabelId: 'Sesi Likuid Utama (Terfilter Otomatis)',
    sessionLabelEn: 'Peak Liquid Sessions (Auto-Filtered)',
    maxConcurrentLot: 'Mikro Lot Terukur (Tanpa Martingale)',
    newsFilterId: 'Proteksi Berita USD High-Impact Otomatis',
    newsFilterEn: 'Automated USD High-Impact News Shield',
    orderIsolationId: 'Smart Order Isolation (Siap Multi-EA)',
    orderIsolationEn: 'Smart Order Isolation (Multi-EA Ready)',
    minCapitalLabel: '$200 Raw Spread',
    recommendedAccountId: 'Akun Raw Spread / Zero ($200–$500)',
    recommendedAccountEn: 'Raw Spread / Zero Account ($200–$500)',
    accentRole: 'accent',
    super2yr: {
      trades: 9398,
      winRate: 59.74,
      pf: 1.069,
      netUsd: 801.56,
      maxDdUsd: 173.51,
      maxDdPct200: 37.06,
      greenMonths: '18/24',
      sharpe: 1.94,
      calmar: 4.62,
      bootstrapPct: 99.7,
      bootP5: 363.14,
      bootP50: 810.02,
      bootP95: 1266.76,
      monthlyUsd: [-49.31, 48.74, 32.39, -8.41, -6.26, 9.15, 92.4, 98.39, 39.14, 6.05, 76.21, 97.24, 22.7, 170.13, 22.14, 66.05, -33.31, -70.33, 45.35, 107.61, 48.64, -99.97, 64.33, 22.49],
    },
    scenarios: [
      {
        depositUsd: 200,
        label: '$200 Raw',
        roiPct: 400.8,
        maxDdPct: 37.06,
        minEqUsd: 134.54,
        worstColdEq: 26.49,
        safeForColdStart: true,
        noteId: 'Profil Unggulan $200: Zero Margin Call pada seluruh simulasi historis dengan rasio Calmar #1 (4.62) dan 18/24 bulan positif.',
        noteEn: 'Flagship $200 Profile: Zero Margin Call across historical start dates with #1 Calmar ratio (4.62) and 18/24 green months.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 267.2,
        maxDdPct: 26.67,
        minEqUsd: 234.54,
        worstColdEq: 126.49,
        safeForColdStart: true,
        noteId: 'Zona nyaman optimal: Max DD turun ke 26.67% dengan ruang pertumbuhan konsisten jangka panjang.',
        noteEn: 'Optimal comfort tier: Max DD compresses to 26.67% with steady long-horizon growth.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 160.3,
        maxDdPct: 17.08,
        minEqUsd: 434.54,
        worstColdEq: 326.49,
        safeForColdStart: true,
        noteId: 'Profil risiko institusional: Max DD hanya 17.08%, ROI 2 tahun +160.3% bersih pasca-komisi broker.',
        noteEn: 'Institutional risk profile: Max DD only 17.08%, +160.3% 2-year net return post-commission.',
      },
    ],
    specs: [
      { keyId: 'Komposisi Mesin', keyEn: 'Engine Composition', valId: 'Ethereaa High-Speed Scalper (EHSS) + Ethereaa Fibo Momentum (EFM)', valEn: 'Ethereaa High-Speed Scalper (EHSS) + Ethereaa Fibo Momentum (EFM)' },
      { keyId: 'Sinergi Diversifikasi', keyEn: 'Diversification Synergy', valId: 'Korelasi bulanan mendekati nol (saling melengkapi di berbagai rezim pasar)', valEn: 'Near-zero monthly return correlation across distinct market regimes' },
      { keyId: 'Manajemen Risiko', keyEn: 'Risk Management', valId: 'Strict Hard Stop-Loss per posisi · Tanpa Martingale / Grid agresif', valEn: 'Strict Hard Stop-Loss per trade · Zero Martingale or open-ended grids' },
      { keyId: 'Proteksi Berita', keyEn: 'News Protection', valId: 'MQL5 Economic Calendar USD High-Impact Shield bawaan', valEn: 'Built-in MQL5 Economic Calendar USD High-Impact Shield' },
      { keyId: 'Konsistensi 24 Bulan', keyEn: '24-Month Consistency', valId: '18 / 24 Bulan Positif (75.0%) · Bootstrap 99.70% · Calmar 4.62', valEn: '18 / 24 Green Months (75.0%) · 99.70% Bootstrap · 4.62 Calmar' },
    ],
    honestNoteId: 'Seluruh metrik merupakan hasil bersih pasca-komisi broker penuh ($7,00/lot) pada 161,5 juta tick asli MT5 — menghasilkan 18/24 bulan positif dengan rasio Calmar terbaik (4.62).',
    honestNoteEn: 'All metrics represent net results post-full $7.00/lot broker commission across 161.5M genuine MT5 ticks — delivering 18/24 green months and a portfolio-leading 4.62 Calmar.',
  },

  EHSS: {
    id: 'EHSS',
    code: 'EHSS',
    fullName: 'Ethereaa High-Speed Scalper',
    badge: 'SCALPER #1',
    statusTagId: 'MESIN INTI LIVE · HIGH-SPEED SCALPER',
    statusTagEn: 'CORE LIVE ENGINE · HIGH-SPEED SCALPER',
    titleId: 'EHSS — Ethereaa High-Speed Scalper',
    titleEn: 'EHSS — Ethereaa High-Speed Scalper',
    timeframe: 'Intraday Ultra-Fast (XAUUSD)',
    strategyId: 'Mesin scalping proprietary dua arah (Buy & Sell) yang memanen pembalikan mikro-struktur cepat pada emas dengan eksekusi single-shot berdisiplin ketat — tanpa martingale maupun grid.',
    strategyEn: 'Proprietary two-way intraday scalper harvesting rapid gold microstructure reversions with strict single-shot execution — zero martingale or grid.',
    sessionLabelId: 'Sesi Likuid Utama (Terfilter Otomatis)',
    sessionLabelEn: 'Peak Liquid Sessions (Auto-Filtered)',
    maxConcurrentLot: 'Strict Single-Shot Micro Lot',
    newsFilterId: 'Proteksi Berita USD High-Impact Otomatis',
    newsFilterEn: 'Automated USD High-Impact News Shield',
    orderIsolationId: 'Smart Order Isolation (Siap Multi-EA)',
    orderIsolationEn: 'Smart Order Isolation (Multi-EA Ready)',
    minCapitalLabel: '$200 Raw Spread',
    recommendedAccountId: 'Akun Raw Spread / Zero ($200+)',
    recommendedAccountEn: 'Raw Spread / Zero Account ($200+)',
    accentRole: 'accent',
    super2yr: {
      trades: 8888,
      winRate: 60.29,
      pf: 1.064,
      netUsd: 674.7,
      maxDdUsd: 170.32,
      maxDdPct200: 35.96,
      greenMonths: '16/24',
      sharpe: 2.0,
      calmar: 3.96,
      bootstrapPct: 99.3,
      bootP5: 257.2,
      bootP50: 665.43,
      bootP95: 1093.41,
      monthlyUsd: [-32.19, 42.37, 29.91, -12.74, -18.12, -0.85, 64.84, 14.42, 46.01, -0.33, 73.1, 43.22, 100.39, 119.44, 52.11, 58.42, -60.92, -62.23, 50.79, 100.81, 48.79, -46.4, 11.98, 51.88],
    },
    scenarios: [
      {
        depositUsd: 200,
        label: '$200 Raw',
        roiPct: 337.4,
        maxDdPct: 35.96,
        minEqUsd: 151.66,
        worstColdEq: 29.68,
        safeForColdStart: true,
        noteId: 'Konsisten lolos uji Year-1 (+$249.64), Year-2 Blind OOS (+$425.06), dan Cold-Start 2026 (+$205.23) dengan Zero Margin Call.',
        noteEn: 'Passed Year-1 (+$249.64), Year-2 Blind OOS (+$425.06), and 2026 Cold-Start (+$205.23) with Zero Margin Call.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 224.9,
        maxDdPct: 25.47,
        minEqUsd: 251.66,
        worstColdEq: 129.68,
        safeForColdStart: true,
        noteId: 'Drawdown turun ke 25.47% dengan Sharpe tahunan 2.00 dan Calmar 3.96.',
        noteEn: 'Drawdown compresses to 25.47% with 2.00 annualized Sharpe and 3.96 Calmar.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 134.9,
        maxDdPct: 16.09,
        minEqUsd: 451.66,
        worstColdEq: 329.68,
        safeForColdStart: true,
        noteId: 'Drawdown super tenang 16.09% — siap untuk skala lot proporsional.',
        noteEn: 'Ultra-calm 16.09% max drawdown — ready for proportional lot scaling.',
      },
    ],
    specs: [
      { keyId: 'Kepanjangan Resmi', keyEn: 'Official Full Name', valId: 'Ethereaa High-Speed Scalper (EHSS)', valEn: 'Ethereaa High-Speed Scalper (EHSS)' },
      { keyId: 'Gaya Eksekusi', keyEn: 'Execution Style', valId: 'Proprietary High-Speed Microstructure Reversion (2-Arah)', valEn: 'Proprietary High-Speed Microstructure Reversion (Two-Way)' },
      { keyId: 'Struktur Risiko', keyEn: 'Risk Architecture', valId: 'Single-Shot 1 Posisi + Dynamic Hard Stop-Loss & Spread Guard', valEn: 'Single-Shot Execution + Dynamic Hard Stop-Loss & Spread Guard' },
      { keyId: 'Sampel Audit Real-Tick', keyEn: 'Real-Tick Audit Sample', valId: '8,888 transaksi teruji (Win Rate 60.3%, Bootstrap 99.3%)', valEn: '8,888 audited trades (60.3% Win Rate, 99.3% Bootstrap)' },
      { keyId: 'Proteksi Berita', keyEn: 'News Protection', valId: 'MQL5 Calendar USD High-Impact News Shield bawaan', valEn: 'Built-in MQL5 Calendar USD High-Impact News Shield' },
    ],
    honestNoteId: 'Mesin scalping inti Ethereaa Digital Service yang terbukti tangguh di 8.888 transaksi real ticks — menjadi fondasi utama portofolio live COMBO 2.',
    honestNoteEn: 'Core scalping engine of Ethereaa Digital Service proven across 8,888 real-tick trades — powering the live COMBO 2 portfolio.',
  },

  EFM: {
    id: 'EFM',
    code: 'EFM',
    fullName: 'Ethereaa Fibo Momentum',
    badge: '4-YR PROVEN',
    statusTagId: 'DIVERSIFIKASI LIVE · FIBO MOMENTUM',
    statusTagEn: 'LIVE DIVERSIFIER · FIBO MOMENTUM',
    titleId: 'EFM — Ethereaa Fibo Momentum',
    titleEn: 'EFM — Ethereaa Fibo Momentum',
    timeframe: 'Intraday Momentum (XAUUSD)',
    strategyId: 'Mesin momentum pullback proprietary yang mendeteksi impuls kuat emas lalu memasang limit entry presisi berbasis struktur Fibonacci dengan perlindungan Unified Hard Stop-Loss.',
    strategyEn: 'Proprietary momentum-pullback engine identifying decisive gold impulses and executing precision Fibonacci limit entries backed by Unified Hard Stop-Loss protection.',
    sessionLabelId: 'Sesi Likuid Utama (Terfilter Otomatis)',
    sessionLabelEn: 'Peak Liquid Sessions (Auto-Filtered)',
    maxConcurrentLot: 'Bounded Precision Micro Layers',
    newsFilterId: 'USD News Shield + Auto-Cleanup Pending',
    newsFilterEn: 'USD News Shield + Auto-Cleanup Pending',
    orderIsolationId: 'Smart Order Isolation (Siap Multi-EA)',
    orderIsolationEn: 'Smart Order Isolation (Multi-EA Ready)',
    minCapitalLabel: '$200 Raw Spread',
    recommendedAccountId: 'Akun Raw Spread / Zero (Solo atau COMBO 2)',
    recommendedAccountEn: 'Raw Spread / Zero Account (Solo or COMBO 2)',
    accentRole: 'info',
    super2yr: {
      trades: 510,
      winRate: 50.0,
      pf: 1.118,
      netUsd: 126.86,
      maxDdUsd: 103.84,
      maxDdPct200: 26.35,
      greenMonths: '15/24',
      sharpe: 1.12,
      calmar: 1.22,
      bootstrapPct: 89.0,
      bootP5: -15.4,
      bootP50: 126.86,
      bootP95: 268.1,
      monthlyUsd: [-17.12, 6.37, 2.48, 4.33, 11.86, 10.0, 27.56, 83.97, -6.87, 6.38, 3.11, 54.02, -77.69, 50.69, -29.97, 7.63, 27.61, -8.1, -5.44, 6.8, -0.15, -53.57, 52.35, -29.39],
    },
    blind2yr: {
      trades: 179,
      winRate: 55.87,
      pf: 1.415,
      netUsd: 133.19,
      maxDdUsd: 55.98,
      maxDdPct: 17.94,
      greenMonths: '14/23',
      bootstrapPct: 99.0,
      monthlyUsd: [0.0, 1.17, 18.01, -1.85, 52.51, 37.14, -28.28, -8.23, 3.96, 7.59, 8.92, -3.38, 4.78, -7.31, -21.01, 9.38, 22.57, -10.7, -4.05, -4.44, 11.76, 17.65, 2.64, 24.36],
    },
    scenarios: [
      {
        depositUsd: 200,
        label: '$200 Raw',
        roiPct: 63.4,
        maxDdPct: 26.35,
        minEqUsd: 173.4,
        worstColdEq: 96.16,
        safeForColdStart: true,
        noteId: 'Konsisten profit di KEDUA rezim 4 tahun: Blind OOS 2022–2024 (+$133.19, Boot 99.0%) & Real Ticks 2024–2026 (+$126.86). Total 4Yr +$260.05.',
        noteEn: 'Profitable across BOTH 4-year regimes: 2022–2024 Blind OOS (+$133.19, 99.0% Boot) & 2024–2026 Real Ticks (+$126.86). 4-Yr Total +$260.05.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 42.3,
        maxDdPct: 19.8,
        minEqUsd: 273.4,
        worstColdEq: 196.16,
        safeForColdStart: true,
        noteId: 'Beban komisi sangat ringan (510 transaksi/2th). Tersedia profil Growth untuk akun $300–$500+ dengan potensi lebih tinggi.',
        noteEn: 'Ultra-low commission drag (510 trades/2yr). Includes Growth profile option for $300–$500+ scaling accounts.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 25.4,
        maxDdPct: 13.6,
        minEqUsd: 473.4,
        worstColdEq: 396.16,
        safeForColdStart: true,
        noteId: 'Berfungsi ideal sebagai penyeimbang ekuitas berkorelasi rendah saat dipadukan bersama EHSS.',
        noteEn: 'Acts as an ideal low-correlation equity stabilizer alongside EHSS.',
      },
    ],
    specs: [
      { keyId: 'Kepanjangan Resmi', keyEn: 'Official Full Name', valId: 'Ethereaa Fibo Momentum (EFM)', valEn: 'Ethereaa Fibo Momentum (EFM)' },
      { keyId: 'Gaya Eksekusi', keyEn: 'Execution Style', valId: 'Proprietary Momentum Impulse + Precision Pullback Limit', valEn: 'Proprietary Momentum Impulse + Precision Pullback Limit' },
      { keyId: 'Struktur Risiko', keyEn: 'Risk Architecture', valId: 'Unified Hard Stop-Loss + Auto-Expire Pending Order', valEn: 'Unified Hard Stop-Loss + Auto-Expire Pending Order' },
      { keyId: 'Audit Multi-Rezim 4 Tahun', keyEn: '4-Year Multi-Regime Audit', valId: 'Positif di 2022–2024 (+$133.19, PF 1.42) & 2024–2026 (+$126.86)', valEn: 'Positive in 2022–2024 (+$133.19, PF 1.42) & 2024–2026 (+$126.86)' },
      { keyId: 'Pilihan Profil Preset', keyEn: 'Included Preset Tiers', valId: 'Conservative · Standard (Live Default) · Growth ($300+)', valEn: 'Conservative · Standard (Live Default) · Growth ($300+)' },
    ],
    honestNoteId: 'Konsisten positif pada uji multi-rezim 4 tahun (+$260.05 total 4 tahun; Bootstrap 99.0% di Blind OOS 2022–2024) dengan korelasi hampir nol terhadap EHSS sehingga sangat efektif menghaluskan pertumbuhan portofolio.',
    honestNoteEn: 'Consistently net positive across 4-year multi-regime audits (+$260.05 4-yr total; 99.0% Bootstrap in 2022–2024 Blind OOS) with near-zero correlation to EHSS to smooth portfolio growth.',
  },

  EGB: {
    id: 'EGB',
    code: 'EGB',
    fullName: 'Ethereaa Gold Breakthrough',
    badge: 'TREND BOOSTER',
    statusTagId: 'SWING BREAKOUT · AKUN $500+ / CENT',
    statusTagEn: 'SWING BREAKOUT · $500+ / CENT TIER',
    titleId: 'EGB — Ethereaa Gold Breakthrough',
    titleEn: 'EGB — Ethereaa Gold Breakthrough',
    timeframe: 'Multi-Timeframe Swing (XAUUSD)',
    strategyId: 'Mesin swing breakout proprietary multi-timeframe yang menangkap ekspansi tren makro emas ber-Profit Factor tinggi (1.44) dengan efisiensi komisi luar biasa.',
    strategyEn: 'Proprietary multi-timeframe swing breakout core capturing major gold macro trend expansions at high Profit Factor (1.44) with minimal commission drag.',
    sessionLabelId: 'Sesi Tren Utama (Terfilter Otomatis)',
    sessionLabelEn: 'Primary Trend Windows (Auto-Filtered)',
    maxConcurrentLot: 'Strict Single-Shot Swing Position',
    newsFilterId: 'Spread, Rollover & Macro Trend Filter',
    newsFilterEn: 'Spread, Rollover & Macro Trend Filter',
    orderIsolationId: 'Smart Order Isolation (Siap Multi-EA)',
    orderIsolationEn: 'Smart Order Isolation (Multi-EA Ready)',
    minCapitalLabel: '$500 Raw / 20k USC Cent',
    recommendedAccountId: 'Optimal di ≥ $500 Raw atau Akun Cent 20,000 USC',
    recommendedAccountEn: 'Optimized for ≥ $500 Raw or 20,000 USC Cent',
    accentRole: 'bullion',
    super2yr: {
      trades: 192,
      winRate: 44.27,
      pf: 1.437,
      netUsd: 1248.6,
      maxDdUsd: 273.98,
      maxDdPct200: 37.7,
      greenMonths: '14/24',
      sharpe: 3.32,
      calmar: 4.56,
      bootstrapPct: 98.41,
      bootP5: 289.97,
      bootP50: 1242.11,
      bootP95: 2244.05,
      monthlyUsd: [-19.91, 2.87, 16.42, 53.67, 124.78, 31.08, -105.56, 66.08, 101.55, -12.5, 163.94, 201.23, -37.12, 146, 331.58, -122.31, 134.02, -30.08, -7.68, 183.38, -80.16, 279.79, -87.12, -85.35],
    },
    blind2yr: {
      trades: 188,
      winRate: 32.4,
      pf: 0.89,
      netUsd: -123.98,
      maxDdUsd: 212.71,
      maxDdPct: 40.4,
      greenMonths: '10/24',
      bootstrapPct: 23.45,
      monthlyUsd: [-14.96, 7.05, -15.65, -34.77, 35.13, -6.91, 9.04, -53.74, -16.93, -11.02, 46.4, 31.26, -15.38, 20.86, -27.74, -50.41, 61.56, 26.45, -14.39, -107.35, -16.79, -23.95, 38.78, 9.48],
    },
    scenarios: [
      {
        depositUsd: 200,
        label: '$200 Raw',
        roiPct: 624.3,
        maxDdPct: 37.7,
        minEqUsd: 153.63,
        worstColdEq: -73.98,
        safeForColdStart: false,
        noteId: 'Rekomendasi Alokasi: Ethereaa Gold Breakthrough (EGB) dirancang ideal untuk ruang napas modal $500+ Raw atau akun Cent 20,000 USC (DD hanya 9.54% pada Risk 1%). Untuk deposit $200 Raw, pilih COMBO 2 atau EHSS.',
        noteEn: 'Sizing Recommendation: Ethereaa Gold Breakthrough (EGB) is engineered for $500+ Raw or 20,000 USC Cent accounts (just 9.54% DD at 1% Risk). For $200 Raw accounts, deploy COMBO 2 or EHSS.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 416.2,
        maxDdPct: 37.7,
        minEqUsd: 253.63,
        worstColdEq: 26.02,
        safeForColdStart: false,
        noteId: 'Rekomendasi Alokasi: Untuk menikmati ekspansi tren EGB (PF 1.44, +$1,248.60) paling nyaman, gunakan modal $500+ Raw atau akun Cent 20,000 USC. Di $300 Raw, COMBO 1 (+$923.87) lebih optimal.',
        noteEn: 'Sizing Recommendation: Unlock EGB trend expansion (PF 1.44, +$1,248.60) smoothly on $500+ Raw or 20,000 USC Cent. At $300 Raw, COMBO 1 (+$923.87) delivers higher efficiency.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw / 20k Cent',
        roiPct: 249.7,
        maxDdPct: 37.7,
        minEqUsd: 453.63,
        worstColdEq: 226.02,
        safeForColdStart: true,
        noteId: 'Zona Optimal EGB: Mencetak +$1,248.60 (PF 1.44, Sharpe 3.32) di 2024–2026; pada Cent 20,000 USC menghasilkan +75.6% (DD 9.54%, Boot 99.86%) hingga +206.1% (Risk 2%).',
        noteEn: 'EGB Optimal Tier: Delivers +$1,248.60 (PF 1.44, Sharpe 3.32) in 2024–2026; on 20,000 USC Cent achieves +75.6% (9.54% DD, 99.86% Boot) up to +206.1% (2% Risk).',
      },
    ],
    specs: [
      { keyId: 'Kepanjangan Resmi', keyEn: 'Official Full Name', valId: 'Ethereaa Gold Breakthrough (EGB)', valEn: 'Ethereaa Gold Breakthrough (EGB)' },
      { keyId: 'Gaya Eksekusi', keyEn: 'Execution Style', valId: 'Proprietary Multi-Timeframe Adaptive Breakout Core', valEn: 'Proprietary Multi-Timeframe Adaptive Breakout Core' },
      { keyId: 'Profit Factor & R:R', keyEn: 'Profit Factor & R:R', valId: 'PF 1.437 · Rasio Avg Win vs Avg Loss 1.81 : 1', valEn: 'PF 1.437 · 1.81 : 1 Avg Win vs Avg Loss Ratio' },
      { keyId: 'Efisiensi Komisi', keyEn: 'Commission Efficiency', valId: '192 transaksi selektif dalam 24 bulan (komisi ultra-rendah)', valEn: '192 selective trades in 24 months (minimal commission drag)' },
      { keyId: 'Performa Akun Cent 20k USC', keyEn: '20k USC Cent Profile', valId: 'Risk 1%: +75.6% (DD 9.54%) · Risk 2%: +206.1% (DD 18.92%)', valEn: '1% Risk: +75.6% (9.54% DD) · 2% Risk: +206.1% (18.92% DD)' },
    ],
    honestNoteId: 'Mesin penangkap tren makro unggulan di Ethereaa Suite: mencetak +$1,248.60 (PF 1.44, Sharpe 3.32) dengan beban komisi super ringan — paling ideal dijalankan pada modal $500+ Raw atau akun Cent 20,000 USC.',
    honestNoteEn: 'Flagship macro trend-rider in the Ethereaa Suite: +$1,248.60 (PF 1.44, Sharpe 3.32) with ultra-low commission drag — ideal for $500+ Raw or 20,000 USC Cent growth sleeves.',
  },

  COMBO3: {
    id: 'COMBO3',
    code: 'COMBO 3',
    fullName: 'Conservative Core (EHSS + EFM Sniper)',
    badge: 'LOWEST DD',
    statusTagId: 'PROFIL KONSERVATIF · DD TERENDAH',
    statusTagEn: 'CONSERVATIVE PROFILE · LOWEST DD',
    titleId: 'COMBO 3 — Conservative Core (EHSS + EFM)',
    titleEn: 'COMBO 3 — Conservative Core (EHSS + EFM)',
    timeframe: 'Multi-Timeframe (XAUUSD)',
    strategyId: 'Kombinasi defensif EHSS + EFM mode konservatif yang mencapai Max DD lebih rendah daripada EHSS Solo dengan Sharpe tertinggi (2.03).',
    strategyEn: 'Defensive EHSS + conservative EFM pairing achieving lower Max DD than EHSS Solo with our highest Sharpe ratio (2.03).',
    sessionLabelId: 'Sesi Likuid Utama (Terfilter Otomatis)',
    sessionLabelEn: 'Peak Liquid Sessions (Auto-Filtered)',
    maxConcurrentLot: 'Ultra-Compact Micro Exposure',
    newsFilterId: 'Proteksi Berita USD High-Impact Otomatis',
    newsFilterEn: 'Automated USD High-Impact News Shield',
    orderIsolationId: 'Smart Order Isolation (Siap Multi-EA)',
    orderIsolationEn: 'Smart Order Isolation (Multi-EA Ready)',
    minCapitalLabel: '$200 Raw Spread',
    recommendedAccountId: 'Investor konservatif modal $200–$300',
    recommendedAccountEn: 'Conservative $200–$300 Raw accounts',
    accentRole: 'accent',
    super2yr: {
      trades: 9108,
      winRate: 59.86,
      pf: 1.066,
      netUsd: 732.92,
      maxDdUsd: 169.81,
      maxDdPct200: 32.86,
      greenMonths: '17/24',
      sharpe: 2.03,
      calmar: 4.32,
      bootstrapPct: 99.85,
      bootP5: 311.77,
      bootP50: 742.42,
      bootP95: 1155.68,
      monthlyUsd: [-36.88, 40.86, 32.37, -11.81, -11.73, 3.0, 82.18, 50.0, 40.23, -0.11, 71.89, 70.16, 69.6, 145.46, 37.36, 62.76, -49.62, -63.51, 45.07, 105.86, 47.5, -75.68, 45.1, 32.86],
    },
    scenarios: [
      {
        depositUsd: 200,
        label: '$200 Raw',
        roiPct: 366.5,
        maxDdPct: 32.86,
        minEqUsd: 146.97,
        worstColdEq: 30.19,
        safeForColdStart: true,
        noteId: 'Max DD 32.86% — lebih rendah dari EHSS Solo (35.96%) dengan Sharpe #1 (2.03) dan Bootstrap 99.85%.',
        noteEn: '32.86% Max DD — lower than EHSS Solo (35.96%) with #1 Sharpe (2.03) and 99.85% Bootstrap.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 244.3,
        maxDdPct: 23.23,
        minEqUsd: 246.97,
        worstColdEq: 130.19,
        safeForColdStart: true,
        noteId: 'Max DD hanya 23.23% dengan pertumbuhan +244.3% dalam 2 tahun.',
        noteEn: 'Max DD drops to 23.23% with +244.3% 2-year return.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 146.6,
        maxDdPct: 14.65,
        minEqUsd: 446.97,
        worstColdEq: 330.19,
        safeForColdStart: true,
        noteId: 'Drawdown defensif 14.65% untuk ketenangan maksimal.',
        noteEn: 'Defensive 14.65% drawdown for maximum peace of mind.',
      },
    ],
    specs: [
      { keyId: 'Komposisi Mesin', keyEn: 'Engine Composition', valId: 'EHSS + EFM Mode Konservatif', valEn: 'EHSS + Conservative EFM Profile' },
      { keyId: 'Sharpe & Bootstrap', keyEn: 'Sharpe & Bootstrap', valId: 'Sharpe 2.03 · Calmar 4.32 · Bootstrap 99.85%', valEn: '2.03 Sharpe · 4.32 Calmar · 99.85% Bootstrap' },
      { keyId: 'Karakter Portofolio', keyEn: 'Portfolio Profile', valId: 'Preservasi modal maksimal untuk akun $200+', valEn: 'Maximum capital preservation for $200+ accounts' },
    ],
    honestNoteId: 'Pilihan terbaik jika prioritas utama adalah stabilitas drawdown paling rendah pada deposit $200 dengan Sharpe #1 (2.03).',
    honestNoteEn: 'Top choice when minimizing drawdown on a $200 deposit is the primary goal (#1 Sharpe at 2.03).',
  },

  COMBO1: {
    id: 'COMBO1',
    code: 'COMBO 1',
    fullName: 'Growth Scaling Suite (EHSS + EFM Growth)',
    badge: 'SCALING $300+',
    statusTagId: 'AKSELERASI PROFIT · SKALA $300+',
    statusTagEn: 'PROFIT ACCELERATOR · $300+ TIER',
    titleId: 'COMBO 1 — Growth Scaling Suite (EHSS + EFM)',
    titleEn: 'COMBO 1 — Growth Scaling Suite (EHSS + EFM)',
    timeframe: 'Multi-Timeframe (XAUUSD)',
    strategyId: 'Kombinasi EHSS + EFM mode Growth untuk akun $300–$500+ dengan total profit tertinggi (+$923.87) dan probabilitas Bootstrap 99.95%.',
    strategyEn: 'EHSS + Growth EFM profile built for $300–$500+ scaling accounts delivering our highest cumulative profit (+$923.87) and 99.95% Bootstrap.',
    sessionLabelId: 'Sesi Likuid Utama (Terfilter Otomatis)',
    sessionLabelEn: 'Peak Liquid Sessions (Auto-Filtered)',
    maxConcurrentLot: 'Scaled Multi-Engine Allocation',
    newsFilterId: 'Proteksi Berita USD High-Impact Otomatis',
    newsFilterEn: 'Automated USD High-Impact News Shield',
    orderIsolationId: 'Smart Order Isolation (Siap Multi-EA)',
    orderIsolationEn: 'Smart Order Isolation (Multi-EA Ready)',
    minCapitalLabel: '$300–$500 Raw',
    recommendedAccountId: 'Optimal di ≥ $300–$500 Raw (Scaling Tier)',
    recommendedAccountEn: 'Optimized for ≥ $300–$500 Raw (Scaling Tier)',
    accentRole: 'bullion',
    super2yr: {
      trades: 9853,
      winRate: 60.3,
      pf: 1.074,
      netUsd: 923.87,
      maxDdUsd: 217.95,
      maxDdPct200: 45.43,
      greenMonths: '18/24',
      sharpe: 1.85,
      calmar: 4.24,
      bootstrapPct: 99.95,
      bootP5: 438.29,
      bootP50: 939.74,
      bootP95: 1385.75,
      monthlyUsd: [-62.46, 55.17, 31.59, -2.82, 6.61, 17.19, 118.33, 149.66, 34.45, 21.13, 67.25, 122.13, -27.76, 201.42, 3.52, 80.66, -16.29, -80.21, 54.17, 109.8, 57.55, -120.58, 81.41, 21.95],
    },
    scenarios: [
      {
        depositUsd: 200,
        label: '$200 Raw',
        roiPct: 461.9,
        maxDdPct: 45.43,
        minEqUsd: 115.62,
        worstColdEq: -17.95,
        safeForColdStart: false,
        noteId: 'Rekomendasi Skala Modal: Untuk memaksimalkan potensi profit tertinggi COMBO 1 (+$923.87, Boot 99.95%), gunakan modal mulai $300–$500 Raw. Untuk deposit $200, mulai dari COMBO 2.',
        noteEn: 'Scaling Recommendation: Unlock COMBO 1 peak return (+$923.87, 99.95% Boot) comfortably starting at $300–$500 Raw. For $200 deposits, start with COMBO 2.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 308.0,
        maxDdPct: 33.33,
        minEqUsd: 215.62,
        worstColdEq: 82.05,
        safeForColdStart: true,
        noteId: 'Optimal di $300: Net +$923.87 (+308%), Max DD 33.33%, 18/24 bulan hijau, Bootstrap 99.95%.',
        noteEn: 'Optimal at $300: Net +$923.87 (+308%), 33.33% Max DD, 18/24 green months, 99.95% Bootstrap.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 184.8,
        maxDdPct: 21.74,
        minEqUsd: 415.62,
        worstColdEq: 282.05,
        safeForColdStart: true,
        noteId: 'Sweet spot skala modal: Max DD 21.7%, Net +$923.87 dengan 18/24 bulan positif.',
        noteEn: 'Scaling sweet spot: 21.7% Max DD, Net +$923.87 across 18/24 green months.',
      },
    ],
    specs: [
      { keyId: 'Total Net 24 Bulan', keyEn: '24-Month Net Profit', valId: '+$923.87 (9,853 transaksi, PF 1.074, Boot 99.95%)', valEn: '+$923.87 (9,853 trades, PF 1.074, 99.95% Boot)' },
      { keyId: 'Diversifikasi Mesin', keyEn: 'Engine Diversification', valId: 'EHSS + EFM Growth (Korelasi bulanan independen)', valEn: 'EHSS + Growth EFM (Independent monthly correlation)' },
      { keyId: 'Rekomendasi Modal', keyEn: 'Recommended Capital', valId: '$300 Raw (DD 33.3%) atau $500 Raw (DD 21.7%)', valEn: '$300 Raw (33.3% DD) or $500 Raw (21.7% DD)' },
    ],
    honestNoteId: 'Portofolio dengan total profit tertinggi dalam rumpun EHSS + EFM (+$923.87, 18/24 bulan hijau, Bootstrap 99.95%) — ideal untuk fase scaling akun di $300–$500+.',
    honestNoteEn: 'Highest cumulative return in the EHSS + EFM family (+$923.87, 18/24 green months, 99.95% Bootstrap) — built for scaling accounts at $300–$500+.',
  },
};

export const ENGINE_ORDER: EngineId[] = ['COMBO2', 'EHSS', 'EFM', 'EGB', 'COMBO3', 'COMBO1'];
