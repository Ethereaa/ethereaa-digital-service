export type Lang = 'id' | 'en';

export interface Dict {
  nav: {
    why: string;
    engines: string;
    features: string;
    audit: string;
    pricing: string;
    calculator: string;
    payment: string;
    faq: string;
    cta: string;
    menuLabel: string;
  };
  hero: {
    pill: string;
    titlePrefix: string;
    titleHighlight: string;
    titleSuffix: string;
    subtitle: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trust: [string, string, string, string];
    kpis: { value: string; label: string }[];
    liveBannerTitle: string;
    liveBannerMeta: string;
  };
  why: {
    eyebrow: string;
    title: string;
    subtitle: string;
    cardTitle: string;
    points: { title: string; body: string }[];
  };
  engines: {
    eyebrow: string;
    title: string;
    subtitle: string;
    openSpecs: string;
    selectForCalc: string;
    metrics: {
      net: string;
      pf: string;
      dd: string;
      boot: string;
      gm: string;
      trades: string;
    };
  };
  features: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; body: string }[];
  };
  steps: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { title: string; body: string }[];
  };
  audit: {
    eyebrow: string;
    title: string;
    subtitle: string;
    regimeSuper: string;
    regimeBlind: string;
    depositLabel: string;
    exportBtn: string;
    exportDone: string;
    chartTitle: string;
    heatmapTitle: string;
    tableCaption: string;
    tableHeaders: [string, string, string, string, string, string, string];
    safeBadge: string;
    warnBadge: string;
    blindUnavailable: string;
    hoverHint: string;
  };
  pricing: {
    eyebrow: string;
    title: string;
    subtitle: string;
    selectBtn: string;
    selectedBtn: string;
    advisory: string;
    bundleLabel: string;
  };
  calc: {
    eyebrow: string;
    title: string;
    subtitle: string;
    statusLoading: string;
    statusLive: string;
    statusFallback: string;
    statusManual: string;
    idrLabel: string;
    idrSub: string;
    idrRateLabel: string;
    myrRateLabel: string;
    totalLabel: string;
    note: string;
    goToPay: string;
  };
  payment: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tabQris: string;
    tabUsdt: string;
    qrisTitle: string;
    qrisWarningTitle: string;
    qrisWarningBody: string;
    qrisScanHint: string;
    qrisDownloadBtn: string;
    qrisNote: string;
    usdtNetwork: string;
    usdtCopy: string;
    usdtCopied: string;
    usdtWarningTitle: string;
    usdtWarningBody: string;
    usdtParity: string;
    mt5IdLabel: string;
    mt5IdPlaceholder: string;
    formatTitle: string;
    copyCmd: string;
    copiedCmd: string;
    stepsTitle: string;
    steps: [string, string, string];
    confirmBtn: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    role: string;
    btn: string;
    hours: string;
  };
  faq: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: { q: string; a: string }[];
  };
  finalCta: {
    title: string;
    subtitle: string;
    primary: string;
    secondary: string;
  };
  footer: {
    tagline: string;
    rights: string;
    riskLink: string;
    privacyLink: string;
    disclaimerTitle: string;
    disclaimerBody: string;
  };
  dialogs: {
    close: string;
    legalTitle: string;
    specsTitle: string;
  };
}

export const I18N: Record<Lang, Dict> = {
  id: {
    nav: {
      why: 'Metodologi',
      engines: '3 Mesin EA',
      features: 'Arsitektur',
      audit: 'Audit Lab',
      pricing: 'Lisensi',
      calculator: 'Kalkulator',
      payment: 'Pembayaran',
      faq: 'FAQ',
      cta: 'Desk Telegram',
      menuLabel: 'Buka menu navigasi',
    },
    hero: {
      pill: 'ETHEREA QUANT SUITE · XAUUSD MT5',
      titlePrefix: 'Tiga Mesin Emas ',
      titleHighlight: 'Teraudit',
      titleSuffix: ', Bukan Sekadar Klaim.',
      subtitle:
        'Ekosistem algoritmik MetaTrader 5 khusus XAUUSD yang menggabungkan EHSS (M1 Scalper), EFM (M15 Fibo Momentum), dan EGB (H1/H4 Breakout). Seluruh metrik diuji pada 161,5 juta real ticks pasca-komisi penuh $7,00/lot — lengkap dengan keterbukaan Blind OOS dan batas modal jujur.',
      ctaPrimary: 'Eksplor Audit Lab',
      ctaSecondary: 'Lihat Paket Lisensi',
      trust: [
        '161,5 Juta Real Ticks MT5',
        'Pasca-Komisi $7,00/Lot',
        'Tanpa Martingale / Grid',
        'Live 24/7 di VPS Singapore',
      ],
      kpis: [
        { value: '3 Mesin', label: 'EHSS · EFM · EGB' },
        { value: '+$801.56', label: 'COMBO 2 Net 24M ($200)' },
        { value: '99.70%', label: 'Bootstrap Positif' },
        { value: 'r ≈ 0.01', label: 'Korelasi EHSS vs EFM' },
      ],
      liveBannerTitle: 'Telemetri VPS Live Terverifikasi',
      liveBannerMeta: 'COMBO 2 (EHSS v6.21 + EFM-04) · Exness-MT5Real7 · $200 → $216.38 (+8.19%) · MQL5 News Shield Aktif',
    },
    why: {
      eyebrow: 'KENAPA ETHEREA QUANT',
      title: 'Berhenti Mengandalkan Satu Strategi & Screenshot Tanpa Bukti',
      subtitle:
        'Mayoritas vendor EA menyembunyikan komisi broker, memakai backtest bar palsu, dan memajang popup pembeli fiktif. Kami membangun sistem yang bisa Anda verifikasi sendiri secara matematis.',
      cardTitle: 'Standar Audit Institusi untuk Trader & Partner Modal',
      points: [
        {
          title: 'Komisi Penuh $7,00/Lot Sudah Dipotong di Depan',
          body: 'Setiap angka net profit EHSS, EFM, dan EGB telah memperhitungkan beban komisi Exness Raw Spread ($0,07 per 0,01 lot) pada 161,5 juta real ticks.',
        },
        {
          title: 'Diversifikasi Tiga Rezim Pasar Emas (XAUUSD)',
          body: 'EHSS menangkap pembalikan cepat M1, EFM menangkap retracement momentum M15, dan EGB menunggangi breakout tren besar H1/H4 dengan korelasi bulanan mendekati nol.',
        },
        {
          title: 'Kejujuran Penuh Termasuk Fase Drawdown & Kelemahan',
          body: 'Kami menampilkan hasil Blind OOS 2022–2024 apa adanya — termasuk peringatan keras bahwa EGB tidak aman di modal $200 Raw dan wajib modal $500+ atau Cent.',
        },
        {
          title: 'Strict Hard SL & Built-In MQL5 USD News Shield',
          body: 'Tidak ada averaging buta atau martingale. Setiap order dikunci hard stop-loss dengan blokir berita High-Impact USD otomatis (-30/+30 menit) langsung dari kalender MT5.',
        },
        {
          title: 'Siap Jalan 1-Klik di VPS Low-Latency',
          body: 'Dilengkapi paket preset .set teruji, pemisahan Magic Number rapi per mesin, serta simulasi cold-start agar Anda tahu persis berapa modal aman sebelum deploy.',
        },
      ],
    },
    engines: {
      eyebrow: 'EKOSISTEM 3 MESIN + PORTOFOLIO LIVE',
      title: 'Kenali EHSS, EFM, EGB & Sinergi COMBO 2',
      subtitle:
        'Pilih tab mesin di bawah untuk membedah logika entry, batas lot, proteksi berita, dan rekomendasi modal masing-masing strategi.',
      openSpecs: 'Lihat Parameter Teknis',
      selectForCalc: 'Hitung Biaya Lisensi',
      metrics: {
        net: 'Net 24M (Post-$7/lot)',
        pf: 'Profit Factor',
        dd: 'Max DD ($ / %)',
        boot: 'Bootstrap Positif',
        gm: 'Bulan Hijau',
        trades: 'Total Transaksi',
      },
    },
    features: {
      eyebrow: 'ARSITEKTUR REKAYASA',
      title: 'Dirancang untuk Bertahan di Volatilitas Emas',
      subtitle: 'Enam lapisan proteksi yang menempel langsung di kode sumber MQL5.',
      items: [
        {
          title: 'MQL5 Calendar USD News Shield',
          body: 'Membaca jadwal CPI, NFP, dan FOMC langsung dari server MT5 — menghentikan entry baru 30 menit sebelum & sesudah berita serta membatalkan pending limit otomatis.',
        },
        {
          title: 'Single-Shot & Fixed Micro Lot',
          body: 'EHSS dan EGB beroperasi 100% single-shot 0.01 lot. EFM membatasi maksimal 2 layer limit terukur dengan unified SL di Fibonacci 0.786.',
        },
        {
          title: 'Cold-Start Stress Testing',
          body: 'Setiap profil diuji pada seluruh titik tanggal masuk historis untuk memastikan Zero Margin Call bahkan jika Anda mulai tepat sebelum puncak drawdown.',
        },
        {
          title: 'Korelasi Lintas Timeframe (M1 · M15 · H1)',
          body: 'Menggabungkan EHSS dan EFM-04 (COMBO 2) menaikkan bulan hijau menjadi 18/24 (75%) dan memuncaki rasio Calmar di angka 4.62.',
        },
        {
          title: 'Spread Guard & Session Gate',
          body: 'Otomatis menonaktifkan eksekusi di luar sesi likuid 07:00–19:00 UTC (15:00–03:00 WITA) serta menolak order saat spread broker melebar tidak wajar.',
        },
        {
          title: 'Magic Number Terisolasi',
          body: 'Setiap mesin memiliki Magic Number independen sehingga EHSS dan EFM dapat berjalan bersamaan di satu akun Hedge tanpa konflik order.',
        },
      ],
    },
    steps: {
      eyebrow: 'ALUR DEPLOYMENT',
      title: '3 Langkah Menjalankan Etherea Suite',
      subtitle: 'Dirancang ringkas agar siap live di VPS dalam hitungan menit.',
      items: [
        {
          title: 'Pilih Paket & Verifikasi Modal',
          body: 'Gunakan Simulator Modal di Audit Lab untuk mencocokkan profil (COMBO 2 mulai $200 Raw, COMBO 1 mulai $300+, EGB mulai $500+ / Cent 20k USC).',
        },
        {
          title: 'Konfirmasi Lisensi Akun MT5',
          body: 'Selesaikan pembayaran QRIS atau USDT (BEP20) lalu kirim format aktivasi nomor akun MT5 ke Desk Telegram resmi.',
        },
        {
          title: 'Deploy Paket 1-Klik di VPS',
          body: 'Pasang file .ex5 + preset .set teraudit di chart XAUUSD MT5 VPS Singapore, nyalakan Algo Trading, dan pantau telemetri 24/7.',
        },
      ],
    },
    audit: {
      eyebrow: 'TRANSPARENT AUDIT LAB',
      title: 'Kurva Ekuitas & Simulasi Risiko Real-Tick',
      subtitle:
        'Tidak ada gambar statis 404 atau angka rekayasa. Semua grafik di bawah dirender langsung dari ekspor MT5 Strategy Tester Model=4 (100% real ticks, pasca-komisi $7,00/lot).',
      regimeSuper: '2024–2026 Real Ticks (161.5M)',
      regimeBlind: '2022–2024 Blind OOS',
      depositLabel: 'Simulasi Modal Awal:',
      exportBtn: 'Unduh Ringkasan Audit (JSON)',
      exportDone: 'JSON Audit Diunduh',
      chartTitle: 'Kurva Ekuitas Kumulatif (USD)',
      heatmapTitle: 'Distribusi PnL Bulanan (USD)',
      tableCaption: 'Matriks Komparasi Audit 24 Bulan (Exness Raw $7/lot · 161.5M Real Ticks)',
      tableHeaders: ['Mesin / Portofolio', 'Trades', 'Win Rate', 'PF', 'Net 24M', 'Max DD ($)', 'Bootstrap'],
      safeBadge: 'AMAN COLD-START (ZERO MC)',
      warnBadge: 'GUARDRAIL: MODAL TIDAK CUKUP',
      blindUnavailable:
        'Catatan: Dataset Blind OOS 2022–2024 tersedia secara khusus untuk EFM v1.10 (+$133.19, Boot 99.0%) dan EGB (-$123.98, regime sideways). Klik tab EFM atau EGB untuk melihat kurva 2022–2024.',
      hoverHint: 'Arahkan kursor atau sentuh batang bulan untuk detail PnL & saldo kumulatif.',
    },
    pricing: {
      eyebrow: 'PAKET LISENSI MT5',
      title: 'Pilih Durasi Lisensi Suite',
      subtitle:
        'Semua paket mencakup akses ke seluruh rumpun mesin (EHSS + EFM + EGB) beserta preset .set teraudit. Klik paket untuk mengisi kalkulator & format konfirmasi otomatis.',
      selectBtn: 'Pilih Paket',
      selectedBtn: 'Paket Dipilih ✓',
      advisory:
        'Rekomendasi Modal Jujur: Mulai $200 Raw untuk EHSS Solo / COMBO 2 / COMBO 3 · Mulai $300+ untuk COMBO 1 · Wajib $500+ Raw atau 20,000 USC Cent untuk EGB. Disarankan VPS Singapore 24/7.',
      bundleLabel: 'Termasuk EHSS + EFM + EGB',
    },
    calc: {
      eyebrow: 'KALKULATOR KURS LIVE',
      title: 'Konversi IDR → USDT & MYR Real-Time',
      subtitle:
        'Nominal Rupiah otomatis tersinkronisasi dengan paket lisensi pilihan Anda. Kurs USDT (BEP20) & MYR ditarik otomatis dan bisa disesuaikan manual.',
      statusLoading: 'Memuat kurs pasar terbaru...',
      statusLive: 'LIVE · Kurs pasar real-time (open.er-api.com)',
      statusFallback: 'OFFLINE FALLBACK · Menggunakan kurs referensi (dapat diedit)',
      statusManual: 'MANUAL · Menggunakan kurs kustom Anda',
      idrLabel: 'Harga Paket (IDR)',
      idrSub: 'Rupiah Indonesia (IDR)',
      idrRateLabel: 'Kurs 1 USD → IDR',
      myrRateLabel: 'Kurs 1 USD → MYR',
      totalLabel: 'Estimasi Pembayaran (QRIS / USDT / MYR)',
      note: 'Pembayaran QRIS memakai nominal Rupiah pas tanpa biaya kurs. Untuk USDT (BEP20) atau MYR, konfirmasikan nominal final bersama admin sebelum transfer.',
      goToPay: 'Lanjut ke Pembayaran',
    },
    payment: {
      eyebrow: 'METODE PEMBAYARAN',
      title: 'Checkout QRIS & USDT (BEP20)',
      subtitle: 'Scan langsung QRIS resmi Ethereaa Digital Service atau kirim via USDT (BEP20), lalu salin format aktivasi otomatis.',
      tabQris: 'QRIS Indonesia',
      tabUsdt: 'USDT (BEP20)',
      qrisTitle: 'QRIS Resmi Merchant',
      qrisWarningTitle: 'PERINGATAN ANTI-PENIPUAN',
      qrisWarningBody:
        'Pastikan nama merchant di aplikasi pembayaran terbaca "Ethereaa Digital Service" (NMID: ID1026639950157) sebelum konfirmasi PIN. Admin @EthereaaVision tidak pernah meminta OTP atau password MT5.',
      qrisScanHint: 'Scan QRIS resmi di atas menggunakan Mobile Banking atau e-wallet Anda sesuai nominal paket.',
      qrisDownloadBtn: 'Unduh Gambar QRIS (untuk Galeri HP)',
      qrisNote: 'Mendukung BCA, Mandiri, BRI, BNI, BSI, GoPay, OVO, DANA, ShopeePay, dan LinkAja.',
      usdtNetwork: 'JARINGAN: BNB SMART CHAIN (BEP20)',
      usdtCopy: 'Salin Alamat Wallet',
      usdtCopied: 'Alamat Tersalin ✓',
      usdtWarningTitle: 'HANYA JARINGAN BEP20 (BSC)',
      usdtWarningBody:
        'Mengirim melalui ERC20, TRC20, atau jaringan lain dapat menyebabkan aset hilang permanen. Pastikan jaringan BNB Smart Chain (BEP20) sebelum kirim.',
      usdtParity: '1 USDT = 1 USD · Nominal USDT otomatis dihitung dari kurs live.',
      mt5IdLabel: 'Nomor Akun MT5 Anda (Opsional untuk format otomatis)',
      mt5IdPlaceholder: 'Contoh: 128998648',
      formatTitle: 'Format Pesan Konfirmasi Otomatis',
      copyCmd: 'Salin Format',
      copiedCmd: 'Format Tersalin ✓',
      stepsTitle: 'Prosedur Aktivasi Lisensi',
      steps: [
        'Scan QRIS Ethereaa Digital Service (atau kirim USDT BEP20) sesuai nominal paket pilihan.',
        'Simpan tangkapan layar bukti transfer yang berhasil.',
        'Kirim bukti pembayaran beserta format konfirmasi di bawah ke @EthereaaVision untuk penerbitan file lisensi MT5.',
      ],
      confirmBtn: 'Konfirmasi via Telegram (@EthereaaVision)',
    },
    contact: {
      eyebrow: 'DESK RESMI',
      title: 'Konsultasi Modal & Setup VPS',
      subtitle:
        'Bingung memilih antara COMBO 2 ($200), COMBO 1 ($300+), atau EGB Cent? Diskusikan langsung dengan desk teknis kami.',
      role: 'Etherea Quant Technical Desk',
      btn: 'Hubungi via Telegram',
      hours: 'Layanan 08:00–22:00 WITA · Tanpa spam & tanpa janji profit tetap.',
    },
    faq: {
      eyebrow: 'PERTANYAAN UMUM',
      title: 'Transparansi Teknis & Risiko',
      subtitle: 'Jawaban jujur sebelum Anda memutuskan menjalankan modal sungguhan.',
      items: [
        {
          q: 'Apa perbedaan utama EHSS, EFM, dan EGB?',
          a: 'EHSS v6.21 adalah scalper mean-reversion M1 berfrekuensi tinggi (8.888 trade/2th, single-shot 0.01 lot). EFM v1.10 adalah mesin momentum pullback Fibonacci M15 (510 trade/2th, 2-layer limit 0.236 & 0.382) yang terbukti profit di 2022–2024 dan 2024–2026. EGB adalah trend-breakout H1 Donchian-28 + H4 dengan profit factor tinggi (1.44) di pasar tren kuat, khusus modal $500+ atau Cent.',
        },
        {
          q: 'Kenapa COMBO 2 (EHSS + EFM-04) yang dipasang live di akun $200?',
          a: 'Karena korelasi bulanan EHSS dan EFM mendekati nol (r ≈ +0.01). Saat digabungkan pada uji 161,5 juta real ticks pasca-komisi $7/lot, COMBO 2 mencetak +$801.56 (+400.8%), menaikkan bulan hijau menjadi 18/24, menghasilkan rasio Calmar tertinggi (4.62), dan 100% Zero Margin Call pada semua titik cold-start $200.',
        },
        {
          q: 'Kenapa EGB tidak disarankan untuk akun $200 Raw?',
          a: 'Kejujuran risiko adalah prioritas kami. Pada audit MT5 real ticks, EGB memiliki Balance DD $273.98 dan floating Equity DD $515.70 — artinya cold-start di akun $200 Raw berpotensi Margin Call (-$73.98). Selain itu, EGB rugi -$123.98 di rezim sideways 2022–2024. Gunakan EGB hanya di modal ≥ $500 Raw atau akun Cent 20,000 USC.',
        },
        {
          q: 'Apakah angka performa sudah dipotong spread dan komisi broker?',
          a: 'Ya. Seluruh audit menggunakan data tick asli MT5 (Model=4, 100% quality) dan sudah dikurangi komisi penuh Exness Raw Spread sebesar $7,00 per 1,00 lot ($0,07 per 0,01 lot) pada setiap transaksi.',
        },
        {
          q: 'Apakah EA ini menggunakan Martingale atau Grid tanpa SL?',
          a: 'Tidak sama sekali. EHSS dan EGB adalah 100% single-shot dengan Hard Stop-Loss di setiap posisi. EFM memakai maksimal 2 layer limit terukur (EFM-04) atau 1 layer (EFM-06) yang semuanya berbagi Unified Hard SL di Fibonacci 0.786 dengan batas cap $6.',
        },
        {
          q: 'Bagaimana perlindungan terhadap berita besar seperti NFP, CPI, dan FOMC?',
          a: 'Baik EHSS v6.21 maupun EFM v1.10 dilengkapi modul MQL5 Native Economic Calendar News Filter. Otomatis menghentikan entry baru 30 menit sebelum hingga 30 menit sesudah berita USD High-Impact, dan EFM otomatis membatalkan pending limit yang menggantung sebelum berita rilis.',
        },
        {
          q: 'Broker dan jenis akun apa yang direkomendasikan?',
          a: 'Untuk EHSS dan COMBO 2, sangat disarankan akun Raw Spread / Zero Spread (seperti Exness Raw Spread dengan komisi ≤ $7/lot dan spread XAUUSD tipis) plus VPS berlokasi di Singapore agar eksekusi M1 optimal.',
        },
        {
          q: 'Apakah ada jaminan profit pasti setiap bulan?',
          a: 'Tidak ada. Trading CFD/XAUUSD mengandung risiko kehilangan modal. Bahkan di portofolio terbaik kami (COMBO 2), masih terdapat 6 dari 24 bulan merah dan hari terburuk historis -$37.70. Gunakan hanya dana dingin yang siap menanggung fluktuasi drawdown.',
        },
      ],
    },
    finalCta: {
      title: 'Siap Beralih ke Eksekusi XAUUSD Berbasis Data?',
      subtitle:
        'Pelajari parameter lengkap di Audit Lab atau konsultasikan alokasi modal terbaik antara EHSS, EFM, EGB, dan COMBO 2 bersama desk kami.',
      primary: 'Konsultasi Desk Telegram',
      secondary: 'Buka Audit Lab',
    },
    footer: {
      tagline: 'Ekosistem Algoritmik XAUUSD MetaTrader 5 · EHSS · EFM · EGB',
      rights: '© 2026 Etherea Quant Suite. Seluruh hak cipta dilindungi.',
      riskLink: 'Pengungkapan Risiko',
      privacyLink: 'Privasi & Ketentuan',
      disclaimerTitle: 'PERINGATAN RISIKO PENTING',
      disclaimerBody:
        'Trading instrumen berleverage seperti XAUUSD (CFD/Forex) memiliki risiko kerugian signifikan dan tidak cocok untuk semua investor. Kinerja historis — baik hasil backtest real-tick maupun performa akun live — tidak menjamin hasil di masa mendatang. Etherea Quant Suite menyediakan perangkat lunak otomasi trading, bukan nasihat keuangan atau pengelolaan dana titipan.',
    },
    dialogs: {
      close: 'Tutup',
      legalTitle: 'Pengungkapan Risiko, Privasi & Ketentuan Penggunaan',
      specsTitle: 'Lembar Parameter Teknis Mesin',
    },
  },

  en: {
    nav: {
      why: 'Methodology',
      engines: '3 Engines',
      features: 'Architecture',
      audit: 'Audit Lab',
      pricing: 'Licensing',
      calculator: 'Calculator',
      payment: 'Payment',
      faq: 'FAQ',
      cta: 'Telegram Desk',
      menuLabel: 'Open navigation menu',
    },
    hero: {
      pill: 'ETHEREA QUANT SUITE · XAUUSD MT5',
      titlePrefix: 'Three Audited Gold ',
      titleHighlight: 'Engines',
      titleSuffix: ', Zero Hype.',
      subtitle:
        'An institutional-style MetaTrader 5 algorithmic ecosystem built specifically for XAUUSD — uniting EHSS (M1 Scalper), EFM (M15 Fibo Momentum), and EGB (H1/H4 Breakout). Every metric is audited on 161.5M genuine real ticks post-exact $7.00/lot commission, complete with candid Blind OOS disclosures.',
      ctaPrimary: 'Explore Audit Lab',
      ctaSecondary: 'View License Tiers',
      trust: [
        '161.5M MT5 Real Ticks',
        'Post-$7.00/Lot Commission',
        'Zero Martingale / Grid',
        'Live 24/7 on Singapore VPS',
      ],
      kpis: [
        { value: '3 Engines', label: 'EHSS · EFM · EGB' },
        { value: '+$801.56', label: 'COMBO 2 24M Net ($200)' },
        { value: '99.70%', label: 'Positive Bootstrap' },
        { value: 'r ≈ 0.01', label: 'EHSS vs EFM Corr' },
      ],
      liveBannerTitle: 'Verified Live VPS Telemetry',
      liveBannerMeta: 'COMBO 2 (EHSS v6.21 + EFM-04) · Exness-MT5Real7 · $200 → $216.38 (+8.19%) · MQL5 News Shield Active',
    },
    why: {
      eyebrow: 'WHY ETHEREA QUANT',
      title: 'Stop Relying on Single-Regime Bots & Broken Proof Screenshots',
      subtitle:
        'Most retail EA sites omit broker commissions, rely on interpolated bar tests, and flash fake buyer popups. We publish reconciled tick data and explicit capital guardrails.',
      cardTitle: 'Institutional Audit Discipline for Independent Traders',
      points: [
        {
          title: 'Full $7.00/Lot Commission Deducted Upfront',
          body: 'Every published EHSS, EFM, and EGB return reflects exact Exness Raw Spread commissions ($0.07 per 0.01 lot) across 161.5 million genuine ticks.',
        },
        {
          title: 'Three Uncorrelated Gold Market Regimes',
          body: 'EHSS harvests M1 exhaustion mean-reversion, EFM captures M15 momentum pullbacks, and EGB rides H1/H4 macro breakouts with near-zero monthly return correlation.',
        },
        {
          title: 'Radical Candor on Drawdowns & Weak Regimes',
          body: 'We publish full 2022–2024 Blind OOS numbers — including an explicit warning that EGB is unsafe for $200 Raw cold-start and requires $500+ or Cent accounts.',
        },
        {
          title: 'Strict Hard SL & Built-In MQL5 USD News Shield',
          body: 'Zero martingale or blind grid recovery. Every position carries a hard stop-loss backed by native MT5 calendar blocking (-30/+30 min around High-Impact USD releases).',
        },
        {
          title: '1-Click Low-Latency VPS Deployment',
          body: 'Delivered with audited .set presets, isolated Magic Numbers per engine, and an interactive cold-start simulator so capital sizing is clear before going live.',
        },
      ],
    },
    engines: {
      eyebrow: '3-ENGINE ECOSYSTEM + LIVE PORTFOLIO',
      title: 'Inspect EHSS, EFM, EGB & COMBO 2 Synergy',
      subtitle:
        'Switch engine tabs below to review entry mechanics, lot ceilings, news shielding, and verified capital thresholds.',
      openSpecs: 'Inspect Technical Sheet',
      selectForCalc: 'Calculate License Cost',
      metrics: {
        net: '24M Net (Post-$7/lot)',
        pf: 'Profit Factor',
        dd: 'Max DD ($ / %)',
        boot: 'Positive Bootstrap',
        gm: 'Green Months',
        trades: 'Total Trades',
      },
    },
    features: {
      eyebrow: 'ENGINEERING ARCHITECTURE',
      title: 'Built to Survive Gold Microstructure Volatility',
      subtitle: 'Six defensive layers embedded natively inside our MQL5 codebase.',
      items: [
        {
          title: 'Native MQL5 USD News Shield',
          body: 'Reads CPI, NFP, and FOMC events directly from MT5 servers — halting fresh entries ±30 minutes around releases and auto-canceling resting pending limits.',
        },
        {
          title: 'Single-Shot & Bounded Micro Lots',
          body: 'EHSS and EGB execute strictly single-shot 0.01 lots. EFM caps exposure to 2 measured limit layers sharing one unified SL at Fibonacci 0.786.',
        },
        {
          title: 'Cold-Start Stress Auditing',
          body: 'Every configuration is stress-tested across all historical start dates to confirm Zero Margin Call even when entering immediately ahead of peak drawdown.',
        },
        {
          title: 'Cross-Timeframe Uncorrelation (M1 · M15 · H1)',
          body: 'Pairing EHSS with EFM-04 (COMBO 2) boosts green months to 18/24 (75%) and achieves the portfolio-leading 4.62 Calmar ratio.',
        },
        {
          title: 'Spread Guard & Liquid Session Gate',
          body: 'Automatically pauses execution outside the liquid 07:00–19:00 UTC window and rejects fills during abnormal broker spread spikes.',
        },
        {
          title: 'Isolated Magic Number Architecture',
          body: 'Each engine manages independent Magic Numbers so EHSS and EFM run side by side cleanly on a single MT5 Hedge account.',
        },
      ],
    },
    steps: {
      eyebrow: 'DEPLOYMENT WORKFLOW',
      title: '3 Steps to Launch Etherea Suite',
      subtitle: 'Streamlined from capital validation to 24/7 VPS execution.',
      items: [
        {
          title: 'Validate Capital & Profile',
          body: 'Use the Audit Lab simulator to match your deposit (COMBO 2 from $200 Raw, COMBO 1 from $300+, EGB from $500+ Raw or 20k USC Cent).',
        },
        {
          title: 'Activate Your MT5 License',
          body: 'Complete QRIS or USDT (BEP20) settlement and send the auto-generated MT5 account confirmation to our official Telegram Desk.',
        },
        {
          title: 'Deploy 1-Click VPS Bundle',
          body: 'Attach the compiled .ex5 + audited .set presets onto XAUUSD charts in a Singapore MT5 VPS, enable Algo Trading, and monitor 24/7.',
        },
      ],
    },
    audit: {
      eyebrow: 'TRANSPARENT AUDIT LAB',
      title: 'Interactive Real-Tick Equity & Drawdown Lab',
      subtitle:
        'No broken 404 proof images or cherry-picked claims. Every curve below is generated directly from MT5 Model=4 real-tick exports after full $7.00/lot commission.',
      regimeSuper: '2024–2026 Real Ticks (161.5M)',
      regimeBlind: '2022–2024 Blind OOS',
      depositLabel: 'Simulate Starting Capital:',
      exportBtn: 'Download Audit Summary (JSON)',
      exportDone: 'Audit JSON Exported',
      chartTitle: 'Cumulative Equity Curve (USD)',
      heatmapTitle: 'Monthly PnL Distribution (USD)',
      tableCaption: '24-Month Audited Comparison Matrix (Exness Raw $7/lot · 161.5M Real Ticks)',
      tableHeaders: ['Engine / Portfolio', 'Trades', 'Win Rate', 'PF', '24M Net', 'Max DD ($)', 'Bootstrap'],
      safeBadge: 'COLD-START SAFE (ZERO MC)',
      warnBadge: 'GUARDRAIL: UNDERCAPITALIZED',
      blindUnavailable:
        'Note: The 2022–2024 Blind OOS dataset is specifically audited for EFM v1.10 (+$133.19, 99.0% Boot) and EGB (-$123.98, sideways regime). Select EFM or EGB to inspect 2022–2024 curves.',
      hoverHint: 'Hover or focus any monthly bar to inspect exact monthly PnL and cumulative equity.',
    },
    pricing: {
      eyebrow: 'MT5 LICENSING TIERS',
      title: 'Choose Your Suite License',
      subtitle:
        'Every tier unlocks all three engines (EHSS + EFM + EGB) plus audited presets. Selecting a tier auto-fills the currency calculator and checkout command.',
      selectBtn: 'Select Tier',
      selectedBtn: 'Selected ✓',
      advisory:
        'Honest Capital Advisory: Start at $200 Raw for EHSS Solo / COMBO 2 / COMBO 3 · $300+ for COMBO 1 · Mandatory $500+ Raw or 20,000 USC Cent for EGB. 24/7 Singapore VPS recommended.',
      bundleLabel: 'Includes EHSS + EFM + EGB',
    },
    calc: {
      eyebrow: 'LIVE FX CALCULATOR',
      title: 'Instant IDR → USDT & MYR Conversion',
      subtitle:
        'Your chosen license IDR tier syncs automatically. Live USDT (BEP20) and MYR equivalents load from open.er-api.com and remain editable.',
      statusLoading: 'Fetching live FX rates...',
      statusLive: 'LIVE · Real-time market FX (open.er-api.com)',
      statusFallback: 'OFFLINE FALLBACK · Reference FX rates (editable)',
      statusManual: 'MANUAL · Using your custom FX rates',
      idrLabel: 'Package Price (IDR)',
      idrSub: 'Indonesian Rupiah (IDR)',
      idrRateLabel: '1 USD → IDR Rate',
      myrRateLabel: '1 USD → MYR Rate',
      totalLabel: 'Estimated Payable (QRIS / USDT / MYR)',
      note: 'Indonesian QRIS settles at the exact Rupiah price with zero FX spread. For USDT (BEP20) or MYR transfers, confirm the final amount with our desk first.',
      goToPay: 'Proceed to Payment',
    },
    payment: {
      eyebrow: 'PAYMENT METHODS',
      title: 'QRIS & USDT (BEP20) Settlement',
      subtitle: 'Scan the official Ethereaa Digital Service QRIS or settle via USDT (BEP20), then copy the auto-built MT5 activation string.',
      tabQris: 'QRIS Indonesia',
      tabUsdt: 'USDT (BEP20)',
      qrisTitle: 'Official Merchant QRIS',
      qrisWarningTitle: 'ANTI-SCAM VERIFICATION',
      qrisWarningBody:
        'Confirm the merchant displays as "Ethereaa Digital Service" (NMID: ID1026639950157) prior to approving payment. @EthereaaVision never asks for OTPs or MT5 passwords.',
      qrisScanHint: 'Scan the official QRIS code above with any Indonesian banking app or e-wallet.',
      qrisDownloadBtn: 'Download QRIS Image (Mobile Gallery)',
      qrisNote: 'Compatible with major Indonesian banking apps and e-wallets (BCA, Mandiri, BRI, BNI, GoPay, OVO, DANA).',
      usdtNetwork: 'NETWORK: BNB SMART CHAIN (BEP20)',
      usdtCopy: 'Copy Wallet Address',
      usdtCopied: 'Address Copied ✓',
      usdtWarningTitle: 'BEP20 (BSC) NETWORK ONLY',
      usdtWarningBody:
        'Sending via ERC20, TRC20, or unsupported chains will permanently burn funds. Double-check BNB Smart Chain (BEP20) before sending.',
      usdtParity: '1 USDT = 1 USD · Exact USDT equivalent updates from live FX.',
      mt5IdLabel: 'Your MT5 Account Number (Optional for auto-command)',
      mt5IdPlaceholder: 'Example: 128998648',
      formatTitle: 'Auto-Generated Confirmation Command',
      copyCmd: 'Copy Command',
      copiedCmd: 'Command Copied ✓',
      stepsTitle: 'Activation Steps',
      steps: [
        'Scan the Ethereaa Digital Service QRIS (or transfer USDT BEP20) for your selected package.',
        'Save your completed transfer receipt screenshot.',
        'Send the receipt along with the formatted activation string below to @EthereaaVision to issue your MT5 license.',
      ],
      confirmBtn: 'Confirm via Telegram (@EthereaaVision)',
    },
    contact: {
      eyebrow: 'OFFICIAL DESK',
      title: 'Capital Sizing & VPS Onboarding',
      subtitle:
        'Deciding between COMBO 2 ($200), COMBO 1 ($300+), or EGB on Cent? Reach out directly to our technical desk.',
      role: 'Etherea Quant Technical Desk',
      btn: 'Chat on Telegram',
      hours: 'Desk hours 08:00–22:00 WITA (UTC+8) · Zero hype, transparent engineering.',
    },
    faq: {
      eyebrow: 'FREQUENT QUESTIONS',
      title: 'Technical & Risk Clarity',
      subtitle: 'Straight answers before committing live capital.',
      items: [
        {
          q: 'How do EHSS, EFM, and EGB differ from one another?',
          a: 'EHSS v6.21 is a high-frequency M1 exhaustion mean-reversion scalper (8,888 trades/2yr, single-shot 0.01 lot). EFM v1.10 is an M15 Fibonacci momentum pullback engine (510 trades/2yr, 2 limit layers at 0.236 & 0.382) proven positive across both 2022–2024 and 2024–2026. EGB is an H1 Donchian-28 + H4 swing breakout engine (PF 1.44 in strong trends), reserved for $500+ Raw or Cent capital.',
        },
        {
          q: 'Why is COMBO 2 (EHSS + EFM-04) deployed live on the $200 account?',
          a: 'Monthly returns between EHSS and EFM are virtually uncorrelated (r ≈ +0.01). Combined across 161.5M real ticks post-$7/lot commission, COMBO 2 delivers +$801.56 (+400.8%), lifts green months to 18/24, achieves our highest Calmar ratio (4.62), and maintains Zero Margin Call across all $200 cold-start dates.',
        },
        {
          q: 'Why do you warn against running EGB on a $200 Raw account?',
          a: 'Honest risk engineering comes first. On MT5 real ticks, EGB reached $273.98 balance DD and $515.70 equity DD — meaning a $200 Raw cold-start risks Margin Call (-$73.98 worst-case). EGB also lost -$123.98 during the sideways 2022–2024 blind period. Only allocate EGB to ≥ $500 Raw or 20,000 USC Cent accounts.',
        },
        {
          q: 'Are broker spreads and commissions included in your audit figures?',
          a: 'Yes. All figures come from MT5 100% Real Ticks (Model=4) with exact Exness Raw Spread commissions of $7.00 per standard lot ($0.07 per 0.01 lot) deducted from every single closed trade.',
        },
        {
          q: 'Do any Etherea engines use Martingale or open-ended Grid recovery?',
          a: 'Never. EHSS and EGB are strictly single-shot with hard Stop-Losses on every order. EFM uses at most 2 bounded limit layers (EFM-04) or 1 layer (EFM-06), all sharing one Unified Hard SL at Fibonacci 0.786 capped at $6.',
        },
        {
          q: 'How are high-impact macro news events (CPI, NFP, FOMC) handled?',
          a: 'Both EHSS v6.21 and EFM v1.10 integrate native MQL5 Economic Calendar filtering, blocking new entries ±30 minutes around High-Impact USD events and auto-canceling pending limits ahead of news.',
        },
        {
          q: 'What broker account type and infrastructure are recommended?',
          a: 'For EHSS and COMBO 2, use a Raw Spread / Zero Spread MT5 Hedge account (commission ≤ $7/lot, tight XAUUSD spreads) running 24/7 on a low-latency Singapore VPS.',
        },
        {
          q: 'Do you guarantee fixed monthly profits?',
          a: 'No. Leveraged XAUUSD trading carries substantial risk of loss. Even our flagship COMBO 2 experienced 6 red months out of 24 and a -$37.70 worst single day. Only deploy risk capital you can afford to hold through drawdowns.',
        },
      ],
    },
    finalCta: {
      title: 'Ready for Verifiable XAUUSD Algorithmic Execution?',
      subtitle:
        'Explore the full real-tick datasets in Audit Lab or consult our desk to align EHSS, EFM, EGB, and COMBO 2 with your account size.',
      primary: 'Consult Telegram Desk',
      secondary: 'Open Audit Lab',
    },
    footer: {
      tagline: 'Institutional XAUUSD MetaTrader 5 Ecosystem · EHSS · EFM · EGB',
      rights: '© 2026 Etherea Quant Suite. All rights reserved.',
      riskLink: 'Risk Disclosure',
      privacyLink: 'Privacy & Terms',
      disclaimerTitle: 'HIGH-RISK TRADING DISCLOSURE',
      disclaimerBody:
        'Trading leveraged instruments such as XAUUSD (CFDs/Forex) carries a high level of risk and may not be suitable for all investors. Past performance — including real-tick backtests and live VPS snapshots — does not guarantee future results. Etherea Quant Suite provides trading software licenses only and does not offer financial advice or managed funds.',
    },
    dialogs: {
      close: 'Close',
      legalTitle: 'Risk Disclosure, Privacy Policy & Terms of Use',
      specsTitle: 'Engine Technical Parameter Sheet',
    },
  },
};
