// charts.js — hand-drawn SVG charts, no libraries, no network.
// Every chart is built as an inline SVG string from plain arrays.

function esc(value) {
  return String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

function niceMax(values) {
  // Round the axis top up to a tight "nice" step (1, 1.25, 1.5, 2, 2.5, 3, 4,
  // 5, 6, 8 or 10 times a power of ten), so a narrow data range still fills
  // the chart instead of sitting under a far-away ceiling.
  const max = Math.max(...values);
  const exp = Math.floor(Math.log10(max));
  const frac = max / 10 ** exp;
  const steps = [1, 1.25, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10];
  const step = steps.find((s) => frac <= s) ?? 10;
  return step * 10 ** exp;
}

function niceMin(values) {
  const min = Math.min(...values);
  if (min >= 0) return 0;
  const mag = 10 ** Math.floor(Math.log10(Math.abs(min)));
  return -Math.ceil(Math.abs(min) / mag) * mag;
}

// Line chart with labelled axes, gridlines and point values on hover (title).
// Pass `floor` to zoom the y-axis to a data range (e.g. population 115–130m),
// so a slow trend is visible instead of a flat line against zero.
export function lineChart({ labels, values, unit, color = '#c0392b', height = 260, decimals = 1, floor = null }) {
  const w = 640;
  const h = height;
  const padL = 56;
  const padR = 14;
  const padT = 16;
  const padB = 34;
  const max = niceMax(values);
  const min = floor !== null ? floor : niceMin(values);
  const span = max - min || 1;
  const x = (i) => padL + ((w - padL - padR) * i) / (labels.length - 1);
  const y = (v) => padT + ((h - padT - padB) * (max - v)) / span;
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const grid = [0, 0.25, 0.5, 0.75, 1].map((f) => {
    const val = min + span * f;
    const gy = y(val);
    return `<line x1="${padL}" y1="${gy}" x2="${w - padR}" y2="${gy}" stroke="#e3e6ea" stroke-width="1"/>` +
      `<text x="${padL - 8}" y="${gy + 4}" text-anchor="end" font-size="11" fill="#5a6470">${val.toFixed(decimals)}${unit}</text>`;
  }).join('');
  const xlabels = labels.map((lab, i) => (i % 2 === 0 || i === labels.length - 1)
    ? `<text x="${x(i)}" y="${h - 10}" text-anchor="middle" font-size="11" fill="#5a6470">${esc(lab)}</text>` : '').join('');
  const dots = values.map((v, i) =>
    `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="${color}"><title>${esc(labels[i])}: ${v.toFixed(decimals)}${unit}</title></circle>`).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Line chart" class="chart-svg">${grid}` +
    `<polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round"/>${dots}${xlabels}</svg>`;
}

// Horizontal bar chart with value labels at the end of each bar.
export function barChart({ labels, values, unit, color = '#1d3a5f', height = 260, decimals = 1 }) {
  const w = 640;
  const rowH = Math.max(28, Math.floor((height - 20) / labels.length));
  const h = rowH * labels.length + 20;
  const padL = 120;
  const padR = 70;
  const max = niceMax(values);
  const bars = values.map((v, i) => {
    const bw = ((w - padL - padR) * v) / max;
    const ypos = 10 + i * rowH;
    return `<text x="${padL - 8}" y="${ypos + rowH / 2 + 4}" text-anchor="end" font-size="12" fill="#222">${esc(labels[i])}</text>` +
      `<rect x="${padL}" y="${ypos + 4}" width="${Math.max(2, bw)}" height="${rowH - 10}" rx="3" fill="${color}"/>` +
      `<text x="${padL + Math.max(2, bw) + 6}" y="${ypos + rowH / 2 + 4}" font-size="12" fill="#222">${v.toFixed(decimals)}${unit}</text>`;
  }).join('');
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="Bar chart" class="chart-svg">${bars}</svg>`;
}

// Simple donut for a 2–3 part split, with a legend beside it.
export function donutChart({ parts, size = 200 }) {
  const cx = size / 2;
  const cy = size / 2;
  const r = size / 2 - 14;
  const total = parts.reduce((s, p) => s + p.value, 0);
  let offset = 25;
  const circles = parts.map((p) => {
    const frac = p.value / total;
    const dash = frac * 100;
    const el = `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="${p.color}" stroke-width="26" ` +
      `stroke-dasharray="${dash.toFixed(2)} ${100 - dash.toFixed(2)}" stroke-dashoffset="${offset.toFixed(2)}" />`;
    offset -= dash;
    return el;
  }).join('');
  const legend = parts.map((p) =>
    `<div class="legend-row"><span class="swatch" style="background:${p.color}"></span>${esc(p.label)} — <strong>${p.value}%</strong></div>`).join('');
  return `<div class="donut-wrap"><svg viewBox="0 0 ${size} ${size}" width="${size}" height="${size}" role="img" aria-label="Age structure donut" class="chart-svg">` +
    `<circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#eef1f4" stroke-width="26"/>${circles}` +
    `<text x="${cx}" y="${cy - 4}" text-anchor="middle" font-size="22" font-weight="700" fill="#1d3a5f">29.1%</text>` +
    `<text x="${cx}" y="${cy + 16}" text-anchor="middle" font-size="11" fill="#5a6470">aged 65+</text></svg>` +
    `<div class="legend">${legend}</div></div>`;
}
