// Auto-generated from verified MT5 Real-Tick Strategy Tester exports
// Source: D:\Projects\Ethereaa-EA\results\ (Post-Exact $7.00/lot Exness Raw Commission)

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
  badge: string;
  statusTagId: string;
  statusTagEn: string;
  titleId: string;
  titleEn: string;
  timeframe: string;
  strategyId: string;
  strategyEn: string;
  sessionUtc: string;
  maxConcurrentLot: string;
  newsFilter: string;
  magicNumber: string;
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
  specs: { keyId: string; keyEn: string; val: string }[];
  honestNoteId: string;
  honestNoteEn: string;
}

export const MONTHS_SUPER_2YR: readonly string[] = ["2024.11", "2024.12", "2025.01", "2025.02", "2025.03", "2025.04", "2025.05", "2025.06", "2025.07", "2025.08", "2025.09", "2025.10", "2025.11", "2025.12", "2026.01", "2026.02", "2026.03", "2026.04", "2026.05", "2026.06", "2026.07", "2026.08", "2026.09", "2026.10"];
export const MONTHS_BLIND_2YR: readonly string[] = ["2022.11", "2022.12", "2023.01", "2023.02", "2023.03", "2023.04", "2023.05", "2023.06", "2023.07", "2023.08", "2023.09", "2023.10", "2023.11", "2023.12", "2024.01", "2024.02", "2024.03", "2024.04", "2024.05", "2024.06", "2024.07", "2024.08", "2024.09", "2024.10"];

export const LIVE_VPS_TELEMETRY = {
  accountMasked: '12899**** (Exness-MT5Real7 Hedge)',
  serverRegion: 'Singapore VPS · 24/7 Active',
  activeBundle: 'COMBO 2 (EHSS v6.21 + EFM v1.10 EFM-04)',
  startDepositUsd: 200.0,
  verifiedLiveEquityUsd: 216.38,
  verifiedLiveGainPct: 8.19,
  newsShield: 'MQL5 Calendar USD High-Impact (-30m / +30m)',
  snapshotDate: '2026-12-03',
} as const;

export const ENGINES: Record<EngineId, EngineAuditProfile> = {
  COMBO2: {
    id: 'COMBO2',
    code: 'COMBO 2',
    badge: 'LIVE VPS #1',
    statusTagId: 'AKTIF LIVE DI VPS SINGAPORE',
    statusTagEn: 'LIVE ON SINGAPORE VPS',
    titleId: 'COMBO 2 — Portofolio EHSS + EFM-04',
    titleEn: 'COMBO 2 — EHSS + EFM-04 Portfolio',
    timeframe: 'M1 + M15 (XAUUSD)',
    strategyId: 'Sinergi Dual-Mesin Uncorrelated: Scalping Mean-Reversion (EHSS) + Retracement Limit Momentum (EFM-04)',
    strategyEn: 'Uncorrelated Dual-Engine Synergy: M1 Exhaustion Mean-Reversion (EHSS) + M15 Momentum Pullback Limit (EFM-04)',
    sessionUtc: '07:00–19:00 UTC (15:00–03:00 WITA)',
    maxConcurrentLot: '0.03 lot (0.01 EHSS + 2×0.01 EFM)',
    newsFilter: 'Sinkronisasi MQL5 Calendar USD High-Impact (-30m / +30m) + Auto-Cancel Pending',
    magicNumber: '20250620 (EHSS) + 20261204 (EFM)',
    minCapitalLabel: '$200 Raw Spread',
    recommendedAccountId: 'Exness Raw Spread / Zero ($200–$500)',
    recommendedAccountEn: 'Exness Raw Spread / Zero ($200–$500)',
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
        noteId: 'Zero Margin Call pada seluruh simulasi cold-start ($200 → min $26.49 di skenario terburuk Mei 2026). Calmar #1 (4.62).',
        noteEn: 'Zero Margin Call across all cold-start dates ($200 → $26.49 worst-case trough in May 2026). Highest Calmar (4.62).',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 267.2,
        maxDdPct: 26.67,
        minEqUsd: 234.54,
        worstColdEq: 126.49,
        safeForColdStart: true,
        noteId: 'Zona nyaman optimal: Max DD turun ke 26.67% dengan buffer cold-start tersisa $126.49.',
        noteEn: 'Optimal comfort zone: Max DD drops to 26.67% with $126.49 worst cold-start cushion.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 160.3,
        maxDdPct: 17.08,
        minEqUsd: 434.54,
        worstColdEq: 326.49,
        safeForColdStart: true,
        noteId: 'Profil risiko institusional: Max DD hanya 17.08%, ROI 2 tahun +160.3% pasca-komisi penuh.',
        noteEn: 'Institutional risk profile: Max DD only 17.08%, 2-year ROI +160.3% post-full commission.',
      },
    ],
    specs: [
      { keyId: 'Arsitektur Portofolio', keyEn: 'Portfolio Architecture', val: 'Chart 1: EHSS v6.21 (M1) + Chart 2: EFM v1.10 EFM-04 (M15)' },
      { keyId: 'Korelasi Bulanan', keyEn: 'Monthly Correlation', val: 'r ≈ +0.01 (Independen / Saling Menutup Drawdown)' },
      { keyId: 'Komisi Audit', keyEn: 'Audit Commission Model', val: 'Post-Exact $7.00/lot ($0.07 per 0.01 lot Exness Raw)' },
      { keyId: 'Bootstrap 95% Range', keyEn: 'Bootstrap 95% Range', val: 'P5 +$363.14 · P50 +$810.02 · P95 +$1,266.76 (99.7% Positif)' },
      { keyId: 'Bulan Hijau (24M)', keyEn: 'Green Months (24M)', val: '18 / 24 Bulan (75.0%)' },
    ],
    honestNoteId: 'Seluruh angka sudah dikurangi komisi real $7.00/lot dan menggunakan 161,5 juta tick asli MT5 (Model=4). Hari terburuk historis: -$37.70 (11 Des 2025).',
    honestNoteEn: 'All metrics deduct exact $7.00/lot commission across 161.5M genuine MT5 real ticks (Model=4). Worst historical day: -$37.70 (Dec 11, 2025).',
  },

  EHSS: {
    id: 'EHSS',
    code: 'EHSS v6.21',
    badge: 'JUARA #1 SCALPER',
    statusTagId: 'MESIN INTI LIVE · M1 SCALPER',
    statusTagEn: 'CORE LIVE ENGINE · M1 SCALPER',
    titleId: 'EHSS Ori v6.21 BASE — High-Speed Scalper',
    titleEn: 'EHSS Ori v6.21 BASE — High-Speed Scalper',
    timeframe: 'XAUUSD M1',
    strategyId: 'Exhaustion Mean-Reversion Scalping 2-Arah (Buy & Sell Snapback) dengan Single-Shot 0.01 Lot — Tanpa Martingale/Grid',
    strategyEn: 'Two-Way Exhaustion Mean-Reversion Scalping (Buy & Sell Snapback) with Fixed Single-Shot 0.01 Lot — Zero Martingale/Grid',
    sessionUtc: '07:00–19:00 UTC (London + NY Overlap)',
    maxConcurrentLot: '0.01 lot (Strict Single-Shot)',
    newsFilter: 'MQL5 Calendar USD High-Impact (-30m / +30m)',
    magicNumber: '20250620',
    minCapitalLabel: '$200 Raw Spread',
    recommendedAccountId: 'Exness Raw Spread / Zero ($200+)',
    recommendedAccountEn: 'Exness Raw Spread / Zero ($200+)',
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
        noteId: 'Lolos 100% uji Y1 IS (+$249.64), Y2 Blind OOS (+$425.06), dan Cold-Start 2026 (+$205.23). Zero MC.',
        noteEn: 'Passed Y1 IS (+$249.64), Y2 Blind OOS (+$425.06), and 2026 Cold-Start (+$205.23). Zero MC.',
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
      { keyId: 'Logika Entry', keyEn: 'Entry Logic', val: 'M1 Tick Exhaustion + Bollinger Snapback + RSI Extreme Fade' },
      { keyId: 'Risk / Reward', keyEn: 'Risk / Reward', val: 'Hard SL dinamis (ATR Cap 3500) · TP = 0.75× SL · Cooldown 25s' },
      { keyId: 'Total Sampel Trade', keyEn: 'Sample Size', val: '8,888 transaksi real ticks (~17.7 trade/hari aktif)' },
      { keyId: 'Split OOS 2025–2026', keyEn: 'Blind OOS Split', val: 'Y1 IS +$249.64 (95.3% Boot) · Y2 OOS +$425.06 (98.4% Boot)' },
      { keyId: 'Pengaman Spread & News', keyEn: 'Spread & News Shield', val: 'Spread Guard + MQL5 Calendar High-Impact USD (-30/+30m)' },
    ],
    honestNoteId: 'Mengalahkan 12+ varian eksperimen (Cooldown 50s, Sesi Asia 24H, dan 5 filter presisi V1–V5) dalam uji komparasi objektif 2 tahun.',
    honestNoteEn: 'Outperformed 12+ experimental variants (50s cooldown, 24H Asia session, precision filters V1–V5) in objective 2-year testing.',
  },

  EFM: {
    id: 'EFM',
    code: 'EFM v1.10',
    badge: '4-YR PROVEN',
    statusTagId: 'DIVERSIFIKASI LIVE · M15 FIBO',
    statusTagEn: 'LIVE DIVERSIFIER · M15 FIBO',
    titleId: 'EFM v1.10 (EFM-04) — Fibo Momentum Pullback',
    titleEn: 'EFM v1.10 (EFM-04) — Fibo Momentum Pullback',
    timeframe: 'XAUUSD M15',
    strategyId: 'Deteksi Candle Momentum Full-Body ($7–$10, Wick ≤ 20%) + Pending Limit Retracement Fibonacci 0.236 & 0.382',
    strategyEn: 'Full-Body Momentum Candle ($7–$10 range, Wick ≤ 20%) + Dual Fibonacci Retracement Limits at 0.236 & 0.382',
    sessionUtc: '07:00–19:00 UTC (Trend-Agnostic, H1 OFF)',
    maxConcurrentLot: '0.02 lot (2 Layer Limit @ 0.236 & 0.382)',
    newsFilter: 'MQL5 Calendar USD High-Impact (-30m / +30m) + Auto-Cancel Pending',
    magicNumber: '20261204',
    minCapitalLabel: '$200 Raw Spread',
    recommendedAccountId: 'Exness Raw Spread / Zero (Solo atau COMBO 2)',
    recommendedAccountEn: 'Exness Raw Spread / Zero (Solo or COMBO 2)',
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
        noteId: 'Profit di KEDUA rezim 4 tahun: Blind OOS 2022–2024 (+$133.19, Boot 99.0%) & Super 2Yr 2024–2026 (+$126.86). Total 4Yr +$260.05.',
        noteEn: 'Profitable in BOTH 4-year regimes: 2022–2024 Blind OOS (+$133.19, 99.0% Boot) & 2024–2026 Real Ticks (+$126.86). 4-Yr Total +$260.05.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 42.3,
        maxDdPct: 19.8,
        minEqUsd: 273.4,
        worstColdEq: 196.16,
        safeForColdStart: true,
        noteId: 'Sangat rendah beban komisi (510 trade/2th). Opsional upgrade ke preset 3-Layer EFM-02 (+$466.65 4Yr) di modal $300–$500.',
        noteEn: 'Ultra-low commission drag (510 trades/2yr). Can scale to 3-Layer EFM-02 preset (+$466.65 4Yr) on $300–$500 capital.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 25.4,
        maxDdPct: 13.6,
        minEqUsd: 473.4,
        worstColdEq: 396.16,
        safeForColdStart: true,
        noteId: 'Berfungsi ideal sebagai penyeimbang drawdown (diversifier) saat disandingkan dengan EHSS.',
        noteEn: 'Acts as an ideal low-correlation equity stabilizer when paired alongside EHSS.',
      },
    ],
    specs: [
      { keyId: 'Trigger Candle', keyEn: 'Signal Candle', val: 'M15 Full-Body $7–$10 · Wick Ratio ≤ 20% · H1 Trend Filter OFF' },
      { keyId: 'Struktur Fibonacci', keyEn: 'Fibonacci Structure', val: 'Limit Entry @ 0.236 & 0.382 · Unified SL @ 0.786 (+$0.15, Cap $6) · TP @ -0.27' },
      { keyId: 'Kedaluwarsa Pending', keyEn: 'Pending Expiry', val: '4 Bar M15 (60 Menit) + Auto-Cancel sebelum News USD' },
      { keyId: 'Audit 4 Tahun Penuh', keyEn: 'Full 4-Year Audit', val: '2022–2024 Blind +$133.19 (PF 1.42) + 2024–2026 +$126.86 (PF 1.12)' },
      { keyId: 'Preset Tersedia', keyEn: 'Available Presets', val: 'EFM-06 (1L Sniper) · EFM-04 (2L Live Default) · EFM-02 (3L $300+)' },
    ],
    honestNoteId: 'Transparansi Y2 2025–2026: EFM-04 sempat mengalami fase konsolidasi -$59.23 di tahun kedua, namun tetap positif secara kumulatif 2 tahun (+$126.86) dan 4 tahun (+$260.05) serta menjaga korelasi nol terhadap EHSS.',
    honestNoteEn: 'Y2 2025–2026 candor: EFM-04 experienced a -$59.23 drawdown phase in Year 2, while staying net positive over both 2-year (+$126.86) and 4-year (+$260.05) horizons with near-zero correlation to EHSS.',
  },

  EGB: {
    id: 'EGB',
    code: 'EGB H1+H4',
    badge: 'HIGH-CAPITAL TREND',
    statusTagId: 'SWING BREAKOUT · MODAL $500+ / CENT',
    statusTagEn: 'SWING BREAKOUT · $500+ / CENT ONLY',
    titleId: 'EGB — Etherea Gold Breakthrough',
    titleEn: 'EGB — Etherea Gold Breakthrough',
    timeframe: 'XAUUSD H1 (D28) + H4',
    strategyId: 'Donchian-28 Channel Breakout H1 selaras tren makro H4 — Single-Shot Swing Rider untuk tren emas kuat',
    strategyEn: 'H1 Donchian-28 Channel Breakout aligned with H4 Macro Trend — Single-Shot Swing Rider for strong gold trends',
    sessionUtc: '04:00–19:00 UTC',
    maxConcurrentLot: '0.01 lot (Swing Position)',
    newsFilter: 'Spread & Rollover Filter + H4 Trend Alignment',
    magicNumber: '20250901',
    minCapitalLabel: '$500 Raw / 20k USC Cent',
    recommendedAccountId: 'WAJIB ≥ $500 Raw atau Akun Cent 20,000 USC (JANGAN $200 Raw)',
    recommendedAccountEn: 'REQUIRES ≥ $500 Raw or 20,000 USC Cent (DO NOT run on $200 Raw)',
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
        maxDdPct: 136.99,
        minEqUsd: 153.63,
        worstColdEq: -73.98,
        safeForColdStart: false,
        noteId: 'PERINGATAN JUJUR: TIDAK AMAN untuk cold-start $200 Raw! Equity DD historis mencapai $515.70 (Balance DD $273.98 → worst cold-start -$73.98 = MARGIN CALL). Wajib $500+ atau Cent!',
        noteEn: 'HONEST GUARDRAIL: UNSAFE for $200 Raw cold-start! Historical MT5 equity DD hits $515.70 (Balance DD $273.98 → -$73.98 worst cold-start = MARGIN CALL). Use $500+ or Cent!',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 416.2,
        maxDdPct: 91.3,
        minEqUsd: 253.63,
        worstColdEq: 26.02,
        safeForColdStart: false,
        noteId: 'MASIH TERLALU SEMPIT: Balance DD $273.98 dan floating DD $515.70 membuat $300 terlalu berisiko. Disarankan minimal $500–$1,000 atau Cent 20k USC.',
        noteEn: 'STILL UNDERCAPITALIZED: $273.98 balance DD and $515.70 equity DD leave insufficient margin at $300. Minimum $500–$1,000 Raw or 20k USC Cent recommended.',
      },
      {
        depositUsd: 500,
        label: '$500 Raw / 20k Cent',
        roiPct: 249.7,
        maxDdPct: 37.7,
        minEqUsd: 453.63,
        worstColdEq: 226.02,
        safeForColdStart: true,
        noteId: 'AMAN DI MODAL TEPAT: Di Cent 20,000 USC (Risk 1%–2%, 2024–2026) menghasilkan +75.6% (DD 9.54%, Boot 99.86%) hingga +206.1% (DD 18.92%). Korelasi vs EHSS: r = -0.058.',
        noteEn: 'PROPERLY CAPITALIZED: On 20,000 USC Cent (1%–2% risk, 2024–2026) delivers +75.6% (9.54% DD, 99.86% Boot) up to +206.1% (18.92% DD). Correlation vs EHSS: r = -0.058.',
      },
    ],
    specs: [
      { keyId: 'Logika Entry', keyEn: 'Entry Logic', val: 'H1 Donchian-28 Breakout + Konfirmasi Tren H4' },
      { keyId: 'Profit Factor & R:R', keyEn: 'Profit Factor & R:R', val: 'PF 1.437 · Avg Win $48.33 vs Avg Loss $26.72 (R:R 1.81:1)' },
      { keyId: 'Komisi Super Rendah', keyEn: 'Minimal Commission', val: '192 trade dalam 24 bulan (total komisi hanya $13.44!)' },
      { keyId: 'Audit Cent 20,000 USC', keyEn: '20k USC Cent Audit', val: 'Risk 1%: +15,115 USC (DD 9.54%) · Risk 2%: +41,218 USC (DD 18.92%)' },
      { keyId: 'Kejujuran Blind 2022–2024', keyEn: '2022–2024 Blind Candor', val: '-$123.98 (PF 0.89, WR 32.4%) — Sensitif terhadap pasar sideways' },
    ],
    honestNoteId: 'Kejujuran penuh: EGB adalah monster profit saat emas trending kuat (+$1,248.60 di 2024–2026, PF 1.44), tetapi rugi -$123.98 pada pasar sideways 2022–2024. Gunakan hanya di modal ≥$500 atau akun Cent sebagai booster tren.',
    honestNoteEn: 'Full candor: EGB excels in strong gold bull/trend regimes (+$1,248.60 in 2024–2026, PF 1.44), yet lost -$123.98 in choppy 2022–2024 conditions. Deploy only with ≥$500 Raw or Cent accounts as a trend sleeve.',
  },

  COMBO3: {
    id: 'COMBO3',
    code: 'COMBO 3',
    badge: 'ULTRA-SAFE $200',
    statusTagId: 'DD TERENDAH · EHSS + EFM-06',
    statusTagEn: 'LOWEST DD · EHSS + EFM-06',
    titleId: 'COMBO 3 — Ultra-Conservative (EHSS + EFM-06 1L)',
    titleEn: 'COMBO 3 — Ultra-Conservative (EHSS + EFM-06 1L)',
    timeframe: 'M1 + M15 (XAUUSD)',
    strategyId: 'EHSS v6.21 + EFM-06 Sniper 1-Layer Limit (@ 0.382) — Drawdown lebih rendah daripada EHSS Solo',
    strategyEn: 'EHSS v6.21 + EFM-06 1-Layer Sniper Limit (@ 0.382) — Achieves lower Max DD than EHSS Solo',
    sessionUtc: '07:00–19:00 UTC',
    maxConcurrentLot: '0.02 lot (0.01 EHSS + 0.01 EFM)',
    newsFilter: 'MQL5 Calendar USD High-Impact (-30m / +30m)',
    magicNumber: '20250620 + 20261206',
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
        noteId: 'Max DD 32.86% ($169.81) — LEBIH KECIL dari EHSS Solo (35.96%) dengan Sharpe #1 (2.03) dan Bootstrap 99.85%.',
        noteEn: '32.86% Max DD ($169.81) — LOWER than EHSS Solo (35.96%) with #1 Sharpe (2.03) and 99.85% Bootstrap.',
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
        noteEn: 'Defensive 14.65% drawdown for maximum capital preservation.',
      },
    ],
    specs: [
      { keyId: 'Eksposur Lot Maks', keyEn: 'Max Lot Exposure', val: '0.02 lot total (0.01 EHSS + 0.01 EFM-06)' },
      { keyId: 'Sharpe & Bootstrap', keyEn: 'Sharpe & Bootstrap', val: 'Sharpe 2.03 · Calmar 4.32 · Bootstrap 99.85%' },
      { keyId: 'Worst Cold-Start ($200)', keyEn: 'Worst Cold-Start ($200)', val: '+$30.19 (Tertinggi di kelas $200)' },
    ],
    honestNoteId: 'Pilihan terbaik jika prioritas utama adalah drawdown terendah pada deposit $200 dengan eksposur maksimal 0.02 lot.',
    honestNoteEn: 'Top choice when minimizing drawdown on a $200 deposit is the primary objective (0.02 max concurrent lot).',
  },

  COMBO1: {
    id: 'COMBO1',
    code: 'COMBO 1',
    badge: 'SCALING $300+',
    statusTagId: 'PROFIT TERTINGGI · EHSS + EFM-02',
    statusTagEn: 'HIGHEST PROFIT · EHSS + EFM-02',
    titleId: 'COMBO 1 — Scaling Suite (EHSS + EFM-02 3L)',
    titleEn: 'COMBO 1 — Scaling Suite (EHSS + EFM-02 3L)',
    timeframe: 'M1 + M15 (XAUUSD)',
    strategyId: 'EHSS v6.21 + EFM-02 3-Layer (Close + 0.236 + 0.382) untuk akun $300–$500+ dengan Bootstrap 99.95%',
    strategyEn: 'EHSS v6.21 + EFM-02 3-Layer (Close + 0.236 + 0.382) designed for $300–$500+ accounts with 99.95% Bootstrap',
    sessionUtc: '07:00–19:00 UTC',
    maxConcurrentLot: '0.04 lot (0.01 EHSS + 3×0.01 EFM)',
    newsFilter: 'MQL5 Calendar USD High-Impact (-30m / +30m)',
    magicNumber: '20250620 + 20261202',
    minCapitalLabel: '$300–$500 Raw',
    recommendedAccountId: 'Wajib ≥ $300 Raw (JANGAN $200 cold-start)',
    recommendedAccountEn: 'Requires ≥ $300 Raw (Avoid $200 cold-start)',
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
        noteId: 'GUARDRAIL: Worst cold-start di $200 menyentuh -$17.95 (Max DD $217.95). Gunakan minimal $300 untuk 0% MC.',
        noteEn: 'GUARDRAIL: Worst cold-start at $200 dips to -$17.95 ($217.95 Max DD). Start at $300+ for Zero MC.',
      },
      {
        depositUsd: 300,
        label: '$300 Raw',
        roiPct: 308.0,
        maxDdPct: 33.33,
        minEqUsd: 215.62,
        worstColdEq: 82.05,
        safeForColdStart: true,
        noteId: 'AMAN DI $300: Net +$923.87 (+308%), Max DD 33.33%, 18/24 bulan hijau, Bootstrap 99.95%!',
        noteEn: 'SAFE AT $300: Net +$923.87 (+308%), 33.33% Max DD, 18/24 green months, 99.95% Bootstrap!',
      },
      {
        depositUsd: 500,
        label: '$500 Raw',
        roiPct: 184.8,
        maxDdPct: 21.74,
        minEqUsd: 415.62,
        worstColdEq: 282.05,
        safeForColdStart: true,
        noteId: 'Sweet spot skala modal: Max DD 21.7%, buffer cold-start +$282.05, Net +$923.87.',
        noteEn: 'Scaling sweet spot: 21.7% Max DD, +$282.05 cold-start buffer, Net +$923.87.',
      },
    ],
    specs: [
      { keyId: 'Total Net 24 Bulan', keyEn: '24-Month Net Profit', val: '+$923.87 (9,853 trades, PF 1.074, Boot 99.95%)' },
      { keyId: 'Korelasi EHSS vs EFM-02', keyEn: 'EHSS vs EFM-02 Corr', val: 'r = +0.007 (Statistically Orthogonal)' },
      { keyId: 'Modal Minimum Aman', keyEn: 'Safe Min Capital', val: '$300 Raw (DD 33.3%) atau $500 Raw (DD 21.7%)' },
    ],
    honestNoteId: 'Profit tertinggi dalam rumpun EHSS+EFM dengan probabilitas bootstrap 99.95%, namun secara disiplin kami kunci rekomendasi minimal di $300 agar cold-start 100% aman.',
    honestNoteEn: 'Highest net profit in the EHSS+EFM family (99.95% bootstrap), strictly recommended for $300+ deposits to guarantee cold-start safety.',
  },
};

export const ENGINE_ORDER: EngineId[] = ['COMBO2', 'EHSS', 'EFM', 'EGB', 'COMBO3', 'COMBO1'];
