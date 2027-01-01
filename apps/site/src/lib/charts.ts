/**
 * Dependency-free, theme-aware interactive SVG charts for Gacha Lens calculators.
 * Supports smooth mouseover / touch inspection of exact pull/Issue probabilities.
 */

export interface BarDatum {
  readonly label: string;
  readonly value: number;
  readonly cumulative?: number;
  readonly highlight?: boolean;
  readonly tooltipTitle?: string;
}

export interface CdfChartOptions {
  readonly title: string;
  readonly xLabel: string;
  readonly yLabel: string;
  /** Optional x-value marker (e.g., user's current pull budget). */
  readonly markerValue?: number;
  readonly markerLabel?: string;
  readonly xMin?: number;
  readonly xMax?: number;
  /** Step granularity when snapping hover X (e.g., 1 for integer pulls, 0.1 for weapon Issues). Default 1. */
  readonly hoverStep?: number;
  /** Exact CDF lookup for hovered X (falls back to linear interpolation on `points`). */
  readonly evalCdfAt?: (x: number) => number;
  /** Optional secondary reference curve (e.g., Operator-only CDF alongside joint Op+Sig CDF). */
  readonly secondaryPoints?: ReadonlyArray<{ readonly x: number; readonly cdf: number }>;
  readonly evalSecondaryAt?: (x: number) => number;
  readonly primaryLabel?: string;
  readonly secondaryLabel?: string;
  /** Custom tooltip text formatter for hovered point (x, cdf, secondaryCdf). */
  readonly formatHover?: (
    x: number,
    cdf: number,
    secondaryCdf?: number,
  ) => { readonly line1: string; readonly line2: string };
}

function escapeXml(str: string): string {
  return str
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;');
}

function interpolateCdf(
  points: ReadonlyArray<{ readonly x: number; readonly cdf: number }>,
  x: number,
): number {
  if (points.length === 0) return 0;
  if (x <= points[0]!.x) return points[0]!.cdf;
  const last = points[points.length - 1]!;
  if (x >= last.x) return last.cdf;
  for (let i = 1; i < points.length; i++) {
    const prev = points[i - 1]!;
    const cur = points[i]!;
    if (x <= cur.x) {
      const span = cur.x - prev.x;
      if (span <= 0) return cur.cdf;
      const t = (x - prev.x) / span;
      return prev.cdf + t * (cur.cdf - prev.cdf);
    }
  }
  return last.cdf;
}

/**
 * Mounts an interactive CDF SVG chart into `container` with smooth mouseover/touch crosshair
 * and exact probability readout at any hovered pull/Issue count.
 */
export function mountCdfChart(
  container: HTMLElement,
  points: ReadonlyArray<{ readonly x: number; readonly cdf: number }>,
  opts: CdfChartOptions,
): void {
  const W = 720;
  const H = 260;
  const padL = 52;
  const padR = 20;
  const padT = 32;
  const padB = 40;
  const plotW = W - padL - padR;
  const plotH = H - padT - padB;

  const firstX = opts.xMin ?? (points[0]?.x ?? 0);
  const lastX = opts.xMax ?? (points[points.length - 1]?.x ?? 1);
  const spanX = Math.max(1e-6, lastX - firstX);

  const sx = (x: number) => padL + ((x - firstX) / spanX) * plotW;
  const sy = (p: number) => padT + (1 - Math.min(1, Math.max(0, p))) * plotH;

  const pathCoords = points.map((pt) => `${sx(pt.x).toFixed(1)},${sy(pt.cdf).toFixed(1)}`);
  const linePath = pathCoords.length > 0 ? `M ${pathCoords.join(' L ')}` : '';
  const areaPath =
    points.length > 0
      ? `M ${sx(points[0]!.x).toFixed(1)},${sy(0).toFixed(1)} L ${pathCoords.join(' L ')} L ${sx(points[points.length - 1]!.x).toFixed(1)},${sy(0).toFixed(1)} Z`
      : '';

  const secPts = opts.secondaryPoints;
  const secPathCoords = secPts?.map((pt) => `${sx(pt.x).toFixed(1)},${sy(pt.cdf).toFixed(1)}`) ?? [];
  const secLinePath = secPathCoords.length > 0 ? `M ${secPathCoords.join(' L ')}` : '';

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
    const rawVal = firstX + (spanX * i) / xTickCount;
    const valStr = spanX <= 12 ? rawVal.toFixed(1).replace(/\.0$/, '') : String(Math.round(rawVal));
    const x = sx(rawVal).toFixed(1);
    xTicks.push(
      `<line x1="${x}" y1="${padT + plotH}" x2="${x}" y2="${padT + plotH + 5}" stroke="var(--border)" />
       <text x="${x}" y="${H - 18}" text-anchor="middle" fill="var(--muted)" font-size="11">${valStr}</text>`,
    );
  }

  let markerSvg = '';
  if (opts.markerValue !== undefined && Number.isFinite(opts.markerValue)) {
    const clampedX = Math.min(lastX, Math.max(firstX, opts.markerValue));
    const mx = sx(clampedX);
    const markerCdf = opts.evalCdfAt
      ? opts.evalCdfAt(opts.markerValue)
      : interpolateCdf(points, opts.markerValue);
    const my = sy(markerCdf);
    const labelAnchor = mx > W - 165 ? 'end' : 'start';
    const labelDx = mx > W - 165 ? -8 : 8;
    const labelText =
      opts.markerLabel ?? `Budget ${opts.markerValue}: ${(markerCdf * 100).toFixed(1)}%`;
    markerSvg = `
      <line x1="${mx.toFixed(1)}" y1="${padT}" x2="${mx.toFixed(1)}" y2="${padT + plotH}" stroke="var(--amber)" stroke-width="2" stroke-dasharray="5 3" />
      <circle cx="${mx.toFixed(1)}" cy="${my.toFixed(1)}" r="4.5" fill="var(--amber)" stroke="var(--bg)" stroke-width="1.5" />
      <text x="${(mx + labelDx).toFixed(1)}" y="${Math.max(padT + 14, Math.min(padT + plotH - 8, my - 8)).toFixed(1)}" text-anchor="${labelAnchor}" fill="var(--amber)" font-size="11.5" font-weight="600">${escapeXml(labelText)}</text>
    `;
  }

  const topRightSvg = secPts && opts.primaryLabel && opts.secondaryLabel
    ? `<g font-size="10.5" fill="var(--muted)">
        <line x1="${W - padR - 186}" y1="14" x2="${W - padR - 170}" y2="14" stroke="var(--accent)" stroke-width="2.4" />
        <text x="${W - padR - 166}" y="18">${escapeXml(opts.primaryLabel)}</text>
        <line x1="${W - padR - 74}" y1="14" x2="${W - padR - 58}" y2="14" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="4 3" />
        <text x="${W - padR - 54}" y="18">${escapeXml(opts.secondaryLabel)}</text>
      </g>`
    : `<text x="${W - padR}" y="18" text-anchor="end" fill="var(--muted)" font-size="10.5">Hover curve to inspect</text>`;

  container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="calc-svg" role="img" aria-label="${escapeXml(opts.title)}">
    <text x="${padL}" y="18" fill="var(--ink)" font-size="12.5" font-weight="600">${escapeXml(opts.title)}</text>
    ${topRightSvg}
    ${yGrid}
    ${xTicks.join('')}
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--border)" />
    ${secLinePath ? `<path d="${secLinePath}" fill="none" stroke="var(--muted)" stroke-width="1.8" stroke-dasharray="5 4" stroke-linejoin="round" opacity="0.85" />` : ''}
    <path d="${areaPath}" fill="var(--accent)" opacity="0.14" />
    <path d="${linePath}" fill="none" stroke="var(--accent)" stroke-width="2.4" stroke-linejoin="round" />
    ${markerSvg}
    <g data-hover-group style="display:none;pointer-events:none;">
      <line data-hover-line x1="0" y1="${padT}" x2="0" y2="${padT + plotH}" stroke="var(--ink)" stroke-width="1.2" stroke-dasharray="3 3" opacity="0.7" />
      ${secPts ? `<circle data-hover-dot-sec cx="0" cy="0" r="4" fill="var(--muted)" stroke="var(--bg)" stroke-width="1.5" />` : ''}
      <circle data-hover-dot cx="0" cy="0" r="5" fill="var(--accent)" stroke="var(--bg)" stroke-width="2" />
      <g data-hover-tip>
        <rect data-tip-bg x="0" y="0" width="160" height="42" rx="6" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1" />
        <text data-tip-l1 x="10" y="17" fill="var(--ink)" font-size="11.5" font-weight="700"></text>
        <text data-tip-l2 x="10" y="33" fill="var(--accent)" font-size="11" font-weight="600"></text>
      </g>
    </g>
    <rect data-hit-area x="${padL}" y="${padT}" width="${plotW}" height="${plotH}" fill="transparent" style="cursor:crosshair;" />
    <text x="${padL + plotW / 2}" y="${H - 3}" text-anchor="middle" fill="var(--muted)" font-size="11">${escapeXml(opts.xLabel)}</text>
  </svg>`;

  const svg = container.querySelector('svg');
  const hitArea = svg?.querySelector<SVGRectElement>('[data-hit-area]');
  const hoverGroup = svg?.querySelector<SVGGElement>('[data-hover-group]');
  const hoverLine = svg?.querySelector<SVGLineElement>('[data-hover-line]');
  const hoverDot = svg?.querySelector<SVGCircleElement>('[data-hover-dot]');
  const hoverDotSec = svg?.querySelector<SVGCircleElement>('[data-hover-dot-sec]');
  const hoverTip = svg?.querySelector<SVGGElement>('[data-hover-tip]');
  const tipBg = svg?.querySelector<SVGRectElement>('[data-tip-bg]');
  const tipL1 = svg?.querySelector<SVGTextElement>('[data-tip-l1]');
  const tipL2 = svg?.querySelector<SVGTextElement>('[data-tip-l2]');
  if (!svg || !hitArea || !hoverGroup || !hoverLine || !hoverDot || !hoverTip || !tipBg || !tipL1 || !tipL2) {
    return;
  }

  const hoverStep = opts.hoverStep ?? 1;

  const updateAtClientX = (clientX: number) => {
    const rect = svg.getBoundingClientRect();
    if (rect.width <= 0) return;
    const svgX = ((clientX - rect.left) / rect.width) * W;
    const clampedSvgX = Math.min(W - padR, Math.max(padL, svgX));
    const rawX = firstX + ((clampedSvgX - padL) / plotW) * spanX;
    const snappedX = Math.min(
      lastX,
      Math.max(firstX, Math.round(rawX / hoverStep) * hoverStep),
    );
    const cdf = opts.evalCdfAt ? opts.evalCdfAt(snappedX) : interpolateCdf(points, snappedX);
    const secCdf = secPts
      ? opts.evalSecondaryAt
        ? opts.evalSecondaryAt(snappedX)
        : interpolateCdf(secPts, snappedX)
      : undefined;

    const px = sx(snappedX);
    const py = sy(cdf);

    hoverGroup.style.display = '';
    hoverLine.setAttribute('x1', px.toFixed(1));
    hoverLine.setAttribute('x2', px.toFixed(1));
    hoverDot.setAttribute('cx', px.toFixed(1));
    hoverDot.setAttribute('cy', py.toFixed(1));
    if (hoverDotSec && secCdf !== undefined) {
      hoverDotSec.setAttribute('cx', px.toFixed(1));
      hoverDotSec.setAttribute('cy', sy(secCdf).toFixed(1));
    }

    const formatted = opts.formatHover
      ? opts.formatHover(snappedX, cdf, secCdf)
      : {
          line1: `${hoverStep < 1 ? snappedX.toFixed(1) : Math.round(snappedX)} pulls`,
          line2: `Chance: ${(cdf * 100).toFixed(1)}%`,
        };

    tipL1.textContent = formatted.line1;
    tipL2.textContent = formatted.line2;

    const estW = Math.max(
      128,
      Math.max(formatted.line1.length, formatted.line2.length) * 6.8 + 20,
    );
    tipBg.setAttribute('width', estW.toFixed(0));

    const tipX = px + 12 + estW > W - padR ? px - 12 - estW : px + 12;
    const tipY = Math.max(padT + 2, Math.min(padT + plotH - 44, py - 21));
    hoverTip.setAttribute('transform', `translate(${tipX.toFixed(1)}, ${tipY.toFixed(1)})`);
  };

  hitArea.addEventListener('mousemove', (e) => updateAtClientX(e.clientX));
  hitArea.addEventListener('touchstart', (e) => {
    const touch = e.touches[0];
    if (touch) updateAtClientX(touch.clientX);
  }, { passive: true });
  hitArea.addEventListener('touchmove', (e) => {
    const touch = e.touches[0];
    if (touch) updateAtClientX(touch.clientX);
  }, { passive: true });
  hitArea.addEventListener('mouseleave', () => {
    hoverGroup.style.display = 'none';
  });
}

/**
 * Mounts an interactive Bar SVG chart into `container` with mouseover tooltips showing
 * both per-bar exact probability and cumulative probability.
 */
export function mountBarChart(
  container: HTMLElement,
  bars: readonly BarDatum[],
  title: string,
  xLabel: string,
): void {
  const W = 720;
  const H = 250;
  const padL = 52;
  const padR = 20;
  const padT = 32;
  const padB = 40;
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
        <g data-bar-idx="${idx}" style="cursor:pointer;">
          <rect x="${(padL + slotW * idx).toFixed(1)}" y="${padT}" width="${slotW.toFixed(1)}" height="${plotH}" fill="transparent" />
          <rect data-bar-rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${barW.toFixed(1)}" height="${h.toFixed(1)}" rx="4" fill="${fill}" opacity="0.86" />
          <text x="${cx.toFixed(1)}" y="${(y - 5).toFixed(1)}" text-anchor="middle" fill="var(--ink)" font-size="10.5" font-weight="600">${(b.value * 100).toFixed(1)}%</text>
          <text x="${cx.toFixed(1)}" y="${H - 18}" text-anchor="middle" fill="var(--muted)" font-size="11">${escapeXml(b.label)}</text>
        </g>
      `;
    })
    .join('');

  container.innerHTML = `<svg viewBox="0 0 ${W} ${H}" class="calc-svg" role="img" aria-label="${escapeXml(title)}">
    <text x="${padL}" y="18" fill="var(--ink)" font-size="12.5" font-weight="600">${escapeXml(title)}</text>
    <text x="${W - padR}" y="18" text-anchor="end" fill="var(--muted)" font-size="10.5">Hover bars for cumulative %</text>
    ${yGrid}
    <line x1="${padL}" y1="${padT}" x2="${padL}" y2="${padT + plotH}" stroke="var(--border)" />
    ${rects}
    <g data-bar-tip style="display:none;pointer-events:none;">
      <rect data-tip-bg x="0" y="0" width="190" height="42" rx="6" fill="var(--surface-alt)" stroke="var(--border)" stroke-width="1" />
      <text data-tip-l1 x="10" y="17" fill="var(--ink)" font-size="11.5" font-weight="700"></text>
      <text data-tip-l2 x="10" y="33" fill="var(--accent)" font-size="11" font-weight="600"></text>
    </g>
    <text x="${padL + plotW / 2}" y="${H - 3}" text-anchor="middle" fill="var(--muted)" font-size="11">${escapeXml(xLabel)}</text>
  </svg>`;

  const svg = container.querySelector('svg');
  const tip = svg?.querySelector<SVGGElement>('[data-bar-tip]');
  const tipBg = svg?.querySelector<SVGRectElement>('[data-tip-bg]');
  const tipL1 = svg?.querySelector<SVGTextElement>('[data-tip-l1]');
  const tipL2 = svg?.querySelector<SVGTextElement>('[data-tip-l2]');
  if (!svg || !tip || !tipBg || !tipL1 || !tipL2) return;

  const groups = Array.from(svg.querySelectorAll<SVGGElement>('[data-bar-idx]'));
  groups.forEach((g) => {
    const idx = Number(g.dataset.barIdx);
    const bar = bars[idx];
    const barRect = g.querySelector<SVGRectElement>('[data-bar-rect]');
    if (!bar || !barRect) return;

    g.addEventListener('mouseenter', () => {
      barRect.setAttribute('opacity', '1');
      const cx = padL + slotW * (idx + 0.5);
      const line1 = bar.tooltipTitle ?? bar.label;
      const line2 =
        bar.cumulative !== undefined
          ? `Exact: ${(bar.value * 100).toFixed(1)}% · By here: ${(bar.cumulative * 100).toFixed(1)}%`
          : `Exact: ${(bar.value * 100).toFixed(1)}%`;
      tipL1.textContent = line1;
      tipL2.textContent = line2;
      const estW = Math.max(150, Math.max(line1.length, line2.length) * 6.5 + 20);
      tipBg.setAttribute('width', estW.toFixed(0));
      const tx = Math.min(W - padR - estW, Math.max(padL, cx - estW / 2));
      tip.setAttribute('transform', `translate(${tx.toFixed(1)}, ${padT + 4})`);
      tip.style.display = '';
    });
    g.addEventListener('mouseleave', () => {
      barRect.setAttribute('opacity', '0.86');
      tip.style.display = 'none';
    });
  });
}
