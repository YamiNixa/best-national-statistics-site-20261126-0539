// NusaStat charts: small hand-built SVG charts. No libraries, no network.
// Each function takes a series and returns an SVG string with labelled axes,
// so the chart is readable even without JavaScript hover behaviour.

const NS = 'http://www.w3.org/2000/svg';

function esc(text) {
  return String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

function niceTicks(min, max, count) {
  const span = max - min || 1;
  const step = span / count;
  const mag = 10 ** Math.floor(Math.log10(step));
  const norm = step / mag;
  const nice = norm < 1.5 ? 1 : norm < 3.5 ? 2 : norm < 7.5 ? 5 : 10;
  const s = nice * mag;
  const start = Math.floor(min / s) * s;
  const ticks = [];
  for (let v = start; v <= max + s * 0.5; v += s) ticks.push(Math.round(v * 100) / 100);
  return ticks;
}

// A line chart with points, value labels and a year axis.
export function lineChart({ years, values, label, unit, color = '#0e5a4e', height = 260 }) {
  const w = 640;
  const h = height;
  const padL = 56;
  const padR = 16;
  const padT = 28;
  const padB = 34;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const lo = Math.min(0, min - (max - min) * 0.15);
  const hi = max + (max - min) * 0.32;
  const x = (i) => padL + (i * (w - padL - padR)) / (values.length - 1);
  const y = (v) => padT + ((hi - v) * (h - padT - padB)) / (hi - lo);
  const ticks = niceTicks(lo, hi, 4);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  const area = `${padL},${y(lo)} ${points} ${x(values.length - 1).toFixed(1)},${y(lo)}`;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="${esc(label)} line chart" class="chart">
    <title>${esc(label)}</title>
    ${ticks.map((t) => `<line x1="${padL}" y1="${y(t)}" x2="${w - padR}" y2="${y(t)}" class="grid"/>
      <text x="${padL - 8}" y="${y(t) + 4}" class="tick" text-anchor="end">${t}</text>`).join('')}
    <polygon points="${area}" fill="${color}" fill-opacity="0.08"/>
    <polyline points="${points}" fill="none" stroke="${color}" stroke-width="2.5" stroke-linejoin="round" stroke-linecap="round"/>
    ${values.map((v, i) => {
      const anchor = i === 0 ? 'start' : i === values.length - 1 ? 'end' : 'middle';
      const lx = i === 0 ? x(i) + 8 : i === values.length - 1 ? x(i) - 8 : x(i);
      return `<circle cx="${x(i)}" cy="${y(v)}" r="4" fill="#fff" stroke="${color}" stroke-width="2.5"/>
      <text x="${lx}" y="${y(v) - 10}" class="vlabel" text-anchor="${anchor}">${v}</text>`;
    }).join('')}
    ${years.map((yr, i) => `<text x="${x(i)}" y="${h - 10}" class="tick" text-anchor="middle">${yr}</text>`).join('')}
    <text x="${padL}" y="${h - 10 + 0}" class="unit" text-anchor="start"></text>
  </svg>`;
}

// A horizontal bar chart with value labels.
export function barChart({ items, valueKey = 'value', labelKey = 'name', color = '#0e5a4e', unit = '', height = 280 }) {
  const w = 640;
  const rowH = 34;
  const h = Math.max(height, items.length * rowH + 46);
  const padL = 190;
  const padR = 110;
  const padT = 12;
  const max = Math.max(...items.map((d) => d[valueKey]));
  const barW = w - padL - padR;
  return `<svg viewBox="0 0 ${w} ${h}" role="img" aria-label="bar chart" class="chart">
    ${items.map((d, i) => {
      const y = padT + i * rowH;
      const bw = (d[valueKey] / max) * barW;
      return `<text x="${padL - 10}" y="${y + 15}" class="barlabel" text-anchor="end">${esc(d[labelKey])}</text>
        <rect x="${padL}" y="${y}" width="${Math.max(bw, 2).toFixed(1)}" height="20" rx="4" fill="${color}"/>
        <text x="${padL + bw + 8}" y="${y + 15}" class="vlabel">${d[valueKey]}${unit ? ' ' + esc(unit) : ''}</text>`;
    }).join('')}
  </svg>`;
}

// A donut chart with a legend. Shares must sum to about 100.
export function donutChart({ items, labelKey = 'name', valueKey = 'share', colors }) {
  const palette = colors || ['#0e5a4e', '#178a76', '#e8a33d', '#c96a2e', '#7fb3a8', '#4d7ea8', '#94a3b8', '#d9c8a9'];
  const size = 260;
  const c = size / 2;
  const r = 88;
  const circ = 2 * Math.PI * r;
  let offset = 0;
  const total = items.reduce((s, d) => s + d[valueKey], 0);
  const arcs = items.map((d, i) => {
    const frac = d[valueKey] / total;
    const dash = frac * circ;
    const seg = `<circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="${palette[i % palette.length]}" stroke-width="34"
      stroke-dasharray="${dash.toFixed(1)} ${(circ - dash).toFixed(1)}" stroke-dashoffset="${(-offset).toFixed(1)}"/>`;
    offset += dash;
    return seg;
  }).join('');
  return `<div class="donut-wrap">
    <svg viewBox="0 0 ${size} ${size}" role="img" aria-label="donut chart" class="donut">
      <circle cx="${c}" cy="${c}" r="${r}" fill="none" stroke="#eef0ea" stroke-width="34"/>
      ${arcs}
      <text x="${c}" y="${c - 4}" class="donut-centre" text-anchor="middle">100%</text>
      <text x="${c}" y="${c + 18}" class="donut-sub" text-anchor="middle">of GDP</text>
    </svg>
    <ul class="legend">${items.map((d, i) => `<li><span class="swatch" style="background:${palette[i % palette.length]}"></span>${esc(d[labelKey])} — <strong>${d[valueKey]}%</strong></li>`).join('')}</ul>
  </div>`;
}

// A compact sparkline used on the overview cards.
export function sparkline(values, color = '#0e5a4e') {
  const w = 120;
  const h = 36;
  const min = Math.min(...values);
  const max = Math.max(...values);
  const x = (i) => (i * w) / (values.length - 1);
  const y = (v) => 4 + ((max - v) * (h - 8)) / (max - min || 1);
  const points = values.map((v, i) => `${x(i).toFixed(1)},${y(v).toFixed(1)}`).join(' ');
  return `<svg viewBox="0 0 ${w} ${h}" class="spark" aria-hidden="true"><polyline points="${points}" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round"/></svg>`;
}
