import './styles/app.css';
import {
  ENGINES,
  ENGINE_ORDER,
  LIVE_VPS_TELEMETRY,
  type EngineId,
  type RegimeId,
} from './data/eaData';
import { I18N, type Lang } from './data/i18n';
import { LICENSE_TIERS, SITE_CONFIG, getTelegramUrl } from './data/pricing';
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

interface AppState {
  lang: Lang;
  activeEngine: EngineId;
  auditEngine: EngineId;
  auditRegime: RegimeId;
  auditDeposit: number;
  selectedTierId: string;
  paymentTab: 'qris' | 'usdt';
  mt5AccountId: string;
  fx: FxState;
  mobileMenuOpen: boolean;
}

const state: AppState = {
  lang: 'id',
  activeEngine: 'COMBO2',
  auditEngine: 'COMBO2',
  auditRegime: 'super2yr',
  auditDeposit: 200,
  selectedTierId: 'quarterly',
  paymentTab: 'qris',
  mt5AccountId: '',
  fx: {
    idrAmount: 999000,
    idrRate: SITE_CONFIG.fallbackIdrRate,
    myrRate: SITE_CONFIG.fallbackMyrRate,
    mode: 'loading',
  },
  mobileMenuOpen: false,
};

let destroyHeroCanvas: (() => void) | null = null;

// Clean bespoke inline SVGs (zero emojis as UI chrome)
const SVG = {
  logo: `<svg class="brand-mark" viewBox="0 0 64 64" fill="none" aria-hidden="true">
    <rect width="64" height="64" rx="14" fill="#13171d" stroke="#262f3d" stroke-width="2"/>
    <path d="M32 10L52 22V42L32 54L12 42V22L32 10Z" stroke="#10b981" stroke-width="3" fill="#0b0d10"/>
    <path d="M18 37L26 29L33 34L46 21" stroke="#e0ae49" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>
    <circle cx="46" cy="21" r="3.5" fill="#10b981"/>
  </svg>`,
  check: `<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  bolt: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`,
  shield: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  layers: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 2 7 12 12 22 7 12 2"/><polyline points="2 17 12 22 22 17"/><polyline points="2 12 12 17 22 12"/></svg>`,
  activity: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>`,
  cpu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/></svg>`,
  clock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  lock: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>`,
  send: `<svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>`,
  menu: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  qr: `<svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v3h-3M14 20h7"/></svg>`,
};

const FEATURE_ICONS = [SVG.shield, SVG.layers, SVG.activity, SVG.cpu, SVG.clock, SVG.lock];

function getSelectedTier() {
  return LICENSE_TIERS.find((t) => t.id === state.selectedTierId) ?? LICENSE_TIERS[2];
}

function buildConfirmationCommand(): string {
  const tier = getSelectedTier();
  const mt5 = state.mt5AccountId.trim() || '[NO_AKUN_MT5]';
  if (state.paymentTab === 'qris') {
    return `ORDER ETHEREA_SUITE ${tier.code} (${formatIdrExact(state.fx.idrAmount)} QRIS) MT5:${mt5}`;
  }
  return `ORDER ETHEREA_SUITE ${tier.code} (${formatUsdt(state.fx.idrAmount, state.fx.idrRate)} BEP20) MT5:${mt5}`;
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
  const ddWarn = eng.id === 'EGB' || eng.id === 'COMBO1';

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
          <a href="#harga" class="btn btn-primary btn-sm">${d.engines.selectForCalc}</a>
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
          <span class="val ${ddWarn ? 'warn' : ''}">$${eng.super2yr.maxDdUsd.toFixed(2)} (${eng.super2yr.maxDdPct200.toFixed(1)}%)</span>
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
        <div class="meta-row"><span>Timeframe</span><span>${eng.timeframe}</span></div>
        <div class="meta-row"><span>${isId ? 'Sesi Aktif' : 'Active Session'}</span><span>${eng.sessionUtc}</span></div>
        <div class="meta-row"><span>${isId ? 'Eksposur Lot Maks' : 'Max Lot Exposure'}</span><span>${eng.maxConcurrentLot}</span></div>
        <div class="meta-row"><span>${isId ? 'Modal Minimum' : 'Minimum Capital'}</span><span>${eng.minCapitalLabel}</span></div>
        <div class="meta-row"><span>Magic Number</span><span>${eng.magicNumber}</span></div>
        <div class="meta-row"><span>${isId ? 'Rekomendasi Akun' : 'Recommended Account'}</span><span>${isId ? eng.recommendedAccountId : eng.recommendedAccountEn}</span></div>
      </div>

      <div class="honest-callout ${eng.id === 'EGB' ? 'danger' : ''}">
        ${isId ? eng.honestNoteId : eng.honestNoteEn}
      </div>
    </div>
  `;

  document.getElementById('btn-open-specs')?.addEventListener('click', () => openSpecsDialog(eng.id));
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

  guardrailEl.className = `guardrail-bar ${scenario.safeForColdStart ? 'safe' : 'danger'}`;
  guardrailEl.innerHTML = `
    <span class="guardrail-tag">${scenario.safeForColdStart ? d.audit.safeBadge : d.audit.warnBadge}</span>
    <span>${isId ? scenario.noteId : scenario.noteEn}</span>
    <span class="mono"><strong>ROI:</strong> +${scenario.roiPct.toFixed(1)}% · <strong>Max DD:</strong> ${scenario.maxDdPct.toFixed(1)}% · <strong>Cold-Start Min:</strong> $${scenario.worstColdEq.toFixed(2)}</span>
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

  // Sync active row highlight in comparison table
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

  // Also refresh USDT estimates inside pricing cards
  document.querySelectorAll<HTMLElement>('.js-tier-usdt').forEach((el) => {
    const idr = Number(el.dataset.priceIdr);
    if (Number.isFinite(idr)) {
      el.textContent = `≈ ${formatUsdt(idr, state.fx.idrRate)}`;
    }
  });

  syncCheckoutCommand();
}

function syncCheckoutCommand(): void {
  const cmd = buildConfirmationCommand();
  document.querySelectorAll<HTMLElement>('.js-confirm-cmd').forEach((el) => {
    el.textContent = cmd;
  });
  document.querySelectorAll<HTMLAnchorElement>('.js-tg-order-link').forEach((a) => {
    a.href = getTelegramUrl(cmd);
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
    <h2>${isId ? 'Spesifikasi & Parameter Terverifikasi' : 'Verified Parameters & Architecture'}</h2>
    ${eng.specs
      .map(
        (sp) => `
      <div class="meta-row" style="margin-bottom:8px;">
        <span>${isId ? sp.keyId : sp.keyEn}</span>
        <span>${sp.val}</span>
      </div>`
      )
      .join('')}
    <h2>${isId ? 'Catatan Kejujuran Audit' : 'Audit Candor Note'}</h2>
    <p>${isId ? eng.honestNoteId : eng.honestNoteEn}</p>
  `;
  dialog.showModal();
}

function openLegalDialog(): void {
  const dialog = document.getElementById('legal-dialog') as HTMLDialogElement | null;
  if (dialog) dialog.showModal();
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

  const mainEngineIds: EngineId[] = ['COMBO2', 'EHSS', 'EFM', 'EGB'];
  const tgUrl = getTelegramUrl();

  app.innerHTML = `
    <header class="navbar">
      <div class="wrap nav-inner">
        <a href="#top" class="brand" aria-label="Etherea Quant Suite Home">
          ${SVG.logo}
          <span class="brand-text">
            <span class="brand-name">ETHEREA</span>
            <span class="brand-sub">QUANT SUITE</span>
          </span>
        </a>

        <nav class="nav-links" aria-label="Primary navigation">
          <a href="#why">${d.nav.why}</a>
          <a href="#engines">${d.nav.engines}</a>
          <a href="#fitur">${d.nav.features}</a>
          <a href="#bukti">${d.nav.audit}</a>
          <a href="#harga">${d.nav.pricing}</a>
          <a href="#kalkulator">${d.nav.calculator}</a>
          <a href="#pembayaran">${d.nav.payment}</a>
          <a href="#faq">${d.nav.faq}</a>
        </nav>

        <div class="nav-actions">
          <div class="lang-toggle" role="group" aria-label="Language switcher">
            <button type="button" class="lang-btn" data-lang="id" aria-pressed="${state.lang === 'id'}">ID</button>
            <button type="button" class="lang-btn" data-lang="en" aria-pressed="${state.lang === 'en'}">EN</button>
          </div>
          <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-info btn-sm nav-cta-desktop">
            ${SVG.send} <span>${d.nav.cta}</span>
          </a>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-toggle" aria-expanded="${state.mobileMenuOpen}" aria-controls="mobile-drawer" aria-label="${d.nav.menuLabel}">
            ${SVG.menu}
          </button>
        </div>
      </div>

      <nav id="mobile-drawer" class="mobile-drawer ${state.mobileMenuOpen ? 'open' : ''}" aria-label="Mobile navigation">
        <a href="#why">${d.nav.why}</a>
        <a href="#engines">${d.nav.engines}</a>
        <a href="#fitur">${d.nav.features}</a>
        <a href="#bukti">${d.nav.audit}</a>
        <a href="#harga">${d.nav.pricing}</a>
        <a href="#kalkulator">${d.nav.calculator}</a>
        <a href="#pembayaran">${d.nav.payment}</a>
        <a href="#faq">${d.nav.faq}</a>
        <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-info btn-sm" style="margin-top:8px;">${SVG.send} ${d.nav.cta}</a>
      </nav>
    </header>

    <main id="main-content">
      <!-- S01 HERO -->
      <section class="hero" id="top">
        <canvas id="hero-canvas" class="hero-canvas" aria-hidden="true"></canvas>
        <div class="hero-vignette" aria-hidden="true"></div>
        <div class="wrap hero-content">
          <div class="hero-pill"><span class="pulse-dot" aria-hidden="true"></span> ${d.hero.pill}</div>
          <h1>${d.hero.titlePrefix}<span class="hl">${d.hero.titleHighlight}</span>${d.hero.titleSuffix}</h1>
          <p class="hero-sub">${d.hero.subtitle}</p>

          <div class="hero-cta-row">
            <a href="#bukti" class="btn btn-primary">${d.hero.ctaPrimary}</a>
            <a href="#harga" class="btn btn-bullion">${d.hero.ctaSecondary}</a>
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

      <!-- S03 3-ENGINE EXPLORER (EHSS · EFM · EGB · COMBO 2) -->
      <section class="band band-alt" id="engines">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.engines.eyebrow}</span>
            <h2>${d.engines.title}</h2>
            <p>${d.engines.subtitle}</p>
          </div>

          <div class="tablist-scroll centered" role="tablist" id="engine-tablist" aria-label="Etherea EA Engines">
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

      <!-- S03B ENGINEERING FEATURES -->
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

      <!-- S05 VERIFIED PERFORMANCE & INTERACTIVE AUDIT LAB -->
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

              <button type="button" class="btn btn-outline btn-sm" id="btn-export-audit">${d.audit.exportBtn}</button>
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
                      <th scope="row">${e.code} <span class="tab-badge">${e.badge}</span></th>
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
                  class="btn ${selected ? 'btn-primary' : tier.featured ? 'btn-bullion' : 'btn-outline'} btn-full js-select-tier"
                  data-tier-id="${tier.id}"
                  aria-pressed="${selected}"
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
              <a href="#pembayaran" class="btn btn-primary btn-sm">${d.calc.goToPay}</a>
            </div>
          </div>
        </div>
      </section>

      <!-- S08 PAYMENT METHODS -->
      <section class="band band-alt" id="pembayaran">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.payment.eyebrow}</span>
            <h2>${d.payment.title}</h2>
            <p>${d.payment.subtitle}</p>
          </div>

          <div class="pay-shell">
            <div class="tablist-scroll centered" role="tablist" id="pay-tablist" aria-label="Payment Methods">
              <button type="button" role="tab" class="tab-btn" id="pay-tab-qris" data-tab-id="qris" aria-selected="${state.paymentTab === 'qris'}" tabindex="${state.paymentTab === 'qris' ? '0' : '-1'}">
                ${d.payment.tabQris}
              </button>
              <button type="button" role="tab" class="tab-btn" id="pay-tab-usdt" data-tab-id="usdt" aria-selected="${state.paymentTab === 'usdt'}" tabindex="${state.paymentTab === 'usdt' ? '0' : '-1'}">
                ${d.payment.tabUsdt}
              </button>
            </div>

            <div role="tabpanel" id="panel-qris" aria-labelledby="pay-tab-qris" ${state.paymentTab !== 'qris' ? 'hidden' : ''}>
              <div class="pay-panel-inner qris">
                <div class="pay-head">
                  <h3>${SITE_CONFIG.qrisMerchantName}</h3>
                  <span class="pay-subpill">NMID: ${SITE_CONFIG.qrisNmid}</span>
                </div>
                <div class="warn-box">
                  <strong>${d.payment.qrisWarningTitle}</strong>
                  ${d.payment.qrisWarningBody}
                </div>
                <div class="qris-card">
                  <div class="qris-img-frame">
                    <img
                      src="${SITE_CONFIG.qrisImagePath}"
                      alt="QRIS ${SITE_CONFIG.qrisMerchantName} NMID ${SITE_CONFIG.qrisNmid}"
                      class="qris-img"
                      loading="lazy"
                    />
                  </div>
                  <p>${d.payment.qrisScanHint}</p>
                  <div class="qris-download-row">
                    <a href="${SITE_CONFIG.qrisImagePath}" download="QRIS-Ethereaa-Digital-Service.jpg" class="btn btn-outline btn-sm">
                      ${d.payment.qrisDownloadBtn}
                    </a>
                  </div>
                  <p style="font-size:0.75rem;">${d.payment.qrisNote}</p>
                </div>
                ${renderCheckoutCommandBlock(d)}
              </div>
            </div>

            <div role="tabpanel" id="panel-usdt" aria-labelledby="pay-tab-usdt" ${state.paymentTab !== 'usdt' ? 'hidden' : ''}>
              <div class="pay-panel-inner usdt">
                <div class="pay-head">
                  <h3>${SITE_CONFIG.qrisMerchantName}</h3>
                  <span class="pay-subpill">${d.payment.usdtNetwork}</span>
                </div>
                <div class="wallet-box">
                  <code class="wallet-addr" id="usdt-wallet-addr">${SITE_CONFIG.usdtBep20Address}</code>
                  <button type="button" class="btn btn-primary btn-sm" id="btn-copy-wallet">${d.payment.usdtCopy}</button>
                </div>
                <div class="warn-box">
                  <strong>${d.payment.usdtWarningTitle}</strong>
                  ${d.payment.usdtWarningBody}
                </div>
                <p style="text-align:center;font-size:0.8rem;color:var(--color-accent);margin:0 0 16px;">${d.payment.usdtParity}</p>
                ${renderCheckoutCommandBlock(d)}
              </div>
            </div>
          </div>
        </div>
      </section>

      <!-- S09 CONTACT DESK -->
      <section class="band" id="kontak">
        <div class="wrap">
          <div class="section-head">
            <span class="eyebrow">${d.contact.eyebrow}</span>
            <h2>${d.contact.title}</h2>
            <p>${d.contact.subtitle}</p>
          </div>
          <div class="contact-card">
            <div class="contact-avatar">${SVG.send}</div>
            <p class="contact-handle">@${SITE_CONFIG.telegramHandle}</p>
            <p class="contact-role">${d.contact.role}</p>
            <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-info btn-full">${SVG.send} ${d.contact.btn}</a>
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
              <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">${SVG.send} ${d.finalCta.primary}</a>
              <a href="#bukti" class="btn btn-outline">${d.finalCta.secondary}</a>
            </div>
          </div>
        </div>
      </section>
    </main>

    <footer class="site-footer" id="footer">
      <div class="wrap">
        <div class="footer-top">
          <div class="brand">
            ${SVG.logo}
            <span class="brand-text">
              <span class="brand-name">ETHEREA QUANT SUITE</span>
              <span class="brand-sub">${d.footer.tagline}</span>
            </span>
          </div>
          <div class="footer-links">
            <button type="button" class="link-btn" id="open-risk-modal">${d.footer.riskLink}</button>
            <button type="button" class="link-btn" id="open-privacy-modal">${d.footer.privacyLink}</button>
            <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" class="link-btn">@${SITE_CONFIG.telegramHandle}</a>
          </div>
        </div>

        <div class="risk-box">
          <strong>${d.footer.disclaimerTitle}</strong>
          ${d.footer.disclaimerBody}
        </div>
        <p class="footer-copy">${d.footer.rights}</p>
      </div>
    </footer>

    <a href="${tgUrl}" target="_blank" rel="noopener noreferrer" class="fab-contact" aria-label="${d.nav.cta}">
      ${SVG.send}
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
            ? 'Situs ini adalah portal informasi statis dan tidak menyimpan akun login, cookie pelacak iklan, ataupun data kartu pembayaran. Layanan pihak ketiga yang diakses peramban hanya: (1) open.er-api.com untuk nilai tukar kurs USD/IDR/MYR publik, (2) Google Fonts untuk tipografi, dan (3) tautan eksternal menuju Telegram saat Anda memilih menghubungi desk resmi.'
            : 'This site operates as a static informational portal and stores no user accounts, advertising cookies, or payment card data. External services accessed by your browser are strictly limited to: (1) open.er-api.com for public FX quotes, (2) Google Fonts for typography, and (3) external Telegram links when you explicitly click to contact our desk.'
        }</p>
        <h2>${isId ? 'Ketentuan Lisensi Perangkat Lunak' : 'Software License Terms'}</h2>
        <p>${
          isId
            ? 'Lisensi terikat per nomor akun MetaTrader 5 sesuai paket yang dipilih. File perangkat lunak (.ex5) dan preset (.set) tidak diperkenankan untuk diperjualbelikan ulang atau didistribusikan tanpa izin tertulis.'
            : 'Licenses bind to specific MetaTrader 5 account numbers per your chosen tier. Compiled binaries (.ex5) and audited preset files (.set) may not be redistributed or resold without written authorization.'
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
  renderEnginePanel();
  renderAuditSection();
  syncCalculatorOutputs();

  const canvas = document.getElementById('hero-canvas') as HTMLCanvasElement | null;
  if (canvas) destroyHeroCanvas = initHeroCanvas(canvas);
}

function renderCheckoutCommandBlock(d: (typeof I18N)['id']): string {
  return `
    <div class="mt5-input-row">
      <label>${d.payment.mt5IdLabel}</label>
      <input type="text" class="js-mt5-input" inputmode="numeric" maxlength="20" placeholder="${d.payment.mt5IdPlaceholder}" value="${state.mt5AccountId}" aria-label="${d.payment.mt5IdLabel}" />
    </div>
    <div class="cmd-box">
      <div class="cmd-box-head">
        <span>${d.payment.formatTitle}</span>
        <button type="button" class="btn btn-outline btn-sm js-copy-cmd">${d.payment.copyCmd}</button>
      </div>
      <code class="cmd-code js-confirm-cmd">${buildConfirmationCommand()}</code>
    </div>
    <h4 style="margin:0 0 8px;font-size:0.85rem;">${d.payment.stepsTitle}</h4>
    <ol class="pay-steps">
      ${d.payment.steps.map((st) => `<li>${st}</li>`).join('')}
    </ol>
    <a href="${getTelegramUrl(buildConfirmationCommand())}" target="_blank" rel="noopener noreferrer" class="btn btn-info btn-full js-tg-order-link">
      ${SVG.send} ${d.payment.confirmBtn}
    </a>
  `;
}

function bindEvents(): void {
  const d = I18N[state.lang];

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

  // Engine Explorer Tabs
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

  // Audit Lab controls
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

  // Export verified audit JSON
  document.getElementById('btn-export-audit')?.addEventListener('click', (e) => {
    const btn = e.currentTarget as HTMLButtonElement;
    const payload = {
      suite: 'Etherea Quant Suite',
      commissionModel: '$7.00/lot ($0.07 per 0.01 lot Exness Raw Spread)',
      liveVpsTelemetry: LIVE_VPS_TELEMETRY,
      engines: ENGINES,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'etherea-quant-verified-audit.json';
    a.click();
    URL.revokeObjectURL(url);
    btn.textContent = d.audit.exportDone;
    window.setTimeout(() => {
      btn.textContent = d.audit.exportBtn;
    }, 2000);
  });

  // Pricing selection → auto-sync calculator & checkout command
  document.querySelectorAll<HTMLButtonElement>('.js-select-tier').forEach((btn) => {
    btn.addEventListener('click', () => {
      const tid = btn.dataset.tierId;
      if (!tid) return;
      const tier = LICENSE_TIERS.find((t) => t.id === tid);
      if (!tier) return;
      state.selectedTierId = tier.id;
      state.fx.idrAmount = tier.priceIdr;
      renderApp();
      document.getElementById('kalkulator')?.scrollIntoView({ behavior: 'smooth' });
    });
  });

  // Calculator live inputs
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

  // Payment method tabs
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
      syncCheckoutCommand();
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
    btn.textContent = d.payment.usdtCopied;
    void copyText(SITE_CONFIG.usdtBep20Address);
    window.setTimeout(() => {
      btn.textContent = d.payment.usdtCopy;
    }, 2000);
  });

  // Sync MT5 account input & copy confirmation command
  document.querySelectorAll<HTMLInputElement>('.js-mt5-input').forEach((inp) => {
    inp.addEventListener('input', () => {
      state.mt5AccountId = inp.value.replace(/[^0-9A-Za-z_-]/g, '');
      document.querySelectorAll<HTMLInputElement>('.js-mt5-input').forEach((other) => {
        if (other !== inp) other.value = state.mt5AccountId;
      });
      syncCheckoutCommand();
    });
  });

  document.querySelectorAll<HTMLButtonElement>('.js-copy-cmd').forEach((btn) => {
    btn.addEventListener('click', () => {
      btn.textContent = d.payment.copiedCmd;
      void copyText(buildConfirmationCommand());
      window.setTimeout(() => {
        btn.textContent = d.payment.copyCmd;
      }, 2000);
    });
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

  // Legal & Risk Modal buttons
  document.getElementById('open-risk-modal')?.addEventListener('click', openLegalDialog);
  document.getElementById('open-privacy-modal')?.addEventListener('click', openLegalDialog);

  // Fallback click-outside dismiss for browsers lacking native dialog[closedby="any"]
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

async function bootstrap(): Promise<void> {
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
