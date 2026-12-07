import { SITE_CONFIG } from '../data/pricing';

export type FxMode = 'loading' | 'live' | 'fallback' | 'manual';

export interface FxState {
  idrAmount: number;
  idrRate: number;
  myrRate: number;
  mode: FxMode;
}

export async function fetchLiveFxRates(): Promise<{ idr: number; myr: number; live: boolean }> {
  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(SITE_CONFIG.fxApiUrl, { signal: controller.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const json = (await res.json()) as { rates?: { IDR?: number; MYR?: number } };
    const idr = Number(json?.rates?.IDR);
    const myr = Number(json?.rates?.MYR);
    if (!Number.isFinite(idr) || idr <= 0 || !Number.isFinite(myr) || myr <= 0) {
      throw new Error('Invalid FX payload');
    }
    return { idr: Number(idr.toFixed(2)), myr: Number(myr.toFixed(4)), live: true };
  } catch {
    return {
      idr: SITE_CONFIG.fallbackIdrRate,
      myr: SITE_CONFIG.fallbackMyrRate,
      live: false,
    };
  } finally {
    window.clearTimeout(timer);
  }
}

export function sanitizePositiveNumber(raw: string, maxVal: number): number {
  const n = Number(raw);
  if (!Number.isFinite(n) || n < 0) return 0;
  return Math.min(n, maxVal);
}

export function formatIdrExact(amountIdr: number): string {
  return `Rp ${Math.round(amountIdr).toLocaleString('id-ID')}`;
}

export function idrToUsd(amountIdr: number, idrPerUsd: number): number {
  if (!Number.isFinite(idrPerUsd) || idrPerUsd <= 0) return 0;
  return amountIdr / idrPerUsd;
}

export function formatUsdt(amountIdr: number, idrPerUsd: number): string {
  const usd = idrToUsd(amountIdr, idrPerUsd);
  return `${usd.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} USDT`;
}

export function formatMyrFromIdr(amountIdr: number, idrPerUsd: number, myrPerUsd: number): string {
  const myr = idrToUsd(amountIdr, idrPerUsd) * myrPerUsd;
  return `RM ${myr.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}
