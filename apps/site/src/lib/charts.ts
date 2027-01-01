/**
 * Minimal, dependency-free theme-aware SVG chart renderer for browser calculators.
 * Uses CSS variables (--surface, --border, --ink, --muted, --accent, --amber) so charts
 * adapt seamlessly to both dark and light mode without re-rendering.
 */

export interface BarDatum {
  readonly label: string;
  readonly value: number;
  readonly cumulative?: number;
  readonly highlight?: boolean;
}

export interface DistributionChartOptions {
  readonly title: string;
  readonly xLabel: string;
  readonly yLabel: string;
  /** Optional x-value marker (e.g., user's current pull budget). */
  readonly markerValue?: number;
  readonly markerLabel?: string;
  readonly xMin?: number;
  readonly xMax?: number;
}

/**
 * Renders a smooth CDF curve (0..100%) with an optional vertical budget marker line.
 */
export function renderCdfSvg(
  points: ReadonlyArray<{ readonly x: number; readonly cdf: number }>,
  opts: DistributionChartOptions,
): string {
  const W = 720;
  const H = 250;
  const padL = 52;
  const padR = 20;
  const padT = 30;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const firstX = opts.xMin ?? (points[0]?.x ?? 0);
  const lastX = opts.xMax ?? (points[points.length - 1]?.x ?? 1);
  const spanX = Math.max(1, lastX - firstX);

  const sx = (x: number) => padL + ((x - firstX) / spanX) * plotW;
  const sy = (p: number) => padT + (1 - Math.min(1, Math.max(0, p))) * plotH;

  const pathCoords = points.map((pt) => `${sx(pt.x).toFixed(1)},${sy(pt.cdf).toFixed(1)}`);
  const linePath = pathCoords.length > 0 ? `M ${pathCoords.join(' L ')}` : '';
  const areaPath =
    points.length > 0
      ? `M ${sx(points[0]!.x).toFixed(1)},${sy(0).toFixed(1)} L ${pathCoords.join(' L ')} L ${sx(points[points.length - 1]!.x).toFixed(1)},${sy(0).toFixed(1)} Z`
      : '';

  const yTicks = [0, 0.25, 0.5, 0.75, 1];
  const yGrid = yTicks
    .map((t) => {
      const y = sy(t).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border-subtle)" stroke-dasharray="${t === 0 ? '' : '3 3'}" />
        <text x="${padL - 8}" y="${(Number(y) + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="11">${Math.round(t * 100)}%</text>`;
    })
    .join('');

  const xTickCount = 6;
  const xTicks: string[] = [];
  for (let i = 0; i <= xTickCount; i++) {
    const val = Math.round(firstX + (spanX * i) / xTickCount);
    const x = sx(val).toFixed(1);
    xTicks.push(
      `<line x1="${x}" y1="${padT + plotH}" x2="${x}" y2="${padT + plotH + 5}" stroke="var(--border)" />
       <text x="${x}" y="${H - 18}" text-anchor="middle" fill="var(--muted)" font-size="11">${val}</text>`,
    );
  }

  let markerSvg = '';
  if (opts.markerValue !== undefined && Number.isFinite(opts.markerValue)) {
    const clampedX = Math.min(lastX, Math.max(firstX, opts.markerValue));
    const mx = sx(clampedX);
    // Interpolate CDF at markerValue
    let markerCdf = opts.markerValue >= lastX ? 1 : 0;
    for (let i = 0; i < points.length; i++) {
      const pt = points[i]!;
      if (pt.x >= opts.markerValue) {
        markerCdf = pt.cdf;
        break;
      }
      markerCdf = pt.cdf;
    }
    const my = sy(markerCdf);
    const labelAnchor = mx > W - 150 ? 'end' : 'start';
    const labelDx = mx > W - 150 ? -8 : 8;
    const labelText = opts.markerLabel ?? `Budget ${opts.markerValue}: ${(markerCdf * 100).toFixed(1)}%`;
    markerSvg = `
      <line x1="${mx.toFixed(1)}" y1="${padT}" x2="${mx.toFixed(1)}" y2="${padT + plotH}" stroke="var(--amber)" stroke-width="2" stroke-dasharray="5 3" />
      <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.5" fill="var(--amber)" stroke="var(--bg)" stroke-width="1.5" />
      <text x="${(mx + labelDx).toFixed(1)}" y="${Math.max(padT + 14, Math.min(padT + plotH - 8, my - 8)).toFixed(1)}" text-anchor="${labelAnchor}" fill="var(--amber)" font-size="11.5" font-weight="600">${escapeXml(labelText)}</text>
    `;
  }

  return `<svg viewBox="0 0 ${W} ${H}" class="calc-svg" role="img" aria-label="${escapeXml(opts.title)}">
    <text x="${padL}" y="18" fill="var(--ink)" font-size="12.5" font-weight="600">${escapeXml(opts.title)}</text>
    ${yGrid}
    ${xTicks.join('')}
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--border)" />
    <path d="${areaPath}" fill="var(--accent)" opacity="0.14" />
    <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round" />
    ${markerSvg}
    <text x="${padL + plotW / 2}" y="${H - 3}" text-anchor="middle" fill="var(--muted)" font-size="11">${escapeXml(opts.xLabel)}</text>
  </svg>`;
}

/**
 * Renders a crisp bar chart (e.g., Weapon Issue 1..8 PMF/CDF).
 */
export function renderBarSvg(
  bars: readonly BarDatum[],
  title: string,
  xLabel: string,
): string {
  const W = 720;
  const H = 240;
  const padL = 52;
  const padR = 20;
  const padT = 30;
  const padB = 38;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const maxVal = Math.max(0.1, ...bars.map((b) => b.value));
  const yTop = Math.min(1, Math.ceil(maxVal * 10) / 10);
  const sy = (v: number) => padT + (1 - v / yTop) * plotH;

  const yTicks = [0, yTop * 0.5, yTop];
  const yGrid = yTicks
    .map((t) => {
      const y = sy(t).toFixed(1);
      return `<line x1="${padL}" y1="${y}" x2="${W - padR}" y2="${y}" stroke="var(--border-subtle)" stroke-dasharray="${t === 0 ? '' : '3 3'}" />
        <text x="${padL - 8}" y="${(Number(y) + 4).toFixed(1)}" text-anchor="end" fill="var(--muted)" font-size="11">${(t * 100).toFixed(0)}%</text>`;
    })
    .join('');

  const slotW = plotW / Math.max(1, bars.length);
  const barW = Math.min(48, slotW * 0.62);

  const rects = bars
    .map((b, idx) => {
      const cx = padL + slotW * (idx + 0.5);
      const x = cx - barW / 2;
      const y = sy(b.value);
      const h = Math.max(1, padT + plotH - y);
      const fill = b.highlight ? 'var(--amber)' : 'var(--accent)';
      return `
        <rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}" opacity="0.88" />
        <text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="600">${(b.value * 100).toFixed(1)}%</text>
        <text x="${cx.toFixed(1)}" y="${H - 18}" text-anchor="middle" fill="var(--muted)" font-size="11">${escapeXml(b.label)}</text>
      `;
    })
    .join('');

  return `<svg viewBox="0 0 ${W} ${H}" class="calc-svg" role="img" aria-label="${escapeXml(title)}">
    <text x="${padL}" y="18" fill="var(--ink)" font-size="12.5" font-weight="600">${escapeXml(title)}</text>
    ${yGrid}
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--border)" />
    ${rects}
    <text x="${padL + plotW / 2}" y="${H - 3}" text-anchor="middle" fill="var(--muted)" font-size="11">${escapeXml(xLabel)}</text>
  </svg>`;
}

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}
