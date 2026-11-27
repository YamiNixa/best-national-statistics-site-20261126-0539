// NusaStat views: one render function per page. Every page is reachable by
// a hash link from the navigation, and every figure shown carries its year
// and source. Views are pure functions of the data in data.js.

import { COUNTRY, HEADLINE, SERIES, SECTORS, PROVINCES, AGE_STRUCTURE, DEMOGRAPHY, HEALTH, HEALTH_SERIES, EDUCATION, TRADE, SOURCES } from './data.js';
import { lineChart, barChart, donutChart, sparkline } from './charts.js';

function statCard(item) {
  return `<article class="card">
    <h3>${item.label}</h3>
    <p class="big">${item.value}</p>
    <p class="meta">${item.year} · ${item.source}</p>
    ${item.change ? `<p class="change">${item.change}</p>` : ''}
    ${item.note ? `<p class="note">${item.note}</p>` : ''}
  </article>`;
}

function sourceLine(source) {
  return `<p class="sourceline">Source: ${source}. Figures are the latest published values available at the time of writing.</p>`;
}

function pageHead(title, intro) {
  return `<header class="pagehead"><h1>${title}</h1><p class="lede">${intro}</p></header>`;
}

export function renderOverview() {
  const cards = HEADLINE.map(statCard).join('');
  return `${pageHead('Indonesia at a glance', 'The headline numbers for the world’s fourth most populous country — 17,000 islands, the largest economy in Southeast Asia, and a population of 281.6 million people.')}
  <section aria-label="Headline indicators"><div class="cards">${cards}</div></section>
  <section class="split">
    <div class="panel">
      <h2>GDP growth, 2019–2024</h2>
      <p class="panel-sub">Growth rebounded after the 2020 pandemic contraction and has held above 5% since 2022.</p>
      ${lineChart({ years: SERIES.years, values: SERIES.gdpGrowth.values, label: SERIES.gdpGrowth.label, unit: '%' })}
      ${sourceLine(SERIES.gdpGrowth.source)}
      <p><a class="btn" href="#/economy">Explore the economy →</a></p>
    </div>
    <div class="panel">
      <h2>Where the economy comes from</h2>
      <p class="panel-sub">Share of GDP by sector, 2024. Manufacturing is the largest single sector.</p>
      ${donutChart({ items: SECTORS })}
      ${sourceLine('BPS')}
    </div>
  </section>
  <section class="split">
    <div class="panel">
      <h2>Population, 2019–2024</h2>
      ${lineChart({ years: SERIES.years, values: SERIES.population.values, label: SERIES.population.label, unit: 'm', color: '#c96a2e' })}
      ${sourceLine(SERIES.population.source)}
      <p><a class="btn" href="#/demography">Explore demography →</a></p>
    </div>
    <div class="panel">
      <h2>Trade in 2024</h2>
      <div class="trade-figures">
        <p><strong>Exports</strong><br><span class="big-inline">${TRADE.exportsTotal.value}</span></p>
        <p><strong>Imports</strong><br><span class="big-inline">${TRADE.importsTotal.value}</span></p>
        <p><strong>Balance</strong><br><span class="big-inline">${TRADE.balance.value}</span></p>
      </div>
      <p><a class="btn" href="#/trade">Explore trade →</a></p>
      ${sourceLine('BPS')}
    </div>
  </section>
  <section class="panel">
    <h2>Find a province</h2>
    <p class="panel-sub">Java is home to more than half of all Indonesians. Search the 18 largest provinces below, or open the full list.</p>
    <label class="search-label">Search provinces <input id="home-search" type="search" placeholder="Type a province name…" autocomplete="off"></label>
    <ul id="home-results" class="prov-list"></ul>
    <p><a class="btn" href="#/demography">See all provinces →</a></p>
  </section>`;
}

export function renderEconomy(metric) {
  const key = SERIES[metric] ? metric : 'gdpGrowth';
  const s = SERIES[key];
  const options = Object.entries(SERIES)
    .filter(([k]) => ['gdpGrowth', 'inflation', 'unemployment', 'poverty', 'gdpPerCapita'].includes(k))
    .map(([k, v]) => `<option value="${k}" ${k === key ? 'selected' : ''}>${v.label}</option>`).join('');
  return `${pageHead('Economy', 'Growth, prices, jobs and incomes. Indonesia’s economy grew 5.03% in 2024 — the third straight year above 5% — while inflation fell to 1.57% and unemployment to 4.91%.')}
  <section class="panel">
    <h2>Pick an indicator</h2>
    <label class="field">Indicator
      <select id="metric-select">${options}</select>
    </label>
    <div id="metric-chart">${lineChart({ years: SERIES.years, values: s.values, label: s.label, unit: s.unit })}</div>
    ${sourceLine(s.source)}
  </section>
  <section class="split">
    <div class="panel">
      <h2>GDP by sector, 2024</h2>
      ${donutChart({ items: SECTORS })}
      ${sourceLine('BPS')}
    </div>
    <div class="panel">
      <h2>Key figures</h2>
      <div class="cards narrow">
        ${statCard({ label: 'GDP', value: 'Rp 22,139 trillion', year: '2024', source: 'BPS', change: 'US$1.40 trillion' })}
        ${statCard({ label: 'GDP per capita', value: 'US$4,960', year: '2024', source: 'BPS', change: 'Rp 78.6 million' })}
        ${statCard({ label: 'Inflation', value: '1.57%', year: 'Dec 2024, y/y', source: 'BPS', change: '2.61% in Dec 2023' })}
        ${statCard({ label: 'Unemployment', value: '4.91%', year: 'Aug 2024', source: 'BPS', change: '5.45% in Aug 2023' })}
        ${statCard({ label: 'Poverty rate', value: '8.57%', year: 'Sep 2024', source: 'BPS', change: '9.36% in Sep 2023' })}
        ${statCard({ label: 'Gini ratio', value: '0.379', year: 'Mar 2024', source: 'BPS', change: '0.379 in Mar 2023' })}
      </div>
    </div>
  </section>
  <section class="panel">
    <h2>What to watch</h2>
    <ul class="bullets">
      <li><strong>Household consumption</strong> drives more than half of GDP; it grew 4.9% in 2024.</li>
      <li><strong>Investment</strong> (gross fixed capital formation) grew 4.6% in 2024, led by buildings and machinery.</li>
      <li><strong>Government spending</strong> rose ahead of the 2024 elections and then normalised.</li>
      <li><strong>Downstreaming:</strong> nickel and other mineral processing is the fastest-growing part of manufacturing.</li>
    </ul>
    ${sourceLine('BPS')}
  </section>`;
}

export function renderDemography(sortKey) {
  const key = ['pop', 'name', 'island'].includes(sortKey) ? sortKey : 'pop';
  const rows = [...PROVINCES].sort((a, b) => key === 'name' ? a.name.localeCompare(b.name) : key === 'island' ? a.island.localeCompare(b.island) || b.pop - a.pop : b.pop - a.pop);
  const total = PROVINCES.reduce((s, p) => s + p.pop, 0);
  return `${pageHead('Demography', '281.6 million people (2024), spread across 38 provinces and more than 17,000 islands. Java alone holds about 55% of the population.')}
  <section class="panel">
    <h2>Key figures</h2>
    <div class="cards">${DEMOGRAPHY.map(statCard).join('')}</div>
  </section>
  <section class="split">
    <div class="panel">
      <h2>Age structure, 2024</h2>
      <p class="panel-sub">Indonesia is young: about two in five people are under 25.</p>
      ${barChart({ items: AGE_STRUCTURE.map((a) => ({ name: a.group, value: a.share })), unit: '%' })}
      ${sourceLine('BPS / UN World Population Prospects')}
    </div>
    <div class="panel">
      <h2>Population, 2019–2024</h2>
      ${lineChart({ years: SERIES.years, values: SERIES.population.values, label: SERIES.population.label, unit: 'm', color: '#c96a2e' })}
      ${sourceLine(SERIES.population.source)}
    </div>
  </section>
  <section class="panel">
    <h2>Largest provinces</h2>
    <p class="panel-sub">The 18 largest provinces hold ${total.toFixed(1)} million people — about 94% of the country. Click a column heading to sort.</p>
    <label class="search-label">Search provinces <input id="prov-search" type="search" placeholder="Type a province name…" autocomplete="off"></label>
    <div class="table-wrap"><table id="prov-table">
      <thead><tr>
        <th><button class="sort" data-sort="name">Province ${key === 'name' ? '▲' : ''}</button></th>
        <th><button class="sort" data-sort="pop">Population (million, 2024) ${key === 'pop' ? '▲' : ''}</button></th>
        <th><button class="sort" data-sort="island">Island ${key === 'island' ? '▲' : ''}</button></th>
        <th>Capital</th>
      </tr></thead>
      <tbody>${rows.map((p) => `<tr><td>${p.name}</td><td>${p.pop.toFixed(1)}</td><td>${p.island}</td><td>${p.capital}</td></tr>`).join('')}</tbody>
    </table></div>
    ${sourceLine('BPS, 2024')}
  </section>`;
}

export function renderHealth() {
  return `${pageHead('Health', 'People in Indonesia live longer than ever — 74.1 years at birth in 2024 — but stunting and smoking remain the big public-health challenges.')}
  <section class="panel">
    <h2>Key figures</h2>
    <div class="cards">${HEALTH.map(statCard).join('')}</div>
  </section>
  <section class="split">
    <div class="panel">
      <h2>Life expectancy, 2019–2024</h2>
      ${lineChart({ years: HEALTH_SERIES.years, values: HEALTH_SERIES.lifeExpectancy.values, label: HEALTH_SERIES.lifeExpectancy.label, unit: 'years' })}
      ${sourceLine(HEALTH_SERIES.lifeExpectancy.source)}
    </div>
    <div class="panel">
      <h2>Stunting in children under 5, 2019–2024</h2>
      <p class="panel-sub">Stunting has fallen from 27.7% to 19.8% in five years; the national target is 14% by 2029.</p>
      ${lineChart({ years: HEALTH_SERIES.years, values: HEALTH_SERIES.stunting.values, label: HEALTH_SERIES.stunting.label, unit: '%', color: '#c96a2e' })}
      ${sourceLine(HEALTH_SERIES.stunting.source)}
    </div>
  </section>
  <section class="panel">
    <h2>What the numbers mean</h2>
    <ul class="bullets">
      <li><strong>Life expectancy</strong> rose 2.8 years between 2019 and 2024, the fastest gain in a decade.</li>
      <li><strong>Infant mortality</strong> fell to 16.9 per 1,000 live births in 2023, from 22.9 in 2015.</li>
      <li><strong>Stunting</strong> affects about one child in five under five — down from more than one in four in 2019.</li>
      <li><strong>Smoking</strong> remains common: a third of adults smoke, one of the highest rates in Asia.</li>
      <li><strong>BPJS Kesehatan</strong>, the national health insurance scheme, covers more than 270 million people — about 96% of the population.</li>
    </ul>
    ${sourceLine('BPS, WHO, Riskesdas, BPJS Kesehatan')}
  </section>`;
}

export function renderEducation() {
  return `${pageHead('Education', 'Nearly every Indonesian child is in primary school, literacy is 96.4%, and a third of young people now reach tertiary education — but average schooling is still 9.0 years.')}
  <section class="panel">
    <h2>Key figures</h2>
    <div class="cards">${EDUCATION.map(statCard).join('')}</div>
  </section>
  <section class="panel">
    <h2>Schooling at a glance</h2>
    <ul class="bullets">
      <li><strong>Primary enrolment</strong> is near-universal at 97.9% net (2023); the gap opens in secondary school, where net enrolment is 82.5%.</li>
      <li><strong>Mean years of schooling</strong> for adults is 9.0 years (2024) — up from 8.5 in 2019 — while children entering school today can expect 13.2 years.</li>
      <li><strong>Tertiary enrolment</strong> reached 36.6% gross in 2023, roughly double its level a decade earlier.</li>
      <li><strong>Reading:</strong> Indonesia scored 359 in PISA 2022 reading, below the OECD average of 476 — the gap the national curriculum reform is aimed at.</li>
      <li><strong>Teachers:</strong> about 3.3 million teachers work in schools across the country, the largest teaching workforce in Southeast Asia.</li>
    </ul>
    ${sourceLine('BPS, World Bank, OECD PISA 2022')}
  </section>
  <section class="panel">
    <h2>Where students go</h2>
    <p class="panel-sub">Gross enrolment by level, 2023. Primary is universal; tertiary is where the country is still catching up.</p>
    ${barChart({ items: [
      { name: 'Primary', value: 103.8 },
      { name: 'Lower secondary', value: 95.4 },
      { name: 'Upper secondary', value: 87.6 },
      { name: 'Tertiary', value: 36.6 },
    ], unit: '%' })}
    ${sourceLine('BPS / World Bank, 2023')}
  </section>`;
}

export function renderTrade() {
  return `${pageHead('Trade', 'Indonesia ran a US$31.0 billion trade surplus in 2024, exporting US$264.7 billion — coal, palm oil and steel lead — and importing US$233.7 billion.')}
  <section class="panel">
    <h2>Key figures</h2>
    <div class="cards">
      ${statCard({ label: 'Exports', value: TRADE.exportsTotal.value, year: TRADE.exportsTotal.year, source: TRADE.exportsTotal.source })}
      ${statCard({ label: 'Imports', value: TRADE.importsTotal.value, year: TRADE.importsTotal.year, source: TRADE.importsTotal.source })}
      ${statCard({ label: 'Trade balance', value: TRADE.balance.value, year: TRADE.balance.year, source: TRADE.balance.source })}
      ${statCard({ label: 'Largest partner', value: 'China', year: '2024', source: 'BPS', change: 'US$61.7 bn of exports' })}
    </div>
  </section>
  <section class="split">
    <div class="panel">
      <h2>Exports, 2019–2024</h2>
      ${lineChart({ years: SERIES.years, values: SERIES.exports.values, label: SERIES.exports.label, unit: 'US$ bn', color: '#c96a2e' })}
      ${sourceLine(SERIES.exports.source)}
    </div>
    <div class="panel">
      <h2>Top export destinations, 2024</h2>
      ${barChart({ items: TRADE.destinations.map((d) => ({ name: d.country, value: d.value })), unit: 'US$ bn' })}
      ${sourceLine('BPS')}
    </div>
  </section>
  <section class="panel">
    <h2>What Indonesia sells</h2>
    <p class="panel-sub">Share of total exports by product group, 2024 (approximate shares from BPS trade data).</p>
    ${barChart({ items: TRADE.products.map((p) => ({ name: p.name, value: p.share })), unit: '%' })}
    ${sourceLine('BPS, 2024')}
  </section>`;
}

export function renderSources() {
  return `${pageHead('Sources & method', 'Every figure on NusaStat names its source and year. This page lists them all, and explains how the numbers were chosen.')}
  <section class="panel">
    <h2>Sources</h2>
    <ul class="bullets">${SOURCES.map((s) => `<li><strong>${s.short}</strong> — ${s.full}</li>`).join('')}</ul>
  </section>
  <section class="panel">
    <h2>Method</h2>
    <ul class="bullets">
      <li>Figures are the latest published values available in November 2026, taken from the statistical agency or international body that publishes them.</li>
      <li>Where a figure is an estimate (for example WHO maternal mortality), it is labelled as one.</li>
      <li>Growth rates are year-on-year in constant prices unless stated otherwise; trade values are in current US dollars.</li>
      <li>Provincial populations are BPS mid-year estimates for 2024; the 18 provinces listed hold about 94% of the national total.</li>
      <li>This site is an independent reference work. It is not affiliated with BPS or any government body.</li>
    </ul>
  </section>
  <section class="panel">
    <h2>About NusaStat</h2>
    <p>NusaStat is a small, fast, offline-first statistics site: one country, six sections, every number sourced. It loads no external resources — all pages, charts and data are files of this site — so it works on a phone with no connection at all.</p>
    <p><a class="btn" href="#/">Back to the overview →</a></p>
  </section>`;
}
