export type Lang = 'id' | 'en';

export interface Dict {
  nav: {
    why: string;
    engines: string;
    features: string;
    audit: string;
    pricing: string;
    calculator: string;
    checkout: string;
    faq: string;
    cta: string;
    menuLabel: string;
    backHome: string;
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
    sizingBadge: string;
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
    checkoutCta: string;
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
  checkoutGate: {
    eyebrow: string;
    title: string;
    subtitle: string;
    qrisPill: string;
    usdtPill: string;
    waPill: string;
    btn: string;
  };
  checkout: {
    eyebrow: string;
    title: string;
    subtitle: string;
    tierHeading: string;
    buyerHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    mt5IdLabel: string;
    mt5IdPlaceholder: string;
    methodHeading: string;
    tabQris: string;
    tabUsdt: string;
    qrisWarningTitle: string;
    qrisWarningBody: string;
    qrisScanHint: string;
    qrisDownloadBtn: string;
    qrisNote: string;
    usdtNetwork: string;
    usdtExactLabel: string;
    usdtCopy: string;
    usdtCopied: string;
    usdtWarningTitle: string;
    usdtWarningBody: string;
    usdtParity: string;
    templateHeading: string;
    copyTemplate: string;
    copiedTemplate: string;
    stepsTitle: string;
    steps: [string, string, string];
    confirmWaBtn: string;
    summaryTotal: string;
  };
  contact: {
    eyebrow: string;
    title: string;
    subtitle: string;
    role: string;
    btn: string;
    hours: string;
    consultMsg: string;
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
      why: 'Keunggulan',
      engines: '3 Mesin EA',
      features: 'Arsitektur',
      audit: 'Audit Lab',
      pricing: 'Lisensi',
      calculator: 'Kalkulator',
      checkout: 'Checkout',
      faq: 'FAQ',
      cta: 'WhatsApp Admin',
      menuLabel: 'Buka menu navigasi',
      backHome: 'Kembali ke Beranda',
    },
    hero: {
      pill: 'ETHEREAA DIGITAL SERVICE · XAUUSD MT5 SUITE',
      titlePrefix: 'Otomasi Trading Emas ',
      titleHighlight: 'Presisi',
      titleSuffix: ', Teruji 161,5 Juta Real Ticks.',
      subtitle:
        'Satu ekosistem Expert Advisor MetaTrader 5 kelas institusi untuk XAUUSD — menggabungkan EHSS (M1 High-Speed Scalper), EFM (M15 Fibo Momentum), dan EGB (H1/H4 Trend Breakthrough). Seluruh performa telah diaudit pasca-komisi broker penuh dengan proteksi MQL5 USD News Shield otomatis.',
      ctaPrimary: 'Mulai Order & Checkout',
      ctaSecondary: 'Lihat Data Audit Lab',
      trust: [
        '161,5 Juta Real Ticks MT5',
        'Net Pasca-Komisi $7,00/Lot',
        'Strict Hard SL · Tanpa Martingale',
        'Live 24/7 di VPS Singapore',
      ],
      kpis: [
        { value: '3 Mesin', label: 'EHSS · EFM · EGB' },
        { value: '+$801.56', label: 'COMBO 2 Net 24M ($200)' },
        { value: '99.70%', label: 'Bootstrap Positif' },
        { value: '18 / 24', label: 'Bulan Hijau (75%)' },
      ],
      liveBannerTitle: 'Status Live VPS Terverifikasi',
      liveBannerMeta: 'COMBO 2 (EHSS v6.21 + EFM-04) · Exness-MT5Real7 · $200 → $216.38 (+8.19%) · News Shield Aktif',
    },
    why: {
      eyebrow: 'KENAPA ETHEREAA DIGITAL SERVICE',
      title: 'Tiga Strategi Saling Menguatkan dalam Satu Ekosistem',
      subtitle:
        'Daripada bergantung pada satu pola pasar atau robot martingale berisiko tinggi, Ethereaa Digital Service menghadirkan 3 mesin XAUUSD dengan karakter berbeda yang dirancang untuk pertumbuhan jangka panjang.',
      cardTitle: 'Standar Rekayasa Algoritmik untuk Trader Modern',
      points: [
        {
          title: 'Sinergi Tiga Karakter Pasar XAUUSD (M1 · M15 · H1/H4)',
          body: 'EHSS memanen ritme scalping cepat M1, EFM menangkap momentum retracement Fibonacci M15, dan EGB mengoptimalkan ekspansi tren besar H1/H4 dengan korelasi bulanan hampir nol.',
        },
        {
          title: 'Angka Net Bersih Pasca-Komisi $7,00/Lot',
          body: 'Seluruh data performa yang Anda lihat sudah menghitung spread dan komisi Exness Raw Spread penuh pada 161,5 juta tick asli MT5 — realistis dan siap diuji ulang.',
        },
        {
          title: 'Strict Hard Stop-Loss & Zero Martingale',
          body: 'Tidak ada averaging agresif atau grid tanpa batas. Setiap posisi dikunci Hard SL terukur untuk melindungi ekuitas akun Anda di segala volatilitas emas.',
        },
        {
          title: 'MQL5 Calendar USD News Shield Otomatis',
          body: 'Tersinkronisasi langsung dengan kalender ekonomi server MT5 — otomatis menghentikan entry baru 30 menit sebelum & sesudah CPI, NFP, dan FOMC.',
        },
        {
          title: 'Paket 1-Klik VPS + Pendampingan WhatsApp Langsung',
          body: 'Tersedia file .ex5, preset .set teruji untuk modal $200 hingga $500+/Cent, serta panduan setup langsung bersama tim Ethereaa Digital Service via WhatsApp.',
        },
      ],
    },
    engines: {
      eyebrow: 'EKOSISTEM 3 MESIN + PORTOFOLIO LIVE',
      title: 'Eksplorasi EHSS, EFM, EGB & Sinergi COMBO 2',
      subtitle:
        'Bandingkan karakter masing-masing mesin dan temukan kombinasi paling pas untuk ukuran akun serta gaya pertumbuhan Anda.',
      openSpecs: 'Lihat Parameter Teknis',
      selectForCalc: 'Pesan Lisensi Sekarang',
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
      eyebrow: 'ARSITEKTUR PROTEKSI',
      title: 'Enam Lapisan Pengaman Bawaan di Kode MQL5',
      subtitle: 'Dirancang sejak awal khusus untuk karakter likuiditas dan volatilitas XAUUSD.',
      items: [
        {
          title: 'MQL5 Calendar USD News Shield',
          body: 'Membaca jadwal CPI, NFP, dan FOMC langsung dari server MT5 — menonaktifkan entry baru ±30 menit sekitar berita besar dan otomatis membersihkan pending order.',
        },
        {
          title: 'Single-Shot & Mikro Lot Terkendali',
          body: 'EHSS dan EGB mengeksekusi 100% single-shot 0.01 lot. EFM membatasi 2 layer limit Fibonacci presisi dengan satu Unified SL terukur di 0.786.',
        },
        {
          title: 'Simulasi Cold-Start Teruji',
          body: 'Setiap profil diverifikasi pada seluruh tanggal mulai historis untuk memastikan ketahanan akun tetap optimal sejak hari pertama aktif di VPS.',
        },
        {
          title: 'Diversifikasi Lintas Timeframe',
          body: 'Menggabungkan EHSS (M1) dan EFM-04 (M15) dalam COMBO 2 mendongkrak konsistensi ke 18/24 bulan hijau (75%) dengan rasio Calmar 4.62.',
        },
        {
          title: 'Spread Guard & Session Window',
          body: 'Hanya aktif pada jam likuiditas puncak 07:00–19:00 UTC (15:00–03:00 WITA) serta memfilter lonjakan spread broker yang tidak efisien.',
        },
        {
          title: 'Magic Number Terisolasi Rapi',
          body: 'Setiap mesin berjalan dengan Magic Number terpisah sehingga COMBO 2 (EHSS + EFM) bisa beroperasi bersamaan di satu akun Hedge tanpa bentrok.',
        },
      ],
    },
    steps: {
      eyebrow: 'ALUR AKTIVASI CEPAT',
      title: '3 Langkah Mulai Bersama Ethereaa Digital Service',
      subtitle: 'Proses aktivasi ringkas — dari pemilihan paket hingga robot aktif 24/7 di VPS.',
      items: [
        {
          title: 'Pilih Paket & Masuk Halaman Checkout',
          body: 'Tentukan durasi lisensi sesuai kebutuhan (mulai Rp 199rb untuk 7 hari), lalu lanjutkan ke halaman Checkout khusus.',
        },
        {
          title: 'Bayar via QRIS Resmi atau USDT (BEP20)',
          body: 'Selesaikan pembayaran lewat QRIS Ethereaa Digital Service atau USDT BEP20, lalu kirim bukti transfer via template WhatsApp otomatis.',
        },
        {
          title: 'Pasang Preset 1-Klik di VPS MT5',
          body: 'Terima file .ex5 + preset .set sesuai ukuran modal Anda, pasang di MT5 VPS Singapore, dan nikmati eksekusi otomatis 24/7.',
        },
      ],
    },
    audit: {
      eyebrow: 'TRANSPARENT AUDIT LAB',
      title: 'Kurva Ekuitas & Simulator Skala Modal',
      subtitle:
        'Seluruh grafik dirender langsung dari hasil uji MT5 Strategy Tester Model=4 (161,5 juta real ticks pasca-komisi $7,00/lot). Pilih mesin & ukuran deposit untuk melihat proyeksi historis.',
      regimeSuper: '2024–2026 Real Ticks (161.5M)',
      regimeBlind: '2022–2024 Blind OOS',
      depositLabel: 'Simulasi Modal Awal:',
      exportBtn: 'Unduh Ringkasan Audit (JSON)',
      exportDone: 'JSON Audit Diunduh',
      chartTitle: 'Kurva Ekuitas Kumulatif (USD)',
      heatmapTitle: 'Distribusi PnL Bulanan (USD)',
      tableCaption: 'Matriks Performa 24 Bulan (Exness Raw $7/lot · 161.5M Real Ticks)',
      tableHeaders: ['Mesin / Portofolio', 'Trades', 'Win Rate', 'PF', 'Net 24M', 'Max DD ($)', 'Bootstrap'],
      safeBadge: 'PROFIL MODAL OPTIMAL (ZERO MC)',
      sizingBadge: 'REKOMENDASI SKALA MODAL',
      blindUnavailable:
        'Info: Uji Blind OOS 2022–2024 tersedia khusus untuk melihat konsistensi jangka panjang EFM v1.10 (+$133.19, Boot 99.0%) dan profil rezim EGB. Klik tab EFM atau EGB untuk melihat datanya.',
      hoverHint: 'Arahkan kursor atau sentuh batang bulan untuk detail PnL & saldo kumulatif.',
    },
    pricing: {
      eyebrow: 'PAKET LISENSI MT5',
      title: 'Pilih Durasi Lisensi Ethereaa Suite',
      subtitle:
        'Satu lisensi langsung membuka akses ketiga mesin (EHSS + EFM + EGB) beserta seluruh preset .set teruji. Klik paket pilihan Anda untuk langsung menuju halaman Checkout.',
      selectBtn: 'Pesan Sekarang →',
      selectedBtn: 'Lanjut Checkout →',
      advisory:
        'Panduan Alokasi Modal: Mulai $200 Raw untuk EHSS Solo / COMBO 2 / COMBO 3 · Mulai $300+ untuk COMBO 1 · Mulai $500+ Raw atau 20,000 USC Cent untuk EGB. Disarankan VPS Singapore 24/7.',
      checkoutCta: 'Buka Halaman Checkout',
    },
    calc: {
      eyebrow: 'KALKULATOR KURS LIVE',
      title: 'Estimasi Pembayaran IDR, USDT & MYR',
      subtitle:
        'Cek estimasi pembayaran dalam Rupiah (QRIS), USDT (BEP20), dan Ringgit (MYR) secara real-time sebelum melanjutkan ke halaman Checkout.',
      statusLoading: 'Memuat kurs pasar terbaru...',
      statusLive: 'LIVE · Kurs pasar real-time (open.er-api.com)',
      statusFallback: 'OFFLINE FALLBACK · Menggunakan kurs referensi (dapat diedit)',
      statusManual: 'MANUAL · Menggunakan kurs kustom Anda',
      idrLabel: 'Harga Paket (IDR)',
      idrSub: 'Rupiah Indonesia (IDR)',
      idrRateLabel: 'Kurs 1 USD → IDR',
      myrRateLabel: 'Kurs 1 USD → MYR',
      totalLabel: 'Estimasi Pembayaran (QRIS / USDT / MYR)',
      note: 'Pembayaran QRIS memakai nominal Rupiah pas tanpa biaya kurs tambahan. Nominal USDT (BEP20) menyesuaikan kurs live saat transaksi.',
      goToPay: 'Lanjut ke Halaman Checkout →',
    },
    checkoutGate: {
      eyebrow: 'CHECKOUT AMAN & TERDEDIKASI',
      title: 'Siap Mengaktifkan Lisensi Anda?',
      subtitle:
        'Demi keamanan transaksi, QRIS Resmi Ethereaa Digital Service dan alamat USDT (BEP20) tersedia khusus di halaman Checkout lengkap dengan template konfirmasi WhatsApp otomatis.',
      qrisPill: 'QRIS Resmi Indonesia',
      usdtPill: 'USDT BNB Smart Chain (BEP20)',
      waPill: 'Konfirmasi Cepat WhatsApp',
      btn: 'Menuju Halaman Checkout →',
    },
    checkout: {
      eyebrow: 'CHECKOUT RESMI · ETHEREAA DIGITAL SERVICE',
      title: 'Selesaikan Pemesanan Lisensi MT5',
      subtitle:
        'Pilih durasi paket, tentukan metode pembayaran (QRIS atau USDT BEP20), lalu kirim konfirmasi melalui WhatsApp resmi +62 851-8703-4541.',
      tierHeading: '1. Pilih Paket Lisensi',
      buyerHeading: '2. Data Aktivasi (Untuk Template WhatsApp Otomatis)',
      nameLabel: 'Nama / Panggilan Anda (Opsional)',
      namePlaceholder: 'Contoh: Budi / Andi',
      mt5IdLabel: 'Nomor Akun MT5 (Opsional — bisa menyusul)',
      mt5IdPlaceholder: 'Contoh: 128998648',
      methodHeading: '3. Pilih Metode Pembayaran',
      tabQris: 'QRIS Indonesia (Rp)',
      tabUsdt: 'USDT / Crypto (BEP20)',
      qrisWarningTitle: 'VERIFIKASI MERCHANT RESMI',
      qrisWarningBody:
        'Pastikan nama merchant terbaca "Ethereaa Digital Service" (NMID: ID1026639950157) sebelum menyelesaikan pembayaran. Admin WhatsApp +62 851-8703-4541 tidak pernah meminta OTP atau password akun MT5.',
      qrisScanHint: 'Scan QRIS resmi di atas menggunakan Mobile Banking atau e-wallet sesuai nominal paket.',
      qrisDownloadBtn: 'Unduh Gambar QRIS ke HP',
      qrisNote: 'Mendukung BCA, Mandiri, BRI, BNI, BSI, GoPay, OVO, DANA, ShopeePay, dan LinkAja.',
      usdtNetwork: 'JARINGAN: BNB SMART CHAIN (BEP20)',
      usdtExactLabel: 'Estimasi Kirim USDT (BEP20):',
      usdtCopy: 'Salin Alamat Wallet',
      usdtCopied: 'Alamat Tersalin ✓',
      usdtWarningTitle: 'PASTIKAN JARINGAN BEP20 (BSC)',
      usdtWarningBody:
        'Kirim hanya melalui jaringan BNB Smart Chain (BEP20). Pengiriman lewat jaringan selain BEP20 tidak dapat dipulihkan.',
      usdtParity: '1 USDT = 1 USD · Nominal USDT mengikuti kurs real-time.',
      templateHeading: '4. Preview Template Pesan Konfirmasi WhatsApp',
      copyTemplate: 'Salin Template',
      copiedTemplate: 'Template Tersalin ✓',
      stepsTitle: 'Langkah Konfirmasi Cepat',
      steps: [
        'Selesaikan pembayaran via QRIS Ethereaa Digital Service atau transfer USDT (BEP20) sesuai nominal di atas.',
        'Simpan bukti transaksi (screenshot) yang sudah berhasil.',
        'Klik tombol hijau "Kirim Konfirmasi via WhatsApp" di bawah — pesan sudah terisi otomatis, tinggal lampirkan bukti transfer.',
      ],
      confirmWaBtn: 'Kirim Konfirmasi via WhatsApp (+62 851-8703-4541)',
      summaryTotal: 'Total Tagihan Paket',
    },
    contact: {
      eyebrow: 'LAYANAN PELANGGAN RESMI',
      title: 'Konsultasi Paket & Setup VPS via WhatsApp',
      subtitle:
        'Ingin diskusi pemilihan mesin (EHSS, EFM, EGB, atau COMBO 2), rekomendasi modal, atau bantuan instalasi VPS MT5? Hubungi admin resmi kami langsung di WhatsApp.',
      role: 'Official Admin · Ethereaa Digital Service',
      btn: 'Chat WhatsApp Sekarang',
      hours: 'Layanan aktif 08:00–22:00 WITA · Respon cepat & ramah.',
      consultMsg:
        'Halo Admin Ethereaa Digital Service, saya tertarik konsultasi mengenai paket EA XAUUSD (EHSS / EFM / EGB / COMBO 2) dan rekomendasi modalnya.',
    },
    faq: {
      eyebrow: 'PERTANYAAN UMUM',
      title: 'Informasi Teknis & Aktivasi Lisensi',
      subtitle: 'Jawaban ringkas seputar cara kerja ketiga mesin, broker, VPS, dan proses aktivasi.',
      items: [
        {
          q: 'Apa keunggulan memiliki 3 mesin (EHSS, EFM, EGB) sekaligus dalam satu lisensi?',
          a: 'Setiap mesin menangkap peluang berbeda di pasar emas: EHSS v6.21 memaksimalkan frekuensi scalping mean-reversion M1 (8.888 trade/2th), EFM v1.10 menangkap retracement momentum Fibonacci M15 dengan konsistensi 4 tahun, dan EGB menunggangi tren besar H1/H4 dengan Profit Factor 1.44. Semuanya sudah termasuk dalam 1 paket lisensi.',
        },
        {
          q: 'Mengapa COMBO 2 (EHSS + EFM-04) menjadi preset unggulan untuk modal mulai $200?',
          a: 'Karena korelasi bulanan antara EHSS dan EFM mendekati nol (r ≈ +0.01). Saat keduanya berjalan paralel di akun $200 pada uji 161,5 juta real ticks pasca-komisi $7/lot, COMBO 2 mencatatkan net +$801.56 (+400.8%), 18/24 bulan positif (75%), dan rasio Calmar terbaik di angka 4.62.',
        },
        {
          q: 'Berapa modal yang paling ideal untuk masing-masing strategi?',
          a: 'Untuk modal mulai $200 Raw, pilih COMBO 2, COMBO 3, atau EHSS Solo. Untuk akselerasi profit dengan COMBO 1 (+$923.87, Boot 99.95%), optimal mulai $300–$500 Raw. Sedangkan mesin swing breakout EGB (+$1,248.60, PF 1.44) paling nyaman dijalankan pada modal $500+ Raw atau akun Cent 20,000 USC.',
        },
        {
          q: 'Apakah angka audit sudah termasuk komisi dan spread broker?',
          a: 'Ya. Seluruh metrik bersumber dari data tick asli MT5 (Model=4, 100% quality) dan sudah dipotong penuh komisi Exness Raw Spread sebesar $7,00 per 1,00 lot ($0,07 per 0,01 lot) di setiap transaksi.',
        },
        {
          q: 'Apakah sistem menggunakan Martingale atau Grid berisiko tinggi?',
          a: 'Tidak. EHSS dan EGB adalah 100% single-shot dengan Hard Stop-Loss di setiap posisi. EFM memakai maksimal 2 layer limit presisi (EFM-04) yang seluruhnya terlindungi Unified Hard SL di Fibonacci 0.786.',
        },
        {
          q: 'Bagaimana EA menghadapi berita high-impact seperti CPI, NFP, dan FOMC?',
          a: 'EHSS v6.21 dan EFM v1.10 dilengkapi modul MQL5 Native Economic Calendar News Shield bawaan yang otomatis memblokir entry baru 30 menit sebelum hingga 30 menit sesudah rilis berita USD High-Impact.',
        },
        {
          q: 'Broker dan VPS apa yang disarankan?',
          a: 'Disarankan menggunakan akun Raw Spread / Zero Spread MT5 Hedge (seperti Exness Raw Spread dengan spread XAUUSD tipis) dan VPS Singapore 24/7 agar eksekusi rendah latensi. Tim kami siap memandu setup via WhatsApp.',
        },
        {
          q: 'Bagaimana cara aktivasi setelah transfer QRIS atau USDT?',
          a: 'Buka halaman Checkout, selesaikan pembayaran via QRIS Ethereaa Digital Service atau USDT (BEP20), lalu klik tombol "Kirim Konfirmasi via WhatsApp". Template pesan otomatis langsung siap kirim bersama bukti transfer Anda.',
        },
      ],
    },
    finalCta: {
      title: 'Siap Mengaktifkan 3 Mesin XAUUSD di Akun MT5 Anda?',
      subtitle:
        'Dapatkan akses penuh EHSS, EFM, EGB, serta preset 1-klik COMBO 2 mulai dari Rp 199rb — lengkap dengan pendampingan setup via WhatsApp.',
      primary: 'Lanjut ke Checkout',
      secondary: 'Konsultasi via WhatsApp',
    },
    footer: {
      tagline: 'Algorithmic Gold Suite MT5 · EHSS · EFM · EGB',
      rights: '© 2026 Ethereaa Digital Service. Seluruh hak cipta dilindungi.',
      riskLink: 'Pengungkapan Risiko',
      privacyLink: 'Privasi & Ketentuan',
      disclaimerTitle: 'PEMBERITAHUAN RISIKO STANDAR',
      disclaimerBody:
        'Trading instrumen berleverage seperti XAUUSD (CFD/Forex) mengandung risiko finansial dan tidak sesuai untuk semua profil investor. Kinerja historis — baik hasil backtest real-tick maupun performa akun live — tidak menjamin hasil di masa mendatang. Ethereaa Digital Service menyediakan lisensi perangkat lunak otomasi trading, bukan layanan titip dana atau nasihat keuangan.',
    },
    dialogs: {
      close: 'Tutup',
      legalTitle: 'Pengungkapan Risiko, Privasi & Ketentuan — Ethereaa Digital Service',
      specsTitle: 'Lembar Parameter Teknis Mesin',
    },
  },

  en: {
    nav: {
      why: 'Advantages',
      engines: '3 Engines',
      features: 'Architecture',
      audit: 'Audit Lab',
      pricing: 'Licensing',
      calculator: 'Calculator',
      checkout: 'Checkout',
      faq: 'FAQ',
      cta: 'WhatsApp Desk',
      menuLabel: 'Open navigation menu',
      backHome: 'Back to Home',
    },
    hero: {
      pill: 'ETHEREAA DIGITAL SERVICE · XAUUSD MT5 SUITE',
      titlePrefix: 'Precision Gold ',
      titleHighlight: 'Automation',
      titleSuffix: ', Audited Across 161.5M Real Ticks.',
      subtitle:
        'An institutional-grade MetaTrader 5 Expert Advisor suite engineered for XAUUSD — uniting EHSS (M1 High-Speed Scalper), EFM (M15 Fibo Momentum), and EGB (H1/H4 Trend Breakthrough). Fully audited post-broker commission with built-in MQL5 USD News Shield.',
      ctaPrimary: 'Order & Checkout',
      ctaSecondary: 'Explore Audit Lab',
      trust: [
        '161.5M MT5 Real Ticks',
        'Net Post-$7.00/Lot Commission',
        'Strict Hard SL · Zero Martingale',
        'Live 24/7 on Singapore VPS',
      ],
      kpis: [
        { value: '3 Engines', label: 'EHSS · EFM · EGB' },
        { value: '+$801.56', label: 'COMBO 2 24M Net ($200)' },
        { value: '99.70%', label: 'Positive Bootstrap' },
        { value: '18 / 24', label: 'Green Months (75%)' },
      ],
      liveBannerTitle: 'Verified Live VPS Telemetry',
      liveBannerMeta: 'COMBO 2 (EHSS v6.21 + EFM-04) · Exness-MT5Real7 · $200 → $216.38 (+8.19%) · News Shield Active',
    },
    why: {
      eyebrow: 'WHY ETHEREAA DIGITAL SERVICE',
      title: 'Three Complementary Gold Engines in One Ecosystem',
      subtitle:
        'Instead of relying on a single fragile pattern or high-risk martingale grids, Ethereaa Digital Service unites three distinct XAUUSD engines engineered for sustainable portfolio growth.',
      cardTitle: 'Algorithmic Engineering Standards Built for Modern Traders',
      points: [
        {
          title: 'Three Complementary Gold Regimes (M1 · M15 · H1/H4)',
          body: 'EHSS harvests high-speed M1 mean-reversion, EFM captures M15 Fibonacci momentum pullbacks, and EGB rides major H1/H4 trend expansions with near-zero return correlation.',
        },
        {
          title: 'Net Figures Post-Full $7.00/Lot Commission',
          body: 'Every published metric deducts real Exness Raw Spread spreads and commissions across 161.5 million genuine MT5 ticks — realistic and reproducible.',
        },
        {
          title: 'Strict Hard Stop-Loss & Zero Martingale',
          body: 'Zero blind averaging or open-ended grids. Every order is protected by disciplined Hard SL mechanics to safeguard equity through gold volatility.',
        },
        {
          title: 'Automatic MQL5 Calendar USD News Shield',
          body: 'Connected natively to MT5 economic calendar feeds — automatically halting fresh entries ±30 minutes around CPI, NFP, and FOMC events.',
        },
        {
          title: '1-Click VPS Presets + Direct WhatsApp Support',
          body: 'Delivered with audited .ex5 binaries, capital-matched .set presets ($200 to $500+/Cent), and direct setup guidance via WhatsApp.',
        },
      ],
    },
    engines: {
      eyebrow: '3-ENGINE ECOSYSTEM + LIVE PORTFOLIO',
      title: 'Explore EHSS, EFM, EGB & COMBO 2 Synergy',
      subtitle:
        'Compare each engine profile and choose the ideal setup matched to your MT5 deposit size and growth goal.',
      openSpecs: 'Inspect Technical Sheet',
      selectForCalc: 'Order License Now',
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
      eyebrow: 'PROTECTION ARCHITECTURE',
      title: 'Six Defensive Layers Built Directly Into MQL5',
      subtitle: 'Purpose-built from the ground up for XAUUSD liquidity and volatility.',
      items: [
        {
          title: 'Native MQL5 USD News Shield',
          body: 'Reads CPI, NFP, and FOMC releases straight from MT5 servers — pausing fresh entries ±30 minutes around high-impact news and cleaning pending orders.',
        },
        {
          title: 'Single-Shot & Controlled Micro Lots',
          body: 'EHSS and EGB execute strictly single-shot 0.01 lots. EFM caps entries to 2 precision Fibonacci limits backed by one Unified Hard SL at 0.786.',
        },
        {
          title: 'Cold-Start Stress Verified',
          body: 'Every configuration is audited across historical start dates to keep account resilience steady from day one on your VPS.',
        },
        {
          title: 'Cross-Timeframe Diversification',
          body: 'Pairing EHSS (M1) and EFM-04 (M15) inside COMBO 2 lifts consistency to 18/24 green months (75%) with a 4.62 Calmar ratio.',
        },
        {
          title: 'Spread Guard & Liquid Session Gate',
          body: 'Operates strictly during peak liquidity hours (07:00–19:00 UTC) while filtering inefficient broker spread spikes automatically.',
        },
        {
          title: 'Isolated Magic Numbers',
          body: 'Independent Magic Numbers allow COMBO 2 (EHSS + EFM) to run seamlessly side-by-side on one MT5 Hedge account.',
        },
      ],
    },
    steps: {
      eyebrow: 'FAST ACTIVATION FLOW',
      title: '3 Steps to Launch with Ethereaa Digital Service',
      subtitle: 'Streamlined from license selection to 24/7 VPS automation.',
      items: [
        {
          title: 'Pick Your Tier & Open Checkout',
          body: 'Select your preferred duration (starting from Rp 199K for 7 days) and proceed to our dedicated Checkout page.',
        },
        {
          title: 'Pay via Official QRIS or USDT (BEP20)',
          body: 'Complete payment through Ethereaa Digital Service QRIS or USDT BEP20, then send confirmation using our pre-filled WhatsApp template.',
        },
        {
          title: 'Attach 1-Click Preset on MT5 VPS',
          body: 'Receive your licensed .ex5 files and audited .set presets matched to your account balance, deploy on a Singapore VPS, and run 24/7.',
        },
      ],
    },
    audit: {
      eyebrow: 'TRANSPARENT AUDIT LAB',
      title: 'Interactive Real-Tick Equity & Capital Simulator',
      subtitle:
        'All curves render directly from MT5 Model=4 real-tick exports after $7.00/lot commission. Switch engines and starting deposits to preview historical growth.',
      regimeSuper: '2024–2026 Real Ticks (161.5M)',
      regimeBlind: '2022–2024 Blind OOS',
      depositLabel: 'Simulate Starting Capital:',
      exportBtn: 'Download Audit Summary (JSON)',
      exportDone: 'Audit JSON Exported',
      chartTitle: 'Cumulative Equity Curve (USD)',
      heatmapTitle: 'Monthly PnL Distribution (USD)',
      tableCaption: '24-Month Audited Performance Matrix (Exness Raw $7/lot · 161.5M Real Ticks)',
      tableHeaders: ['Engine / Portfolio', 'Trades', 'Win Rate', 'PF', '24M Net', 'Max DD ($)', 'Bootstrap'],
      safeBadge: 'OPTIMAL CAPITAL TIER (ZERO MC)',
      sizingBadge: 'CAPITAL SCALING GUIDE',
      blindUnavailable:
        'Note: 2022–2024 Blind OOS data is available for long-horizon EFM v1.10 (+$133.19, 99.0% Boot) and EGB regime inspection. Click EFM or EGB to view.',
      hoverHint: 'Hover or tap any monthly bar to inspect exact monthly PnL and cumulative equity.',
    },
    pricing: {
      eyebrow: 'MT5 LICENSING TIERS',
      title: 'Choose Your Ethereaa Suite License',
      subtitle:
        'Every tier unlocks all three engines (EHSS + EFM + EGB) plus audited .set presets. Click any tier to proceed straight to Checkout.',
      selectBtn: 'Order Now →',
      selectedBtn: 'Proceed to Checkout →',
      advisory:
        'Capital Allocation Guide: Start at $200 Raw for EHSS Solo / COMBO 2 / COMBO 3 · $300+ for COMBO 1 · $500+ Raw or 20,000 USC Cent for EGB. 24/7 Singapore VPS recommended.',
      checkoutCta: 'Go to Checkout Page',
    },
    calc: {
      eyebrow: 'LIVE FX CALCULATOR',
      title: 'Instant IDR, USDT & MYR Estimate',
      subtitle:
        'Preview real-time IDR (QRIS), USDT (BEP20), and MYR equivalents before continuing to our dedicated Checkout page.',
      statusLoading: 'Fetching live FX rates...',
      statusLive: 'LIVE · Real-time market FX (open.er-api.com)',
      statusFallback: 'OFFLINE FALLBACK · Reference FX rates (editable)',
      statusManual: 'MANUAL · Using your custom FX rates',
      idrLabel: 'Package Price (IDR)',
      idrSub: 'Indonesian Rupiah (IDR)',
      idrRateLabel: '1 USD → IDR Rate',
      myrRateLabel: '1 USD → MYR Rate',
      totalLabel: 'Estimated Payable (QRIS / USDT / MYR)',
      note: 'Indonesian QRIS settles at the exact Rupiah price with zero FX markup. USDT (BEP20) converts automatically at live market rates.',
      goToPay: 'Proceed to Checkout Page →',
    },
    checkoutGate: {
      eyebrow: 'DEDICATED SECURE CHECKOUT',
      title: 'Ready to Activate Your Suite License?',
      subtitle:
        'For transaction clarity and security, our official Ethereaa Digital Service QRIS and USDT (BEP20) settlement details live on a dedicated Checkout page with pre-filled WhatsApp confirmation.',
      qrisPill: 'Official Indonesian QRIS',
      usdtPill: 'USDT BNB Smart Chain (BEP20)',
      waPill: 'Instant WhatsApp Confirmation',
      btn: 'Open Checkout Page →',
    },
    checkout: {
      eyebrow: 'OFFICIAL CHECKOUT · ETHEREAA DIGITAL SERVICE',
      title: 'Complete Your MT5 Suite Order',
      subtitle:
        'Choose your license duration, settle via QRIS or USDT (BEP20), and confirm instantly via our official WhatsApp +62 851-8703-4541.',
      tierHeading: '1. Select License Tier',
      buyerHeading: '2. Activation Details (Auto-Fills WhatsApp Template)',
      nameLabel: 'Your Name (Optional)',
      namePlaceholder: 'Example: Alex / Budi',
      mt5IdLabel: 'MT5 Account Number (Optional — can provide later)',
      mt5IdPlaceholder: 'Example: 128998648',
      methodHeading: '3. Choose Payment Method',
      tabQris: 'QRIS Indonesia (IDR)',
      tabUsdt: 'USDT / Crypto (BEP20)',
      qrisWarningTitle: 'OFFICIAL MERCHANT CHECK',
      qrisWarningBody:
        'Verify the merchant displays as "Ethereaa Digital Service" (NMID: ID1026639950157) before confirming payment. WhatsApp admin +62 851-8703-4541 never asks for OTPs or MT5 passwords.',
      qrisScanHint: 'Scan the official QRIS above using any Indonesian mobile banking app or e-wallet.',
      qrisDownloadBtn: 'Download QRIS Image',
      qrisNote: 'Supports BCA, Mandiri, BRI, BNI, BSI, GoPay, OVO, DANA, ShopeePay, and LinkAja.',
      usdtNetwork: 'NETWORK: BNB SMART CHAIN (BEP20)',
      usdtExactLabel: 'Estimated USDT (BEP20) Amount:',
      usdtCopy: 'Copy Wallet Address',
      usdtCopied: 'Address Copied ✓',
      usdtWarningTitle: 'BEP20 (BSC) NETWORK ONLY',
      usdtWarningBody:
        'Send strictly via BNB Smart Chain (BEP20). Transfers over unsupported networks cannot be recovered.',
      usdtParity: '1 USDT = 1 USD · Exact USDT amount calculates live from current FX.',
      templateHeading: '4. Auto-Filled WhatsApp Confirmation Preview',
      copyTemplate: 'Copy Message',
      copiedTemplate: 'Message Copied ✓',
      stepsTitle: 'Quick Activation Steps',
      steps: [
        'Complete QRIS payment to Ethereaa Digital Service or send USDT (BEP20) for the selected tier.',
        'Save your completed transfer receipt screenshot.',
        'Tap "Send Confirmation via WhatsApp" below — the order message is pre-filled, just attach your receipt.',
      ],
      confirmWaBtn: 'Send Confirmation via WhatsApp (+62 851-8703-4541)',
      summaryTotal: 'Selected Package Total',
    },
    contact: {
      eyebrow: 'OFFICIAL SUPPORT DESK',
      title: 'Package & VPS Consultation via WhatsApp',
      subtitle:
        'Want help picking the best engine setup (EHSS, EFM, EGB, or COMBO 2), capital sizing, or MT5 VPS onboarding? Message our admin directly on WhatsApp.',
      role: 'Official Admin · Ethereaa Digital Service',
      btn: 'Chat on WhatsApp Now',
      hours: 'Active daily 08:00–22:00 WITA (UTC+8) · Fast, direct support.',
      consultMsg:
        'Hello Ethereaa Digital Service Admin, I would like to consult on your XAUUSD EA Suite (EHSS / EFM / EGB / COMBO 2) and recommended account sizing.',
    },
    faq: {
      eyebrow: 'FREQUENT QUESTIONS',
      title: 'Technical & Activation Clarity',
      subtitle: 'Quick answers regarding our three engines, brokers, VPS, and WhatsApp activation.',
      items: [
        {
          q: 'What is the advantage of getting all 3 engines (EHSS, EFM, EGB) in one license?',
          a: 'Each engine captures a distinct gold market edge: EHSS v6.21 powers high-speed M1 mean-reversion scalping (8,888 trades/2yr), EFM v1.10 captures M15 Fibonacci momentum pullbacks with 4-year consistency, and EGB rides major H1/H4 trends at Profit Factor 1.44 — all bundled in a single license.',
        },
        {
          q: 'Why is COMBO 2 (EHSS + EFM-04) our flagship preset for $200+ accounts?',
          a: 'EHSS and EFM exhibit near-zero monthly return correlation (r ≈ +0.01). Combined across 161.5M real ticks post-$7/lot commission, COMBO 2 delivers +$801.56 (+400.8%), 18/24 green months (75%), and a portfolio-leading 4.62 Calmar ratio.',
        },
        {
          q: 'What starting balance fits each engine best?',
          a: 'Start from $200 Raw for COMBO 2, COMBO 3, or EHSS Solo. Scale into COMBO 1 (+$923.87, 99.95% Boot) from $300–$500 Raw. Deploy EGB (+$1,248.60, PF 1.44) comfortably on $500+ Raw or 20,000 USC Cent accounts.',
        },
        {
          q: 'Are broker spreads and commissions deducted in the Audit Lab?',
          a: 'Yes. All figures come from MT5 100% Real Ticks (Model=4) with exact Exness Raw Spread commissions ($7.00/lot) deducted on every trade.',
        },
        {
          q: 'Do any Ethereaa engines rely on Martingale or open-ended grids?',
          a: 'Never. EHSS and EGB are 100% single-shot with Hard Stop-Losses. EFM caps exposure to 2 measured Fibonacci limits protected by one Unified Hard SL at 0.786.',
        },
        {
          q: 'How are high-impact USD news events (CPI, NFP, FOMC) managed?',
          a: 'Both EHSS v6.21 and EFM v1.10 feature native MQL5 Economic Calendar News Shield filtering, blocking fresh entries ±30 minutes around high-impact USD releases.',
        },
        {
          q: 'Which broker account type and VPS are recommended?',
          a: 'Use a Raw Spread / Zero Spread MT5 Hedge account with tight XAUUSD spreads running 24/7 on a low-latency Singapore VPS. Our team guides setup directly on WhatsApp.',
        },
        {
          q: 'How do I activate my license after paying via QRIS or USDT?',
          a: 'Open our Checkout page, settle via Ethereaa Digital Service QRIS or USDT (BEP20), then tap "Send Confirmation via WhatsApp" — your order message is pre-formatted automatically.',
        },
      ],
    },
    finalCta: {
      title: 'Ready to Deploy All 3 XAUUSD Engines on Your MT5?',
      subtitle:
        'Unlock EHSS, EFM, EGB, and our 1-click COMBO 2 VPS preset starting from Rp 199K — backed by direct WhatsApp onboarding.',
      primary: 'Go to Checkout',
      secondary: 'Consult via WhatsApp',
    },
    footer: {
      tagline: 'Algorithmic Gold Suite MT5 · EHSS · EFM · EGB',
      rights: '© 2026 Ethereaa Digital Service. All rights reserved.',
      riskLink: 'Risk Disclosure',
      privacyLink: 'Privacy & Terms',
      disclaimerTitle: 'STANDARD RISK NOTICE',
      disclaimerBody:
        'Trading leveraged instruments such as XAUUSD (CFDs/Forex) carries financial risk and may not suit every investor profile. Past performance — including real-tick backtests and live VPS snapshots — does not guarantee future results. Ethereaa Digital Service provides algorithmic software licenses only and does not offer managed funds or financial advice.',
    },
    dialogs: {
      close: 'Close',
      legalTitle: 'Risk Disclosure, Privacy & Terms — Ethereaa Digital Service',
      specsTitle: 'Engine Technical Parameter Sheet',
    },
  },
};
