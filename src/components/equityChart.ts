import {
  ENGINES,
  MONTHS_BLIND_2YR,
  MONTHS_SUPER_2YR,
  type EngineId,
  type RegimeId,
} from '../data/eaData';
import type { Lang } from '../data/i18n';

export function formatSignedUsd(v: number): string {
  const sign = v >= 0 ? '+' : '-';
  return `${sign}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function renderEquityAndHeatmap(
  chartHost: HTMLElement,
  heatmapHost: HTMLElement,
  readoutEl: HTMLElement,
  engineId: EngineId,
  regime: RegimeId,
  depositUsd: number,
  lang: Lang
): void {
  const engine = ENGINES[engineId];
  const useBlind = regime === 'blind2yr' && Boolean(engine.blind2yr);
  const months = useBlind ? MONTHS_BLIND_2YR : MONTHS_SUPER_2YR;
  const monthly = useBlind && engine.blind2yr ? engine.blind2yr.monthlyUsd : engine.super2yr.monthlyUsd;

  // Compute cumulative equity points starting from selected deposit
  const equity: number[] = [depositUsd];
  for (const m of monthly) {
    equity.push(Number((equity[equity.length - 1] + m).toFixed(2)));
  }

  const minVal = Math.min(...equity, depositUsd * 0.9);
  const maxVal = Math.max(...equity, depositUsd * 1.1);
  const span = Math.max(maxVal - minVal, 50);

  const W = 720;
  const H = 250;
  const padL = 56;
  const padR = 34;
  const padT = 18;
  const padB = 34;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const xAt = (i: number) => padL + (i / Math.max(equity.length - 1, 1)) * plotW;
  const yAt = (v: number) => padT + ((maxVal - v) / span) * plotH;

  const pts = equity.map((v, i) => `${xAt(i).toFixed(1)},${yAt(v).toFixed(1)}`).join(' ');
  const areaPts = `${xAt(0).toFixed(1)},${(padT + plotH).toFixed(1)} ${pts} ${xAt(equity.length - 1).toFixed(1)},${(padT + plotH).toFixed(1)}`;
  const startY = yAt(depositUsd);

  const strokeColor =
    engine.accentRole === 'bullion'
      ? 'var(--color-bullion)'
      : engine.accentRole === 'info'
        ? 'var(--color-info)'
        : 'var(--color-accent)';

  const yTicks = [maxVal, minVal + span * 0.66, minVal + span * 0.33, minVal];
  const gridSvg = yTicks
    .map((val) => {
      const y = yAt(val).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--color-border)" stroke-dasharray="3 4" />
              <text x="${padL - 8}" y="${Number(y) + 4}" text-anchor="end" fill="var(--color-text-muted)" font-size="10.5" font-family="var(--font-mono)">$${Math.round(val)}</text>`;
    })
    .join('');

  const xLabelIdx = [0, Math.floor(months.length / 3), Math.floor((months.length * 2) / 3), months.length - 1];
  const xLabelsSvg = xLabelIdx
    .map((idx, pos) => {
      const label = months[idx] ?? '';
      const x = xAt(idx + 1).toFixed(1);
      const anchor = pos === xLabelIdx.length - 1 ? 'end' : pos === 0 ? 'start' : 'middle';
      return `<text x="${x}" y="${H - 10}" text-anchor="${anchor}" fill="var(--color-text-muted)" font-size="10.5" font-family="var(--font-mono)">${label}</text>`;
    })
    .join('');

  const endEq = equity[equity.length - 1];
  const endNet = endEq - depositUsd;

  chartHost.innerHTML = `
    <svg viewBox="0 0 ${W} ${H}" class="equity-svg" role="img" aria-label="${engine.code} ${lang === 'id' ? 'Kurva Ekuitas' : 'Equity Curve'}">
      <defs>
        <linearGradient id="eqGrad-${engineId}" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stop-color="${strokeColor}" stop-opacity="0.30"/>
          <stop offset="100%" stop-color="${strokeColor}" stop-opacity="0.01"/>
        </linearGradient>
      </defs>
      ${gridSvg}
      <line x1="${padL}" y1="${startY.toFixed(1)}" x2="${W - padR}" y2="${startY.toFixed(1)}" stroke="var(--color-border-input)" stroke-width="1" stroke-dasharray="5 4"/>
      <polygon points="${areaPts}" fill="url(#eqGrad-${engineId})"/>
      <polyline points="${pts}" fill="none" stroke="${strokeColor}" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round"/>
      <circle cx="${xAt(equity.length - 1).toFixed(1)}" cy="${yAt(endEq).toFixed(1)}" r="4.5" fill="${strokeColor}" stroke="var(--color-bg)" stroke-width="2"/>
      ${xLabelsSvg}
    </svg>
  `;

  // Render interactive monthly PnL bar strip
  const maxAbsMonth = Math.max(...monthly.map((m) => Math.abs(m)), 10);
  heatmapHost.innerHTML = '';

  const defaultSummary =
    lang === 'id'
      ? `${engine.code} (${useBlind ? 'Blind OOS 2022–2024' : 'Real Ticks 2024–2026'}) · Awal $${depositUsd} → Akhir $${endEq.toFixed(2)} (${formatSignedUsd(endNet)})`
      : `${engine.code} (${useBlind ? '2022–2024 Blind OOS' : '2024–2026 Real Ticks'}) · Start $${depositUsd} → End $${endEq.toFixed(2)} (${formatSignedUsd(endNet)})`;
  readoutEl.textContent = defaultSummary;

  monthly.forEach((val, idx) => {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = `month-bar ${val >= 0 ? 'pos' : 'neg'}`;
    const pct = Math.max(12, Math.round((Math.abs(val) / maxAbsMonth) * 100));
    btn.style.setProperty('--bar-h', `${pct}%`);
    const monthLabel = months[idx] ?? `M${idx + 1}`;
    const cumEq = equity[idx + 1];
    btn.setAttribute('aria-label', `${monthLabel}: ${formatSignedUsd(val)}, Equity $${cumEq.toFixed(2)}`);
    btn.innerHTML = `<span class="month-fill"></span><span class="month-tag">${monthLabel.slice(5)}</span>`;

    const showDetail = () => {
      readoutEl.textContent =
        lang === 'id'
          ? `Bulan ${monthLabel}: ${formatSignedUsd(val)} · Saldo Kumulatif: $${cumEq.toFixed(2)}`
          : `Month ${monthLabel}: ${formatSignedUsd(val)} · Cumulative Equity: $${cumEq.toFixed(2)}`;
    };
    btn.addEventListener('mouseenter', showDetail);
    btn.addEventListener('focus', showDetail);
    btn.addEventListener('click', showDetail);
    heatmapHost.appendChild(btn);
  });
}
