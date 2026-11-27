// NusaStat router and interactions. Hash routes only, no network: every page
// is rendered from the data in data.js, and every control below is wired to
// do what it says.

import { renderOverview, renderEconomy, renderDemography, renderHealth, renderEducation, renderTrade, renderSources } from './views.js';
import { PROVINCES, SERIES } from './data.js';
import { lineChart } from './charts.js';

const view = document.getElementById('view');
const navLinks = [...document.querySelectorAll('.nav a')];

const ROUTES = {
  '': renderOverview,
  'economy': () => renderEconomy(currentMetric),
  'demography': () => renderDemography(currentSort),
  'health': renderHealth,
  'education': renderEducation,
  'trade': renderTrade,
  'sources': renderSources,
};

let currentMetric = 'gdpGrowth';
let currentSort = 'pop';

function route() {
  const hash = location.hash.replace(/^#\/?/, '');
  const key = ROUTES[hash] ? hash : '';
  view.innerHTML = ROUTES[key]();
  navLinks.forEach((a) => a.setAttribute('aria-current', a.dataset.route === key ? 'page' : 'false'));
  document.title = `NusaStat — ${key ? key[0].toUpperCase() + key.slice(1) : 'Indonesia at a glance'}`;
  window.scrollTo(0, 0);
  wirePage(key);
}

function wirePage(key) {
  // Overview: live province search.
  const homeSearch = document.getElementById('home-search');
  if (homeSearch) {
    const results = document.getElementById('home-results');
    const paint = () => {
      const q = homeSearch.value.trim().toLowerCase();
      const hits = q ? PROVINCES.filter((p) => p.name.toLowerCase().includes(q) || p.capital.toLowerCase().includes(q)) : [];
      results.innerHTML = q
        ? (hits.length ? hits.slice(0, 6).map((p) => `<li><strong>${p.name}</strong> — ${p.pop.toFixed(1)} million people · capital ${p.capital} · ${p.island}</li>`).join('') : '<li>No province matches that search.</li>')
        : '<li>Start typing to search the 18 largest provinces.</li>';
    };
    homeSearch.addEventListener('input', paint);
    paint();
  }

  // Economy: indicator switcher re-draws the chart.
  const metricSelect = document.getElementById('metric-select');
  if (metricSelect) {
    metricSelect.addEventListener('change', () => {
      currentMetric = metricSelect.value;
      const s = SERIES[currentMetric];
      const box = document.getElementById('metric-chart');
      if (box && s) box.innerHTML = lineChart({ years: SERIES.years, values: s.values, label: s.label, unit: s.unit });
    });
  }

  // Demography: live search filters the table rows; column buttons re-sort.
  const provSearch = document.getElementById('prov-search');
  if (provSearch) {
    const rows = [...document.querySelectorAll('#prov-table tbody tr')];
    provSearch.addEventListener('input', () => {
      const q = provSearch.value.trim().toLowerCase();
      rows.forEach((tr) => { tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none'; });
    });
  }
  document.querySelectorAll('#prov-table .sort').forEach((btn) => {
    btn.addEventListener('click', () => {
      currentSort = btn.dataset.sort;
      view.innerHTML = renderDemography(currentSort);
      wirePage('demography');
    });
  });
}

window.addEventListener('hashchange', route);
route();
