import './styles/app.css';
import {
  ENGINES,
  ENGINE_ORDER,
  LIVE_VPS_TELEMETRY,
  type EngineId,
  type RegimeId,
} from './data/eaData';
import { I18N, type Lang } from './data/i18n';
import { LICENSE_TIERS, SITE_CONFIG, getWhatsAppUrl } from './data/pricing';
import { initHeroCanvas } from './components/heroCanvas';
import { formatSignedUsd, renderEquityAndHeatmap } from './components/equityChart';
import {
  fetchLiveFxRates,
  formatIdrExact,
  formatMyrFromIdr,
  formatUsdt,
  sanitizePositiveNumber,
  type FxState,
} from './components/calculator';

type RouteView = 'home' | 'checkout';
type ThemeMode = 'light' | 'dark';

interface AppState {
  route: RouteView;
  theme: ThemeMode;
  lang: Lang;
  activeEngine: EngineId;
  auditEngine: EngineId;
  auditRegime: RegimeId;
  auditDeposit: number;
  selectedTierId: string;
  paymentTab: 'qris' | 'usdt';
  buyerName: string;
  mt5AccountId: string;
  fx: FxState;
  mobileMenuOpen: boolean;
}

function parseRouteFromLocation(): {
  route: RouteView;
  tier?: string;
  method?: 'qris' | 'usdt';
} {
  const path = window.location.pathname.toLowerCase();
  const params = new URLSearchParams(window.location.search);
  const route: RouteView = path === '/checkout' || path.startsWith('/checkout/') ? 'checkout' : 'home';
  const tier = params.get('tier') || undefined;
  const m = params.get('method');
  const method = m === 'usdt' ? 'usdt' : m === 'qris' ? 'qris' : undefined;
  return { route, tier, method };
}

const initialUrl = parseRouteFromLocation();
const initialTier = LICENSE_TIERS.find((t) => t.id === initialUrl.tier) ?? LICENSE_TIERS[2];

function readInitialTheme(): ThemeMode {
  try {
    return localStorage.getItem('eds-theme') === 'dark' ? 'dark' : 'light';
  } catch {
    return document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light';
  }
}

function applyTheme(next: ThemeMode, persist = true): void {
  state.theme = next;
  document.documentElement.dataset.theme = next;
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) meta.setAttribute('content', next);
  if (persist) {
    try {
      localStorage.setItem('eds-theme', next);
    } catch {
      // ignore storage restrictions
    }
  }
  window.dispatchEvent(new Event('eds-theme-change'));
}

const state: AppState = {
  route: initialUrl.route,
  theme: readInitialTheme(),
  lang: 'id',
  activeEngine: 'COMBO2',
  auditEngine: 'COMBO2',
  auditRegime: 'super2yr',
  auditDeposit: 200,
  selectedTierId: initialTier.id,
  paymentTab: initialUrl.method ?? 'qris',
  buyerName: '',
  mt5AccountId: '',
  fx: {
    idrAmount: initialTier.priceIdr,
    idrRate: SITE_CONFIG.fallbackIdrRate,
    myrRate: SITE_CONFIG.fallbackMyrRate,
    mode: 'loading',
  },
  mobileMenuOpen: false,
};

let destroyHeroCanvas: (() => void) | null = null;

// Clean bespoke inline SVGs (zero emojis as UI chrome)
const SVG = {
  logo: `<img src="/logo-ethereaa.png" alt="Logo Ethereaa Digital Service" class="brand-mark" width="44" height="44" />`,
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  bolt: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  activity: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>`,
  clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  whatsapp: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  arrowLeft: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>`,
  sun: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"/></svg>`,
  moon: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`,
};

const FEATURE_ICONS = [SVG.shield, SVG.layers, SVG.activity, SVG.cpu, SVG.clock, SVG.lock];

function getSelectedTier() {
  return LICENSE_TIERS.find((t) => t.id === state.selectedTierId) ?? LICENSE_TIERS[2];
}

function navigateTo(route: RouteView, opts?: { tierId?: string; method?: 'qris' | 'usdt'; hash?: string }): void {
  if (opts?.tierId) {
    const found = LICENSE_TIERS.find((t) => t.id === opts.tierId);
    if (found) {
      state.selectedTierId = found.id;
      state.fx.idrAmount = found.priceIdr;
    }
  }
  if (opts?.method) {
    state.paymentTab = opts.method;
  }
  state.route = route;
  state.mobileMenuOpen = false;

  const targetUrl =
    route === 'checkout'
      ? `/checkout?tier=${encodeURIComponent(state.selectedTierId)}&method=${state.paymentTab}`
      : opts?.hash
        ? `/${opts.hash}`
        : '/';

  window.history.pushState({ route }, '', targetUrl);
  renderApp();

  if (route === 'home' && opts?.hash) {
    const el = document.querySelector(opts.hash);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  } else {
    window.scrollTo({ top: 0, behavior: 'auto' });
  }
}

function buildWhatsAppOrderTemplate(): string {
  const tier = getSelectedTier();
  const isId = state.lang === 'id';
  const buyer = state.buyerName.trim() || (isId ? '[Nama Anda]' : '[Your Name]');
  const mt5 = state.mt5AccountId.trim() || (isId ? '[Menyusul / No. Akun MT5]' : '[Pending / MT5 ID]');
  const idrFormatted = formatIdrExact(state.fx.idrAmount);
  const usdtFormatted = formatUsdt(state.fx.idrAmount, state.fx.idrRate);
  const methodLabel =
    state.paymentTab === 'qris'
      ? `QRIS (${SITE_CONFIG.qrisMerchantName})`
      : 'USDT BNB Smart Chain (BEP20)';
  const amountLine =
    state.paymentTab === 'qris'
      ? `${idrFormatted} (QRIS)`
      : `${usdtFormatted} (≈ ${idrFormatted})`;

  if (isId) {
    return [
      `Halo Admin ${SITE_CONFIG.brandName},`,
      `Saya ingin konfirmasi pemesanan lisensi MT5 Suite:`,
      ``,
      `• Paket: ${tier.durationId} (${tier.code})`,
      `• Nominal: ${amountLine}`,
      `• Metode Bayar: ${methodLabel}`,
      `• Nama: ${buyer}`,
      `• No. Akun MT5: ${mt5}`,
      ``,
      `Bukti transfer saya lampirkan di chat ini. Mohon proses aktivasi lisensi EHSS + EFM + EGB & preset 1-klik VPS. Terima kasih!`,
    ].join('\n');
  }

  return [
    `Hello ${SITE_CONFIG.brandName} Admin,`,
    `I would like to confirm my MT5 Suite license order:`,
    ``,
    `• Package: ${tier.durationEn} (${tier.code})`,
    `• Amount: ${amountLine}`,
    `• Payment Method: ${methodLabel}`,
    `• Name: ${buyer}`,
    `• MT5 Account ID: ${mt5}`,
    ``,
    `Payment receipt attached. Please proceed with activating my EHSS + EFM + EGB license & 1-click VPS presets. Thank you!`,
  ].join('\n');
}

async function copyText(text: string): Promise<boolean> {
  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return true;
    }
  } catch {
    // Fallback below
  }
  const ta = document.createElement('textarea');
  ta.value = text;
  ta.style.position = 'fixed';
  ta.style.opacity = '0';
  document.body.appendChild(ta);
  ta.select();
  const ok = document.execCommand('copy');
  ta.remove();
  return ok;
}

function wireTablistKeyboard(tablist: HTMLElement, onSelect: (id: string) => void): void {
  const tabs = Array.from(tablist.querySelectorAll<HTMLButtonElement>('[role="tab"]'));
  tabs.forEach((tab, idx) => {
    tab.addEventListener('keydown', (e) => {
      let nextIdx = -1;
      if (e.key === 'ArrowRight') nextIdx = (idx + 1) % tabs.length;
      else if (e.key === 'ArrowLeft') nextIdx = (idx - 1 + tabs.length) % tabs.length;
      else if (e.key === 'Home') nextIdx = 0;
      else if (e.key === 'End') nextIdx = tabs.length - 1;
      if (nextIdx >= 0) {
        e.preventDefault();
        const target = tabs[nextIdx];
        target.focus();
        const id = target.dataset.tabId;
        if (id) onSelect(id);
      }
    });
  });
}

function renderEnginePanel(): void {
  const host = document.getElementById('engine-panel-host');
  if (!host) return;
  const d = I18N[state.lang];
  const eng = ENGINES[state.activeEngine];
  const isId = state.lang === 'id';
  const ddHighlight = eng.id === 'EGB' || eng.id === 'COMBO1';

  host.innerHTML = `
    <div class="engine-panel-inner">
      <div class="engine-top">
        <div>
          <span class="engine-status role-${eng.accentRole}">${isId ? eng.statusTagId : eng.statusTagEn}</span>
          <h3>${isId ? eng.titleId : eng.titleEn}</h3>
          <p class="engine-desc">${isId ? eng.strategyId : eng.strategyEn}</p>
        </div>
        <div class="engine-actions">
          <button type="button" class="btn btn-outline btn-sm" id="btn-open-specs">${d.engines.openSpecs}</button>
          <a href="/checkout?tier=${state.selectedTierId}" class="btn btn-primary btn-sm js-go-checkout">${d.engines.selectForCalc}</a>
        </div>
      </div>

      <div class="engine-kpi-row">
        <div class="mini-stat">
          <span class="lbl">${d.engines.metrics.net}</span>
          <span class="val pos">${formatSignedUsd(eng.super2yr.netUsd)}</span>
        </div>
        <div class="mini-stat">
          <span class="lbl">${d.engines.metrics.pf}</span>
          <span class="val">${eng.super2yr.pf.toFixed(3)}</span>
        </div>
        <div class="mini-stat">
          <span class="lbl">${d.engines.metrics.dd}</span>
          <span class="val ${ddHighlight ? 'warn' : ''}">$${eng.super2yr.maxDdUsd.toFixed(2)} (${eng.super2yr.maxDdPct200.toFixed(1)}%)</span>
        </div>
        <div class="mini-stat">
          <span class="lbl">${d.engines.metrics.boot}</span>
          <span class="val pos">${eng.super2yr.bootstrapPct.toFixed(2)}%</span>
        </div>
        <div class="mini-stat">
          <span class="lbl">${d.engines.metrics.gm}</span>
          <span class="val">${eng.super2yr.greenMonths}</span>
        </div>
        <div class="mini-stat">
          <span class="lbl">${d.engines.metrics.trades}</span>
          <span class="val">${eng.super2yr.trades.toLocaleString('en-US')}</span>
        </div>
      </div>

      <div class="engine-meta-grid">
        <div class="meta-row"><span>${isId ? 'Nama Lengkap' : 'Full Name'}</span><span>${eng.fullName}</span></div>
        <div class="meta-row"><span>${isId ? 'Profil Timeframe' : 'Execution Horizon'}</span><span>${eng.timeframe}</span></div>
        <div class="meta-row"><span>${isId ? 'Sesi Aktif' : 'Active Session'}</span><span>${isId ? eng.sessionLabelId : eng.sessionLabelEn}</span></div>
        <div class="meta-row"><span>${isId ? 'Eksposur Lot' : 'Lot Exposure'}</span><span>${eng.maxConcurrentLot}</span></div>
        <div class="meta-row"><span>${isId ? 'Proteksi Berita' : 'News Protection'}</span><span>${isId ? eng.newsFilterId : eng.newsFilterEn}</span></div>
        <div class="meta-row"><span>${isId ? 'Modal Rekomendasi' : 'Recommended Capital'}</span><span>${eng.minCapitalLabel}</span></div>
      </div>

      <div class="honest-callout">
        ${isId ? eng.honestNoteId : eng.honestNoteEn}
      </div>
    </div>
  `;

  document.getElementById('btn-open-specs')?.addEventListener('click', () => openSpecsDialog(eng.id));
  host.querySelectorAll<HTMLAnchorElement>('.js-go-checkout').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('checkout');
    });
  });
}

function renderAuditSection(): void {
  const chartHost = document.getElementById('audit-chart-host');
  const heatmapHost = document.getElementById('audit-heatmap-host');
  const readoutEl = document.getElementById('audit-readout');
  const guardrailEl = document.getElementById('audit-guardrail');
  const blindNoteEl = document.getElementById('audit-blind-note');
  if (!chartHost || !heatmapHost || !readoutEl || !guardrailEl || !blindNoteEl) return;

  const d = I18N[state.lang];
  const isId = state.lang === 'id';
  const eng = ENGINES[state.auditEngine];
  const scenario = eng.scenarios.find((s) => s.depositUsd === state.auditDeposit) ?? eng.scenarios[0];

  const showingBlindFallback = state.auditRegime === 'blind2yr' && !eng.blind2yr;
  blindNoteEl.hidden = !showingBlindFallback;
  if (showingBlindFallback) {
    blindNoteEl.textContent = d.audit.blindUnavailable;
  }

  guardrailEl.className = `guardrail-bar ${scenario.safeForColdStart ? 'safe' : 'advisory'}`;
  guardrailEl.innerHTML = `
    <span class="guardrail-tag">${scenario.safeForColdStart ? d.audit.safeBadge : d.audit.sizingBadge}</span>
    <span>${isId ? scenario.noteId : scenario.noteEn}</span>
    <span class="mono"><strong>ROI 24M:</strong> +${scenario.roiPct.toFixed(1)}% · <strong>Max DD:</strong> ${scenario.maxDdPct.toFixed(1)}%</span>
  `;

  renderEquityAndHeatmap(
    chartHost,
    heatmapHost,
    readoutEl,
    state.auditEngine,
    state.auditRegime,
    state.auditDeposit,
    state.lang
  );

  document.querySelectorAll<HTMLTableRowElement>('#audit-tbody tr').forEach((tr) => {
    tr.classList.toggle('active-row', tr.dataset.engine === state.auditEngine);
  });
}

function syncCalculatorOutputs(): void {
  const d = I18N[state.lang];
  const statusEl = document.getElementById('fx-status-text');
  const idrSub = document.getElementById('calc-idr-sub');
  const myrSub = document.getElementById('calc-myr-sub');
  const outIdr = document.getElementById('calc-total-idr');
  const outUsdt = document.getElementById('calc-total-usdt');
  const outMyr = document.getElementById('calc-total-myr');
  const idrAmountInput = document.getElementById('calc-idr-amount') as HTMLInputElement | null;
  const idrRateInput = document.getElementById('calc-idr-rate') as HTMLInputElement | null;
  const myrRateInput = document.getElementById('calc-myr-rate') as HTMLInputElement | null;

  if (statusEl) {
    statusEl.textContent =
      state.fx.mode === 'live'
        ? d.calc.statusLive
        : state.fx.mode === 'manual'
          ? d.calc.statusManual
          : state.fx.mode === 'fallback'
            ? d.calc.statusFallback
            : d.calc.statusLoading;
  }

  if (idrAmountInput && document.activeElement !== idrAmountInput) {
    idrAmountInput.value = String(state.fx.idrAmount);
  }
  if (idrRateInput && document.activeElement !== idrRateInput) {
    idrRateInput.value = String(state.fx.idrRate);
  }
  if (myrRateInput && document.activeElement !== myrRateInput) {
    myrRateInput.value = String(state.fx.myrRate);
  }

  if (idrSub) idrSub.textContent = `1 USD = Rp ${Math.round(state.fx.idrRate).toLocaleString('id-ID')}`;
  if (myrSub) myrSub.textContent = `1 USD = RM ${state.fx.myrRate.toFixed(2)}`;
  if (outIdr) outIdr.textContent = formatIdrExact(state.fx.idrAmount);
  if (outUsdt) outUsdt.textContent = `≈ ${formatUsdt(state.fx.idrAmount, state.fx.idrRate)}`;
  if (outMyr) outMyr.textContent = `≈ ${formatMyrFromIdr(state.fx.idrAmount, state.fx.idrRate, state.fx.myrRate)}`;

  // Refresh USDT estimates on pricing cards & checkout summary
  document.querySelectorAll<HTMLElement>('.js-tier-usdt').forEach((el) => {
    const idr = Number(el.dataset.priceIdr);
    if (Number.isFinite(idr)) {
      el.textContent = `≈ ${formatUsdt(idr, state.fx.idrRate)}`;
    }
  });

  const checkoutTotalIdr = document.getElementById('checkout-summary-idr');
  const checkoutTotalUsdt = document.getElementById('checkout-summary-usdt');
  const usdtPayAmt = document.getElementById('usdt-exact-amount');
  if (checkoutTotalIdr) checkoutTotalIdr.textContent = formatIdrExact(state.fx.idrAmount);
  if (checkoutTotalUsdt) {
    checkoutTotalUsdt.textContent = `≈ ${formatUsdt(state.fx.idrAmount, state.fx.idrRate)} · ${formatMyrFromIdr(state.fx.idrAmount, state.fx.idrRate, state.fx.myrRate)}`;
  }
  if (usdtPayAmt) usdtPayAmt.textContent = formatUsdt(state.fx.idrAmount, state.fx.idrRate);

  syncCheckoutWhatsApp();
}

function syncCheckoutWhatsApp(): void {
  const msg = buildWhatsAppOrderTemplate();
  const waHref = getWhatsAppUrl(msg);
  document.querySelectorAll<HTMLElement>('.js-wa-template-preview').forEach((el) => {
    el.textContent = msg;
  });
  document.querySelectorAll<HTMLAnchorElement>('.js-wa-order-link').forEach((a) => {
    a.href = waHref;
  });
}

function openSpecsDialog(engineId: EngineId): void {
  const dialog = document.getElementById('specs-dialog') as HTMLDialogElement | null;
  const titleEl = document.getElementById('specs-dialog-title');
  const bodyEl = document.getElementById('specs-dialog-body');
  if (!dialog || !titleEl || !bodyEl) return;

  const isId = state.lang === 'id';
  const eng = ENGINES[engineId];
  titleEl.textContent = `${I18N[state.lang].dialogs.specsTitle} — ${eng.code}`;
  bodyEl.innerHTML = `
    <h2>${isId ? eng.titleId : eng.titleEn}</h2>
    <p>${isId ? eng.strategyId : eng.strategyEn}</p>
    <h2>${isId ? 'Profil & Keunggulan Utama' : 'Core Profile & Highlights'}</h2>
    ${eng.specs
      .map(
        (sp) => `
      <div class="meta-row" style="margin-bottom:8px;">
        <span>${isId ? sp.keyId : sp.keyEn}</span>
        <span>${isId ? sp.valId : sp.valEn}</span>
      </div>`
      )
      .join('')}
    <h2>${isId ? 'Ringkasan Profil Strategi' : 'Strategy Summary'}</h2>
    <p>${isId ? eng.honestNoteId : eng.honestNoteEn}</p>
  `;
  dialog.showModal();
}

function openLegalDialog(): void {
  const dialog = document.getElementById('legal-dialog') as HTMLDialogElement | null;
  if (dialog) dialog.showModal();
}

function renderNavbar(d: (typeof I18N)['id'], waConsultUrl: string): string {
  const isCheckout = state.route === 'checkout';
  return `
    <header class="navbar">
      <div class="wrap nav-inner">
        <a href="/" class="brand js-nav-home" aria-label="Ethereaa Digital Service Home">
          ${SVG.logo}
          <span class="brand-text">
            <span class="brand-name">ETHEREAA</span>
            <span class="brand-sub">DIGITAL SERVICE</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="Primary navigation">
          ${
            isCheckout
              ? `<a href="/" class="js-nav-home">${d.nav.backHome}</a>
                 <a href="/#engines" class="js-nav-anchor" data-hash="#engines">${d.nav.engines}</a>
                 <a href="/#bukti" class="js-nav-anchor" data-hash="#bukti">${d.nav.audit}</a>
                 <a href="/#faq" class="js-nav-anchor" data-hash="#faq">${d.nav.faq}</a>`
              : `<a href="#why">${d.nav.why}</a>
                 <a href="#engines">${d.nav.engines}</a>
                 <a href="#fitur">${d.nav.features}</a>
                 <a href="#bukti">${d.nav.audit}</a>
                 <a href="#harga">${d.nav.pricing}</a>
                 <a href="#kalkulator">${d.nav.calculator}</a>
                 <a href="/checkout" class="js-go-checkout">${d.nav.checkout}</a>
                 <a href="#faq">${d.nav.faq}</a>`
          }
        </nav>

        <div class="nav-actions">
          <button
            type="button"
            class="theme-btn"
            id="theme-toggle"
            aria-pressed="${state.theme === 'dark'}"
            aria-label="${
              state.lang === 'id'
                ? state.theme === 'dark'
                  ? 'Ganti ke Mode Terang'
                  : 'Ganti ke Mode Gelap'
                : state.theme === 'dark'
                  ? 'Switch to Light Mode'
                  : 'Switch to Dark Mode'
            }"
            title="${
              state.lang === 'id'
                ? state.theme === 'dark'
                  ? 'Mode Terang'
                  : 'Mode Gelap'
                : state.theme === 'dark'
                  ? 'Light Mode'
                  : 'Dark Mode'
            }"
          >
            ${state.theme === 'dark' ? SVG.sun : SVG.moon}
          </button>
          <div class="lang-toggle" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn" data-lang="id" aria-pressed="${state.lang === 'id'}">ID</button>
            <button type="button" class="lang-btn" data-lang="en" aria-pressed="${state.lang === 'en'}">EN</button>
          </div>
          <a href="${waConsultUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-sm nav-cta-desktop">
            ${SVG.whatsapp} <span>${d.nav.cta}</span>
          </a>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="${state.mobileMenuOpen}" aria-controls="mobile-drawer" aria-label="${d.nav.menuLabel}">
            ${SVG.menu}
          </button>
        </div>
      </div>

      <nav id="mobile-drawer" class="mobile-drawer ${state.mobileMenuOpen ? 'open' : ''}" aria-label="Mobile navigation">
        ${
          isCheckout
            ? `<a href="/" class="js-nav-home">${d.nav.backHome}</a>
               <a href="/#engines" class="js-nav-anchor" data-hash="#engines">${d.nav.engines}</a>
               <a href="/#bukti" class="js-nav-anchor" data-hash="#bukti">${d.nav.audit}</a>
               <a href="/#faq" class="js-nav-anchor" data-hash="#faq">${d.nav.faq}</a>`
            : `<a href="#why">${d.nav.why}</a>
               <a href="#engines">${d.nav.engines}</a>
               <a href="#fitur">${d.nav.features}</a>
               <a href="#bukti">${d.nav.audit}</a>
               <a href="#harga">${d.nav.pricing}</a>
               <a href="#kalkulator">${d.nav.calculator}</a>
               <a href="/checkout" class="js-go-checkout">${d.nav.checkout}</a>
               <a href="#faq">${d.nav.faq}</a>`
        }
        <a href="${waConsultUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-sm" style="margin-top:8px;">${SVG.whatsapp} ${d.nav.cta}</a>
      </nav>
    </header>
  `;
}

function renderHomeView(d: (typeof I18N)['id'], waConsultUrl: string): string {
  const isId = state.lang === 'id';
  const mainEngineIds: EngineId[] = ['COMBO2', 'EHSS', 'EFM', 'EGB'];

  return `
    <main id="main-content">
      <!-- S01 HERO -->
      <section class="hero" id="top">
        <canvas id="hero-canvas" class="hero-canvas" aria-hidden="true"></canvas>
        <div class="hero-vignette" aria-hidden="true"></div>
        <div class="wrap hero-content">
          <div class="hero-pill"><span class="pulse-dot" aria-hidden="true"></span> ${d.hero.pill}</div>
          <h1>${d.hero.titlePrefix}<span class="hl">${d.hero.titleHighlight}</span>${d.hero.titleSuffix}</h1>
          <p class="hero-sub">${d.hero.subtitle}</p>

          <div class="hero-engines-strip" aria-label="Three Ethereaa Engines">
            ${(['EHSS', 'EFM', 'EGB'] as EngineId[])
              .map((id) => {
                const e = ENGINES[id];
                return `<button type="button" class="hero-engine-chip js-jump-engine" data-engine="${id}">
                  <span class="hero-engine-code">${e.code}</span>
                  <span class="hero-engine-full">${e.fullName}</span>
                </button>`;
              })
              .join('')}
          </div>

          <div class="hero-cta-row">
            <a href="/checkout" class="btn btn-primary js-go-checkout">${d.hero.ctaPrimary}</a>
            <a href="#bukti" class="btn btn-bullion">${d.hero.ctaSecondary}</a>
          </div>

          <div class="trust-strip">
            ${d.hero.trust.map((item) => `<span class="trust-item">${SVG.check} ${item}</span>`).join('')}
          </div>

          <div class="kpi-grid">
            ${d.hero.kpis
              .map(
                (k) => `
              <div class="kpi-card">
                <div class="kpi-val">${k.value}</div>
                <div class="kpi-lbl">${k.label}</div>
              </div>`
              )
              .join('')}
          </div>

          <div class="live-telemetry-bar" role="status">
            <strong><span class="pulse-dot" aria-hidden="true"></span> ${d.hero.liveBannerTitle}</strong>
            <span>${d.hero.liveBannerMeta} (${LIVE_VPS_TELEMETRY.snapshotDate})</span>
          </div>
        </div>
      </section>

      <!-- S02 WHY US -->
      <section class="band" id="why">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.why.eyebrow}</span>
            <h2>${d.why.title}</h2>
            <p>${d.why.subtitle}</p>
          </div>
          <div class="thesis-card">
            <h3>${d.why.cardTitle}</h3>
            <ul class="thesis-list">
              ${d.why.points
                .map(
                  (pt) => `
                <li>
                  <span class="thesis-icon">${SVG.bolt}</span>
                  <div>
                    <strong>${pt.title}</strong>
                    <p>${pt.body}</p>
                  </div>
                </li>`
                )
                .join('')}
            </ul>
          </div>
        </div>
      </section>

      <!-- S03 3-ENGINE EXPLORER -->
      <section class="band band-alt" id="engines">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.engines.eyebrow}</span>
            <h2>${d.engines.title}</h2>
            <p>${d.engines.subtitle}</p>
          </div>

          <div class="tablist-scroll centered" role="tablist" id="engine-tablist" aria-label="Ethereaa EA Engines">
            ${mainEngineIds
              .map((id) => {
                const e = ENGINES[id];
                const active = state.activeEngine === id;
                return `<button type="button" role="tab" class="tab-btn" id="eng-tab-${id}" data-tab-id="${id}" aria-selected="${active}" tabindex="${active ? '0' : '-1'}">
                  <span>${e.code}</span>
                  <span class="tab-badge">${e.badge}</span>
                </button>`;
              })
              .join('')}
          </div>

          <div role="tabpanel" id="engine-panel-host" aria-labelledby="eng-tab-${state.activeEngine}"></div>
        </div>
      </section>

      <!-- S03B FEATURES -->
      <section class="band" id="fitur">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.features.eyebrow}</span>
            <h2>${d.features.title}</h2>
            <p>${d.features.subtitle}</p>
          </div>
          <div class="card-grid-3">
            ${d.features.items
              .map(
                (f, idx) => `
              <article class="feature-card">
                <div class="icon-tile">${FEATURE_ICONS[idx % FEATURE_ICONS.length]}</div>
                <h3>${f.title}</h3>
                <p>${f.body}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- S04 3-STEP ONBOARDING -->
      <section class="band band-alt" id="cara">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.steps.eyebrow}</span>
            <h2>${d.steps.title}</h2>
            <p>${d.steps.subtitle}</p>
          </div>
          <div class="card-grid-3">
            ${d.steps.items
              .map(
                (s, idx) => `
              <article class="step-card">
                <span class="step-num">${idx + 1}</span>
                <h3>${s.title}</h3>
                <p>${s.body}</p>
              </article>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- S05 TRANSPARENT AUDIT LAB -->
      <section class="band" id="bukti">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.audit.eyebrow}</span>
            <h2>${d.audit.title}</h2>
            <p>${d.audit.subtitle}</p>
          </div>

          <div class="audit-shell">
            <div class="audit-controls">
              <div class="pill-group" role="group" aria-label="Select engine curve">
                ${ENGINE_ORDER.map(
                  (id) => `
                  <button type="button" class="pill-btn js-audit-engine" data-engine="${id}" aria-pressed="${state.auditEngine === id}">
                    ${ENGINES[id].code}
                  </button>`
                ).join('')}
              </div>

              <div class="pill-group" role="group" aria-label="Select audit period">
                <button type="button" class="pill-btn js-audit-regime" data-regime="super2yr" aria-pressed="${state.auditRegime === 'super2yr'}">${d.audit.regimeSuper}</button>
                <button type="button" class="pill-btn js-audit-regime" data-regime="blind2yr" aria-pressed="${state.auditRegime === 'blind2yr'}">${d.audit.regimeBlind}</button>
              </div>
            </div>

            <div class="audit-controls" style="margin-top:-8px;">
              <div class="pill-group" role="group" aria-label="Simulate deposit">
                <span class="pill-label">${d.audit.depositLabel}</span>
                ${[200, 300, 500]
                  .map(
                    (dep) => `
                  <button type="button" class="pill-btn js-audit-deposit" data-deposit="${dep}" aria-pressed="${state.auditDeposit === dep}">
                    $${dep}
                  </button>`
                  )
                  .join('')}
              </div>
            </div>

            <div id="audit-blind-note" class="honest-callout" style="margin-bottom:16px;" hidden></div>
            <div id="audit-guardrail" class="guardrail-bar safe" role="status"></div>

            <div class="chart-card">
              <div class="chart-header">
                <h3>${d.audit.chartTitle}</h3>
                <span class="chart-readout" id="audit-readout"></span>
              </div>
              <div id="audit-chart-host"></div>
              <div class="chart-header" style="margin-top:20px;">
                <h3>${d.audit.heatmapTitle}</h3>
              </div>
              <div id="audit-heatmap-host" class="heatmap-grid"></div>
              <p class="audit-hint">${d.audit.hoverHint}</p>
            </div>

            <div tabindex="0" role="region" aria-labelledby="audit-table-caption" class="table-wrapper">
              <table class="audit-table">
                <caption id="audit-table-caption">${d.audit.tableCaption}</caption>
                <thead>
                  <tr>
                    ${d.audit.tableHeaders.map((h) => `<th scope="col">${h}</th>`).join('')}
                  </tr>
                </thead>
                <tbody id="audit-tbody">
                  ${ENGINE_ORDER.map((id) => {
                    const e = ENGINES[id];
                    const h = d.audit.tableHeaders;
                    return `<tr data-engine="${id}" class="${state.auditEngine === id ? 'active-row' : ''}">
                      <th scope="row">${e.code} <span class="tab-badge">${e.badge}</span><span class="table-subname">${e.fullName}</span></th>
                      <td data-label="${h[1]}">${e.super2yr.trades.toLocaleString('en-US')}</td>
                      <td data-label="${h[2]}">${e.super2yr.winRate.toFixed(1)}%</td>
                      <td data-label="${h[3]}">${e.super2yr.pf.toFixed(3)}</td>
                      <td data-label="${h[4]}" class="val-pos">${formatSignedUsd(e.super2yr.netUsd)}</td>
                      <td data-label="${h[5]}" class="${id === 'EGB' || id === 'COMBO1' ? 'val-warn' : ''}">$${e.super2yr.maxDdUsd.toFixed(2)}</td>
                      <td data-label="${h[6]}" class="val-pos">${e.super2yr.bootstrapPct.toFixed(2)}%</td>
                    </tr>`;
                  }).join('')}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <!-- S06 LICENSE PRICING -->
      <section class="band band-alt" id="harga">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.pricing.eyebrow}</span>
            <h2>${d.pricing.title}</h2>
            <p>${d.pricing.subtitle}</p>
          </div>

          <div class="price-grid">
            ${LICENSE_TIERS.map((tier) => {
              const selected = state.selectedTierId === tier.id;
              const feats = isId ? tier.featuresId : tier.featuresEn;
              return `<article class="price-card ${tier.featured ? 'featured' : ''} ${selected ? 'selected' : ''}">
                ${tier.featured ? `<span class="price-tag">${isId ? tier.badgeId : tier.badgeEn}</span>` : ''}
                <div class="price-dur">${isId ? tier.durationId : tier.durationEn}</div>
                <div class="price-amt">${isId ? tier.priceShortId : tier.priceShortEn}</div>
                <div class="price-usdt-est js-tier-usdt" data-price-idr="${tier.priceIdr}">≈ ${formatUsdt(tier.priceIdr, state.fx.idrRate)}</div>
                <div class="price-sub">${isId ? tier.subLabelId : tier.subLabelEn}</div>
                <ul class="price-list">
                  ${feats.map((f) => `<li>${SVG.check}<span>${f}</span></li>`).join('')}
                </ul>
                <button
                  type="button"
                  class="btn ${selected ? 'btn-primary' : tier.featured ? 'btn-bullion' : 'btn-outline'} btn-full js-order-tier"
                  data-tier-id="${tier.id}"
                >
                  ${selected ? d.pricing.selectedBtn : d.pricing.selectBtn}
                </button>
              </article>`;
            }).join('')}
          </div>

          <div class="advisory-banner">${d.pricing.advisory}</div>
        </div>
      </section>

      <!-- S07 LIVE MULTI-CURRENCY CALCULATOR -->
      <section class="band" id="kalkulator">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.calc.eyebrow}</span>
            <h2>${d.calc.title}</h2>
            <p>${d.calc.subtitle}</p>
          </div>

          <div class="calc-box">
            <div class="fx-status" role="status">
              <span class="pulse-dot" aria-hidden="true"></span>
              <span id="fx-status-text">${d.calc.statusLoading}</span>
            </div>

            <div class="calc-grid">
              <div class="field-card">
                <label for="calc-idr-amount">${d.calc.idrLabel}</label>
                <input id="calc-idr-amount" type="number" min="0" max="1000000000" step="1000" value="${state.fx.idrAmount}" />
                <span class="field-sub">${d.calc.idrSub} · ${getSelectedTier().code}</span>
              </div>

              <div class="field-card">
                <label for="calc-idr-rate">${d.calc.idrRateLabel}</label>
                <input id="calc-idr-rate" type="number" min="1" max="1000000" step="10" value="${state.fx.idrRate}" />
                <span class="field-sub" id="calc-idr-sub"></span>
              </div>

              <div class="field-card">
                <label for="calc-myr-rate">${d.calc.myrRateLabel}</label>
                <input id="calc-myr-rate" type="number" min="0.01" max="1000" step="0.01" value="${state.fx.myrRate}" />
                <span class="field-sub" id="calc-myr-sub"></span>
              </div>

              <div class="field-card total-card">
                <label>${d.calc.totalLabel}</label>
                <div class="total-val" id="calc-total-idr">Rp 0</div>
                <div class="total-val usdt" id="calc-total-usdt">≈ 0.00 USDT</div>
                <div class="total-val myr" id="calc-total-myr">≈ RM 0.00</div>
              </div>
            </div>

            <div class="calc-footer">
              <p class="calc-note">${d.calc.note}</p>
              <a href="/checkout" class="btn btn-primary btn-sm js-go-checkout">${d.calc.goToPay}</a>
            </div>
          </div>
        </div>
      </section>

      <!-- S08 DEDICATED CHECKOUT GATE (QRIS & USDT LIVE ONLY ON /checkout) -->
      <section class="band band-alt" id="pembayaran">
        <div class="wrap">
          <div class="checkout-gate-card">
            <span class="eyebrow">${d.checkoutGate.eyebrow}</span>
            <h2 style="margin:0 0 12px;font-size:clamp(1.5rem,3vw,2.1rem);">${d.checkoutGate.title}</h2>
            <p style="margin:0 auto;max-width:620px;color:var(--color-text-muted);">${d.checkoutGate.subtitle}</p>
            <div class="checkout-gate-pills">
              <span>${SVG.check} ${d.checkoutGate.qrisPill}</span>
              <span>${SVG.check} ${d.checkoutGate.usdtPill}</span>
              <span>${SVG.check} ${d.checkoutGate.waPill}</span>
            </div>
            <a href="/checkout" class="btn btn-bullion js-go-checkout">${d.checkoutGate.btn}</a>
          </div>
        </div>
      </section>

      <!-- S09 CONTACT DESK (WHATSAPP) -->
      <section class="band" id="kontak">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.contact.eyebrow}</span>
            <h2>${d.contact.title}</h2>
            <p>${d.contact.subtitle}</p>
          </div>
          <div class="contact-card">
            <div class="contact-avatar">${SVG.whatsapp}</div>
            <p class="contact-handle">${SITE_CONFIG.whatsappDisplay}</p>
            <p class="contact-role">${d.contact.role}</p>
            <a href="${waConsultUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-full">${SVG.whatsapp} ${d.contact.btn}</a>
            <p class="contact-hours">${d.contact.hours}</p>
          </div>
        </div>
      </section>

      <!-- S09B FAQ -->
      <section class="band band-alt" id="faq">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.faq.eyebrow}</span>
            <h2>${d.faq.title}</h2>
            <p>${d.faq.subtitle}</p>
          </div>
          <div class="faq-list">
            ${d.faq.items
              .map(
                (item, idx) => `
              <div class="faq-item">
                <button type="button" class="faq-trigger" aria-expanded="false" aria-controls="faq-body-${idx}" id="faq-btn-${idx}">
                  <span>${item.q}</span>
                  <span class="faq-plus" aria-hidden="true">+</span>
                </button>
                <div class="faq-body" id="faq-body-${idx}" role="region" aria-labelledby="faq-btn-${idx}" hidden>
                  ${item.a}
                </div>
              </div>`
              )
              .join('')}
          </div>
        </div>
      </section>

      <!-- S10 FINAL CTA -->
      <section class="band">
        <div class="wrap">
          <div class="final-cta">
            <h2>${d.finalCta.title}</h2>
            <p>${d.finalCta.subtitle}</p>
            <div class="hero-cta-row" style="margin-bottom:0;">
              <a href="/checkout" class="btn btn-primary js-go-checkout">${d.finalCta.primary}</a>
              <a href="${waConsultUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">${SVG.whatsapp} ${d.finalCta.secondary}</a>
            </div>
          </div>
        </div>
      </section>
    </main>
  `;
}

function renderCheckoutView(d: (typeof I18N)['id']): string {
  const isId = state.lang === 'id';
  const waHref = getWhatsAppUrl(buildWhatsAppOrderTemplate());

  return `
    <main id="main-content" class="checkout-page">
      <div class="wrap">
        <div class="checkout-top-bar">
          <a href="/" class="btn btn-outline btn-sm js-nav-home">${SVG.arrowLeft} ${d.nav.backHome}</a>
          <div class="fx-status" style="margin-bottom:0;" role="status">
            <span class="pulse-dot" aria-hidden="true"></span>
            <span id="fx-status-text">${d.calc.statusLoading}</span>
          </div>
        </div>

        <div class="section-head" style="text-align:left;margin:0 0 var(--space-6);max-width:none;">
          <span class="eyebrow">${d.checkout.eyebrow}</span>
          <h1 style="margin:0 0 8px;font-size:clamp(1.65rem,3.4vw,2.35rem);">${d.checkout.title}</h1>
          <p>${d.checkout.subtitle}</p>
        </div>

        <div class="checkout-layout">
          <!-- LEFT COLUMN: TIER + BUYER DETAILS + WHATSAPP TEMPLATE -->
          <div>
            <section class="checkout-block">
              <h2>${d.checkout.tierHeading}</h2>
              <div class="tier-selector-grid">
                ${LICENSE_TIERS.map((tier) => {
                  const active = state.selectedTierId === tier.id;
                  return `<button type="button" class="tier-option js-checkout-tier" data-tier-id="${tier.id}" aria-pressed="${active}">
                    <span class="tier-opt-dur">${isId ? tier.durationId : tier.durationEn}</span>
                    <span class="tier-opt-price">${isId ? tier.priceShortId : tier.priceShortEn}</span>
                    <span class="tier-opt-usdt js-tier-usdt" data-price-idr="${tier.priceIdr}">≈ ${formatUsdt(tier.priceIdr, state.fx.idrRate)}</span>
                  </button>`;
                }).join('')}
              </div>

              <div class="checkout-summary-strip">
                <div>
                  <div style="font-size:0.75rem;color:var(--color-text-muted);">${d.checkout.summaryTotal}</div>
                  <strong id="checkout-summary-idr">${formatIdrExact(state.fx.idrAmount)}</strong>
                </div>
                <div class="mono" style="font-size:0.8rem;color:var(--color-accent);text-align:right;" id="checkout-summary-usdt">
                  ≈ ${formatUsdt(state.fx.idrAmount, state.fx.idrRate)}
                </div>
              </div>
            </section>

            <section class="checkout-block">
              <h2>${d.checkout.buyerHeading}</h2>
              <div class="buyer-grid">
                <div class="mt5-input-row" style="margin:0;">
                  <label for="buyer-name-input">${d.checkout.nameLabel}</label>
                  <input id="buyer-name-input" type="text" maxlength="40" placeholder="${d.checkout.namePlaceholder}" value="${state.buyerName}" />
                </div>
                <div class="mt5-input-row" style="margin:0;">
                  <label for="checkout-mt5-input">${d.checkout.mt5IdLabel}</label>
                  <input id="checkout-mt5-input" type="text" inputmode="numeric" maxlength="20" placeholder="${d.checkout.mt5IdPlaceholder}" value="${state.mt5AccountId}" />
                </div>
              </div>
            </section>

            <section class="checkout-block">
              <div class="cmd-box-head" style="margin-bottom:12px;">
                <h2 style="margin:0;">${d.checkout.templateHeading}</h2>
                <button type="button" class="btn btn-outline btn-sm" id="btn-copy-wa-template">${d.checkout.copyTemplate}</button>
              </div>
              <pre class="wa-template-pre js-wa-template-preview">${buildWhatsAppOrderTemplate()}</pre>
              <h3 style="margin:18px 0 8px;font-size:0.86rem;">${d.checkout.stepsTitle}</h3>
              <ol class="pay-steps">
                ${d.checkout.steps.map((st) => `<li>${st}</li>`).join('')}
              </ol>
              <a href="${waHref}" target="_blank" rel="noopener noreferrer" class="btn btn-wa btn-full js-wa-order-link">
                ${SVG.whatsapp} ${d.checkout.confirmWaBtn}
              </a>
            </section>
          </div>

          <!-- RIGHT COLUMN: PAYMENT RAIL TABS (QRIS & USDT BEP20) -->
          <div>
            <section class="checkout-block" style="margin-bottom:0;">
              <h2>${d.checkout.methodHeading}</h2>

              <div class="tablist-scroll centered" role="tablist" id="pay-tablist" aria-label="Payment Methods">
                <button type="button" role="tab" class="tab-btn" id="pay-tab-qris" data-tab-id="qris" aria-selected="${state.paymentTab === 'qris'}" tabindex="${state.paymentTab === 'qris' ? '0' : '-1'}">
                  ${d.checkout.tabQris}
                </button>
                <button type="button" role="tab" class="tab-btn" id="pay-tab-usdt" data-tab-id="usdt" aria-selected="${state.paymentTab === 'usdt'}" tabindex="${state.paymentTab === 'usdt' ? '0' : '-1'}">
                  ${d.checkout.tabUsdt}
                </button>
              </div>

              <div role="tabpanel" id="panel-qris" aria-labelledby="pay-tab-qris" ${state.paymentTab !== 'qris' ? 'hidden' : ''}>
                <div class="pay-panel-inner qris">
                  <div class="pay-head">
                    <h3>${SITE_CONFIG.qrisMerchantName}</h3>
                    <span class="pay-subpill">NMID: ${SITE_CONFIG.qrisNmid}</span>
                  </div>
                  <div class="warn-box">
                    <strong>${d.checkout.qrisWarningTitle}</strong>
                    ${d.checkout.qrisWarningBody}
                  </div>
                  <div class="qris-card">
                    <div class="qris-img-frame">
                      <img
                        src="${SITE_CONFIG.qrisImagePath}"
                        alt="QRIS ${SITE_CONFIG.qrisMerchantName} NMID ${SITE_CONFIG.qrisNmid}"
                        class="qris-img"
                      />
                    </div>
                    <p>${d.checkout.qrisScanHint}</p>
                    <div class="qris-download-row">
                      <a href="${SITE_CONFIG.qrisImagePath}" download="QRIS-Ethereaa-Digital-Service.jpg" class="btn btn-outline btn-sm">
                        ${d.checkout.qrisDownloadBtn}
                      </a>
                    </div>
                    <p style="font-size:0.75rem;">${d.checkout.qrisNote}</p>
                  </div>
                </div>
              </div>

              <div role="tabpanel" id="panel-usdt" aria-labelledby="pay-tab-usdt" ${state.paymentTab !== 'usdt' ? 'hidden' : ''}>
                <div class="pay-panel-inner usdt">
                  <div class="pay-head">
                    <h3>${SITE_CONFIG.qrisMerchantName}</h3>
                    <span class="pay-subpill">${d.checkout.usdtNetwork}</span>
                  </div>
                  <div class="checkout-summary-strip" style="margin:0 0 16px;">
                    <span style="font-size:0.8rem;color:var(--color-text-muted);">${d.checkout.usdtExactLabel}</span>
                    <strong id="usdt-exact-amount" style="color:var(--color-accent);">${formatUsdt(state.fx.idrAmount, state.fx.idrRate)}</strong>
                  </div>
                  <div class="wallet-box">
                    <code class="wallet-addr" id="usdt-wallet-addr">${SITE_CONFIG.usdtBep20Address}</code>
                    <button type="button" class="btn btn-primary btn-sm" id="btn-copy-wallet">${d.checkout.usdtCopy}</button>
                  </div>
                  <div class="warn-box">
                    <strong>${d.checkout.usdtWarningTitle}</strong>
                    ${d.checkout.usdtWarningBody}
                  </div>
                  <p style="text-align:center;font-size:0.8rem;color:var(--color-accent);margin:0;">${d.checkout.usdtParity}</p>
                </div>
              </div>
            </section>
          </div>
        </div>
      </div>
    </main>
  `;
}

function renderApp(): void {
  if (destroyHeroCanvas) {
    destroyHeroCanvas();
    destroyHeroCanvas = null;
  }

  document.documentElement.lang = state.lang;
  const d = I18N[state.lang];
  const isId = state.lang === 'id';
  const app = document.getElementById('app');
  if (!app) return;

  const waConsultUrl = getWhatsAppUrl(d.contact.consultMsg);

  app.innerHTML = `
    ${renderNavbar(d, waConsultUrl)}
    ${state.route === 'checkout' ? renderCheckoutView(d) : renderHomeView(d, waConsultUrl)}

    <footer class="site-footer" id="footer">
      <div class="wrap">
        <div class="footer-top">
          <div class="brand">
            ${SVG.logo}
            <span class="brand-text">
              <span class="brand-name">ETHEREAA DIGITAL SERVICE</span>
              <span class="brand-sub">${d.footer.tagline}</span>
            </span>
          </div>
          <div class="footer-links">
            <button type="button" class="link-btn" id="open-risk-modal">${d.footer.riskLink}</button>
            <button type="button" class="link-btn" id="open-privacy-modal">${d.footer.privacyLink}</button>
            <a href="${waConsultUrl}" target="_blank" rel="noopener noreferrer" class="link-btn">WhatsApp ${SITE_CONFIG.whatsappDisplay}</a>
          </div>
        </div>

        <div class="risk-box">
          <strong>${d.footer.disclaimerTitle}</strong>
          ${d.footer.disclaimerBody}
        </div>
        <p class="footer-copy">${d.footer.rights}</p>
      </div>
    </footer>

    <a href="${waConsultUrl}" target="_blank" rel="noopener noreferrer" class="fab-contact" aria-label="${d.nav.cta}">
      ${SVG.whatsapp}
    </a>

    <!-- Native Modal Dialogs (Modern Web Guidance) -->
    <dialog id="specs-dialog" class="eq-dialog" closedby="any" aria-labelledby="specs-dialog-title">
      <div class="dialog-head">
        <h1 id="specs-dialog-title">${d.dialogs.specsTitle}</h1>
        <form method="dialog">
          <button type="submit" class="btn btn-outline btn-sm" autofocus>${d.dialogs.close}</button>
        </form>
      </div>
      <div class="dialog-body" id="specs-dialog-body"></div>
      <div class="dialog-foot">
        <form method="dialog">
          <button type="submit" class="btn btn-primary btn-sm">${d.dialogs.close}</button>
        </form>
      </div>
    </dialog>

    <dialog id="legal-dialog" class="eq-dialog" closedby="any" aria-labelledby="legal-dialog-title">
      <div class="dialog-head">
        <h1 id="legal-dialog-title">${d.dialogs.legalTitle}</h1>
        <form method="dialog">
          <button type="submit" class="btn btn-outline btn-sm" autofocus>${d.dialogs.close}</button>
        </form>
      </div>
      <div class="dialog-body">
        <h2>${d.footer.disclaimerTitle}</h2>
        <p>${d.footer.disclaimerBody}</p>
        <h2>${isId ? 'Kebijakan Privasi & Pemroses Data' : 'Privacy Policy & External Processors'}</h2>
        <p>${
          isId
            ? 'Situs Ethereaa Digital Service beroperasi sebagai portal informasi dan pemesanan statis tanpa menyimpan akun login, cookie pelacak iklan, ataupun data kartu kredit. Layanan eksternal yang diakses peramban hanya: (1) open.er-api.com untuk kurs USD/IDR/MYR publik, (2) Google Fonts untuk tipografi, dan (3) tautan eksternal menuju WhatsApp resmi saat Anda mengonfirmasi pesanan.'
            : 'Ethereaa Digital Service operates as a static informational and ordering portal storing no user logins, ad-tracking cookies, or credit card details. External services accessed by your browser are limited to: (1) open.er-api.com for public FX quotes, (2) Google Fonts for typography, and (3) external WhatsApp links when you confirm your order.'
        }</p>
        <h2>${isId ? 'Ketentuan Lisensi Perangkat Lunak' : 'Software License Terms'}</h2>
        <p>${
          isId
            ? 'Lisensi terikat per nomor akun MetaTrader 5 sesuai durasi paket pilihan. File perangkat lunak (.ex5) dan preset (.set) tidak diperkenankan untuk diperjualbelikan ulang atau didistribusikan tanpa izin tertulis dari Ethereaa Digital Service.'
            : 'Licenses bind to specific MetaTrader 5 account numbers per your chosen tier. Compiled binaries (.ex5) and preset files (.set) may not be redistributed or resold without written authorization from Ethereaa Digital Service.'
        }</p>
      </div>
      <div class="dialog-foot">
        <form method="dialog">
          <button type="submit" class="btn btn-primary btn-sm">${d.dialogs.close}</button>
        </form>
      </div>
    </dialog>
  `;

  bindEvents();
  if (state.route === 'home') {
    renderEnginePanel();
    renderAuditSection();
    const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
    if (canvas) destroyHeroCanvas = initHeroCanvas(canvas);
  }
  syncCalculatorOutputs();
}

function bindEvents(): void {
  const d = I18N[state.lang];

  // Theme switcher (Light default <-> Dark)
  document.getElementById('theme-toggle')?.addEventListener('click', () => {
    const next: ThemeMode = state.theme === 'dark' ? 'light' : 'dark';
    applyTheme(next, true);
    renderApp();
  });

  // Language switcher
  document.querySelectorAll<HTMLButtonElement>('.lang-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const next = btn.dataset.lang as Lang | undefined;
      if (next && next !== state.lang) {
        state.lang = next;
        renderApp();
      }
    });
  });

  // SPA navigation links
  document.querySelectorAll<HTMLAnchorElement>('.js-go-checkout').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('checkout');
    });
  });

  document.querySelectorAll<HTMLAnchorElement>('.js-nav-home').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('home');
    });
  });

  document.querySelectorAll<HTMLAnchorElement>('.js-nav-anchor').forEach((a) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      const hash = a.dataset.hash || '';
      navigateTo('home', { hash });
    });
  });

  // Mobile drawer toggle
  const menuBtn = document.getElementById('mobile-menu-toggle');
  const drawer = document.getElementById('mobile-drawer');
  menuBtn?.addEventListener('click', () => {
    state.mobileMenuOpen = !state.mobileMenuOpen;
    drawer?.classList.toggle('open', state.mobileMenuOpen);
    menuBtn.setAttribute('aria-expanded', String(state.mobileMenuOpen));
  });
  drawer?.querySelectorAll('a').forEach((a) => {
    a.addEventListener('click', () => {
      state.mobileMenuOpen = false;
      drawer.classList.remove('open');
      menuBtn?.setAttribute('aria-expanded', 'false');
    });
  });

  // Hero 3-Engine identity chips -> jump directly to #engines and activate tab
  document.querySelectorAll<HTMLButtonElement>('.js-jump-engine').forEach((chip) => {
    chip.addEventListener('click', () => {
      const id = chip.dataset.engine as EngineId | undefined;
      if (!id) return;
      state.activeEngine = id;
      const engTablistEl = document.getElementById('engine-tablist');
      engTablistEl?.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((t) => {
        const active = t.dataset.tabId === id;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
      });
      document.getElementById('engine-panel-host')?.setAttribute('aria-labelledby', `eng-tab-${id}`);
      renderEnginePanel();
      document.getElementById('engines')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Engine Explorer Tabs (home)
  const engTablist = document.getElementById('engine-tablist');
  if (engTablist) {
    const selectEng = (id: string) => {
      state.activeEngine = id as EngineId;
      engTablist.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((t) => {
        const active = t.dataset.tabId === id;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
      });
      document.getElementById('engine-panel-host')?.setAttribute('aria-labelledby', `eng-tab-${id}`);
      renderEnginePanel();
    };
    engTablist.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((t) => {
      t.addEventListener('click', () => {
        if (t.dataset.tabId) selectEng(t.dataset.tabId);
      });
    });
    wireTablistKeyboard(engTablist, selectEng);
  }

  // Audit Lab controls (home)
  document.querySelectorAll<HTMLButtonElement>('.js-audit-engine').forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.engine as EngineId | undefined;
      if (!id) return;
      state.auditEngine = id;
      document.querySelectorAll<HTMLButtonElement>('.js-audit-engine').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.engine === id));
      });
      renderAuditSection();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.js-audit-regime').forEach((btn) => {
    btn.addEventListener('click', () => {
      const reg = btn.dataset.regime as RegimeId | undefined;
      if (!reg) return;
      state.auditRegime = reg;
      document.querySelectorAll<HTMLButtonElement>('.js-audit-regime').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.regime === reg));
      });
      renderAuditSection();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.js-audit-deposit').forEach((btn) => {
    btn.addEventListener('click', () => {
      const dep = Number(btn.dataset.deposit);
      if (!Number.isFinite(dep)) return;
      state.auditDeposit = dep;
      document.querySelectorAll<HTMLButtonElement>('.js-audit-deposit').forEach((b) => {
        b.setAttribute('aria-pressed', String(Number(b.dataset.deposit) === dep));
      });
      renderAuditSection();
    });
  });

  // Pricing order CTA on home -> navigates straight to /checkout with tier selected
  document.querySelectorAll<HTMLButtonElement>('.js-order-tier').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.tierId;
      if (tid) navigateTo('checkout', { tierId: tid });
    });
  });

  // Home Calculator live inputs
  const idrAmountInput = document.getElementById('calc-idr-amount') as HTMLInputElement | null;
  const idrRateInput = document.getElementById('calc-idr-rate') as HTMLInputElement | null;
  const myrRateInput = document.getElementById('calc-myr-rate') as HTMLInputElement | null;

  idrAmountInput?.addEventListener('input', () => {
    state.fx.idrAmount = sanitizePositiveNumber(idrAmountInput.value, 1000000000);
    syncCalculatorOutputs();
  });
  idrRateInput?.addEventListener('input', () => {
    state.fx.idrRate = sanitizePositiveNumber(idrRateInput.value, 1000000);
    state.fx.mode = 'manual';
    syncCalculatorOutputs();
  });
  myrRateInput?.addEventListener('input', () => {
    state.fx.myrRate = sanitizePositiveNumber(myrRateInput.value, 1000);
    state.fx.mode = 'manual';
    syncCalculatorOutputs();
  });

  // Checkout page tier selector
  document.querySelectorAll<HTMLButtonElement>('.js-checkout-tier').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.tierId;
      const found = LICENSE_TIERS.find((t) => t.id === tid);
      if (!found) return;
      state.selectedTierId = found.id;
      state.fx.idrAmount = found.priceIdr;
      document.querySelectorAll<HTMLButtonElement>('.js-checkout-tier').forEach((b) => {
        b.setAttribute('aria-pressed', String(b.dataset.tierId === found.id));
      });
      window.history.replaceState(
        { route: 'checkout' },
        '',
        `/checkout?tier=${encodeURIComponent(state.selectedTierId)}&method=${state.paymentTab}`
      );
      syncCalculatorOutputs();
    });
  });

  // Checkout buyer inputs
  const nameInp = document.getElementById('buyer-name-input') as HTMLInputElement | null;
  const mt5Inp = document.getElementById('checkout-mt5-input') as HTMLInputElement | null;
  nameInp?.addEventListener('input', () => {
    state.buyerName = nameInp.value.slice(0, 40);
    syncCheckoutWhatsApp();
  });
  mt5Inp?.addEventListener('input', () => {
    state.mt5AccountId = mt5Inp.value.replace(/[^0-9A-Za-z_-]/g, '');
    syncCheckoutWhatsApp();
  });

  // Payment method tabs on /checkout
  const payTablist = document.getElementById('pay-tablist');
  if (payTablist) {
    const selectPay = (id: string) => {
      state.paymentTab = id === 'usdt' ? 'usdt' : 'qris';
      payTablist.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((t) => {
        const active = t.dataset.tabId === state.paymentTab;
        t.setAttribute('aria-selected', String(active));
        t.tabIndex = active ? 0 : -1;
      });
      const pQris = document.getElementById('panel-qris');
      const pUsdt = document.getElementById('panel-usdt');
      if (pQris) pQris.hidden = state.paymentTab !== 'qris';
      if (pUsdt) pUsdt.hidden = state.paymentTab !== 'usdt';
      window.history.replaceState(
        { route: 'checkout' },
        '',
        `/checkout?tier=${encodeURIComponent(state.selectedTierId)}&method=${state.paymentTab}`
      );
      syncCheckoutWhatsApp();
    };
    payTablist.querySelectorAll<HTMLButtonElement>('[role="tab"]').forEach((t) => {
      t.addEventListener('click', () => {
        if (t.dataset.tabId) selectPay(t.dataset.tabId);
      });
    });
    wireTablistKeyboard(payTablist, selectPay);
  }

  // Copy USDT wallet
  document.getElementById('btn-copy-wallet')?.addEventListener('click', (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    btn.textContent = d.checkout.usdtCopied;
    void copyText(SITE_CONFIG.usdtBep20Address);
    window.setTimeout(() => {
      btn.textContent = d.checkout.usdtCopy;
    }, 2000);
  });

  // Copy WhatsApp message template
  document.getElementById('btn-copy-wa-template')?.addEventListener('click', (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    btn.textContent = d.checkout.copiedTemplate;
    void copyText(buildWhatsAppOrderTemplate());
    window.setTimeout(() => {
      btn.textContent = d.checkout.copyTemplate;
    }, 2000);
  });

  // FAQ Accordions
  document.querySelectorAll<HTMLButtonElement>('.faq-trigger').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      const expanded = trigger.getAttribute('aria-expanded') === 'true';
      const bodyId = trigger.getAttribute('aria-controls');
      const body = bodyId ? document.getElementById(bodyId) : null;
      trigger.setAttribute('aria-expanded', String(!expanded));
      if (body) body.hidden = expanded;
    });
  });

  // Legal & Risk Modal
  document.getElementById('open-risk-modal')?.addEventListener('click', openLegalDialog);
  document.getElementById('open-privacy-modal')?.addEventListener('click', openLegalDialog);

  if (!('closedBy' in HTMLDialogElement.prototype)) {
    const outside = (e: PointerEvent, dlg: HTMLDialogElement) => {
      const r = dlg.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };
    document.querySelectorAll<HTMLDialogElement>('dialog[closedby="any"]').forEach((dlg) => {
      let downOut = false;
      dlg.addEventListener('pointerdown', (e) => {
        downOut = outside(e, dlg);
      });
      dlg.addEventListener('pointerup', (e) => {
        if (downOut && outside(e, dlg)) dlg.close();
      });
    });
  }
}

window.addEventListener('popstate', () => {
  const parsed = parseRouteFromLocation();
  state.route = parsed.route;
  if (parsed.tier) {
    const t = LICENSE_TIERS.find((x) => x.id === parsed.tier);
    if (t) {
      state.selectedTierId = t.id;
      state.fx.idrAmount = t.priceIdr;
    }
  }
  if (parsed.method) state.paymentTab = parsed.method;
  renderApp();
});

window.addEventListener('storage', (e) => {
  if (e.key === 'eds-theme') {
    const next: ThemeMode = e.newValue === 'dark' ? 'dark' : 'light';
    if (next !== state.theme) {
      applyTheme(next, false);
      renderApp();
    }
  }
});

async function bootstrap(): Promise<void> {
  applyTheme(state.theme, false);
  renderApp();
  const rates = await fetchLiveFxRates();
  if (state.fx.mode === 'loading') {
    state.fx.idrRate = rates.idr;
    state.fx.myrRate = rates.myr;
    state.fx.mode = rates.live ? 'live' : 'fallback';
    syncCalculatorOutputs();
  }
}

bootstrap();
