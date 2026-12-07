// Institutional minimalist candlestick & liquidity-wave backdrop
// Respects prefers-reduced-motion cleanly (draws crisp static frame if reduced motion enabled)

interface Candle {
  o: number;
  h: number;
  l: number;
  c: number;
}

export function initHeroCanvas(canvas: HTMLCanvasElement): () => void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return () => {};

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  let rafId = 0;
  let offset = 0;
  let width = 0;
  let height = 0;

  // Deterministic pseudo-random XAUUSD-style price path (no flicker on resize)
  const candles: Candle[] = [];
  let price = 2640;
  let seed = 4219;
  const rand = () => {
    seed = (seed * 1664525 + 1013904223) % 4294967296;
    return seed / 4294967296;
  };
  for (let i = 0; i < 120; i++) {
    const drift = (rand() - 0.485) * 18;
    const o = price;
    const c = o + drift;
    const h = Math.max(o, c) + rand() * 9;
    const l = Math.min(o, c) - rand() * 9;
    candles.push({ o, h, l, c });
    price = c;
  }

  const resize = () => {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const rect = canvas.getBoundingClientRect();
    width = Math.max(320, rect.width);
    height = Math.max(320, rect.height);
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    draw();
  };

  const draw = () => {
    ctx.clearRect(0, 0, width, height);
    const isDark = document.documentElement.dataset.theme === 'dark';

    // Theme-matched institutional gridlines
    ctx.strokeStyle = isDark ? 'rgba(38, 47, 61, 0.35)' : 'rgba(115, 101, 85, 0.14)';
    ctx.lineWidth = 1;
    const stepY = height / 6;
    for (let y = stepY; y < height; y += stepY) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(width, y);
      ctx.stroke();
    }

    const spacing = 18;
    const visible = Math.ceil(width / spacing) + 4;
    const startIdx = Math.floor(offset / spacing);
    const subX = offset % spacing;

    let minP = Infinity;
    let maxP = -Infinity;
    for (let i = 0; i < visible; i++) {
      const c = candles[(startIdx + i) % candles.length];
      if (c.l < minP) minP = c.l;
      if (c.h > maxP) maxP = c.h;
    }
    const pad = (maxP - minP) * 0.25 || 10;
    const range = maxP - minP + pad * 2;
    const toY = (p: number) => height - ((p - (minP - pad)) / range) * (height * 0.72) - height * 0.14;

    // Smooth EMA reference line (warm bronze-gold in light, luminous gold in dark)
    ctx.beginPath();
    ctx.strokeStyle = isDark ? 'rgba(224, 174, 73, 0.22)' : 'rgba(148, 93, 6, 0.24)';
    ctx.lineWidth = 1.6;
    for (let i = 0; i < visible; i++) {
      const c = candles[(startIdx + i) % candles.length];
      const x = i * spacing - subX + 5;
      const y = toY((c.o + c.c) / 2);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    // Theme-tuned candles (subtle, never clashing with foreground copy)
    for (let i = 0; i < visible; i++) {
      const c = candles[(startIdx + i) % candles.length];
      const x = i * spacing - subX;
      const up = c.c >= c.o;
      const fill = isDark
        ? up
          ? 'rgba(16, 185, 129, 0.28)'
          : 'rgba(248, 113, 113, 0.22)'
        : up
          ? 'rgba(4, 120, 87, 0.18)'
          : 'rgba(185, 28, 28, 0.14)';
      const wick = isDark
        ? up
          ? 'rgba(16, 185, 129, 0.42)'
          : 'rgba(248, 113, 113, 0.34)'
        : up
          ? 'rgba(4, 120, 87, 0.28)'
          : 'rgba(185, 28, 28, 0.22)';

      const yH = toY(c.h);
      const yL = toY(c.l);
      const yO = toY(c.o);
      const yC = toY(c.c);

      ctx.strokeStyle = wick;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(x + 5, yH);
      ctx.lineTo(x + 5, yL);
      ctx.stroke();

      ctx.fillStyle = fill;
      const bodyTop = Math.min(yO, yC);
      const bodyH = Math.max(2, Math.abs(yC - yO));
      ctx.fillRect(x + 1, bodyTop, 8, bodyH);
    }
  };

  const tick = () => {
    if (!reducedMotion.matches) {
      offset = (offset + 0.22) % (candles.length * 18);
      draw();
      rafId = window.requestAnimationFrame(tick);
    }
  };

  resize();
  const onMotionChange = () => {
    window.cancelAnimationFrame(rafId);
    if (!reducedMotion.matches) rafId = window.requestAnimationFrame(tick);
    else draw();
  };
  const onThemeChange = () => draw();
  reducedMotion.addEventListener('change', onMotionChange);
  window.addEventListener('resize', resize);
  window.addEventListener('eds-theme-change', onThemeChange);
  if (!reducedMotion.matches) rafId = window.requestAnimationFrame(tick);

  return () => {
    window.cancelAnimationFrame(rafId);
    window.removeEventListener('resize', resize);
    window.removeEventListener('eds-theme-change', onThemeChange);
    reducedMotion.removeEventListener('change', onMotionChange);
  };
}
