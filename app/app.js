// app.js — StatAtlas router and views. Hash routes, no framework.
// Routes: #/ overview · #/population · #/economy · #/education · #/health
//         #/environment · #/regions · #/sources
import {
  COUNTRY, YEARS, POPULATION, GDP_NOMINAL, GDP_GROWTH, CPI, UNEMPLOYMENT,
  FERTILITY, LIFE_EXPECTANCY, CO2, RENEWABLES, KPIS, AGE_STRUCTURE,
  PREFECTURES, EDUCATION, HEALTH, ECONOMY, ENVIRONMENT, SOURCES, METHODS,
} from './data.js';
import { lineChart, barChart, donutChart } from './charts.js';

const main = document.getElementById('view');
const searchInput = document.getElementById('site-search');
const searchResults = document.getElementById('search-results');

// ---- shared bits ---------------------------------------------------------

function kpiCards() {
  return `<section class="kpis" aria-label="Key figures">${KPIS.map((k) =>
    `<a class="kpi" href="${k.route}"><span class="kpi-label">${k.label}</span>` +
    `<span class="kpi-value">${k.value}</span><span class="kpi-detail">${k.detail}</span></a>`).join('')}</section>`;
}

function sectionHead(title, sub) {
  return `<header class="page-head"><h1>${title}</h1><p>${sub}</p></header>`;
}

function sourceNote(text) {
  return `<p class="source-note">Source: ${text}</p>`;
}

function indicatorTable(rows, id) {
  return `<table class="data-table" id="${id}"><thead><tr>
    <th><button class="sort-btn" data-table="${id}" data-col="0">Indicator ▲▼</button></th>
    <th><button class="sort-btn" data-table="${id}" data-col="1">Value ▲▼</button></th>
    <th><button class="sort-btn" data-table="${id}" data-col="2">Year ▲▼</button></th>
    <th><button class="sort-btn" data-table="${id}" data-col="3">Source ▲▼</button></th>
    </tr></thead><tbody>${rows.map((r) =>
      `<tr><td>${r.indicator}</td><td class="num">${r.value}</td><td class="num">${r.year}</td><td>${r.source}</td></tr>`).join('')}</tbody></table>`;
}

function seriesSlice(values, fromYear, toYear) {
  const i0 = YEARS.indexOf(fromYear);
  const i1 = YEARS.indexOf(toYear);
  return { labels: YEARS.slice(i0, i1 + 1), values: values.slice(i0, i1 + 1) };
}

function yearRangeControls(prefix, from, to) {
  const opts = (sel) => YEARS.map((y) => `<option value="${y}"${y === sel ? ' selected' : ''}>${y}</option>`).join('');
  return `<div class="controls"><label>From <select id="${prefix}-from" data-prefix="${prefix}">${opts(from)}</select></label>` +
    `<label>To <select id="${prefix}-to" data-prefix="${prefix}">${opts(to)}</select></label>` +
    `<span class="hint">Change the range — the chart and table update.</span></div>`;
}

// ---- views ---------------------------------------------------------------

function viewOverview() {
  return sectionHead('Japan in numbers',
    `${COUNTRY.nativeName} · Capital ${COUNTRY.capital} · Currency ${COUNTRY.currency} · Updated ${COUNTRY.updated}. ` +
    'The headline figures, then dive into population, economy, education, health and environment.') +
    kpiCards() +
    `<div class="grid-2">
      <section class="card"><h2>Population is shrinking</h2>
        ${lineChart({ labels: YEARS, values: POPULATION, unit: 'm', color: '#c0392b', floor: 115 })}
        ${sourceNote('Statistics Bureau of Japan, Population Estimates 2015–2024. Japan has lost about 3.2 million people since 2015.')}
        <p><a class="btn" href="#/population">Explore population →</a></p></section>
      <section class="card"><h2>Economy: big, slow-growing</h2>
        ${lineChart({ labels: YEARS, values: GDP_NOMINAL, unit: ' $tn', color: '#1d3a5f', decimals: 2, floor: 3.5 })}
        ${sourceNote('IMF World Economic Outlook, Oct 2025. The 2022–2024 fall in dollar terms is mostly yen weakness.')}
        <p><a class="btn" href="#/economy">Explore the economy →</a></p></section>
    </div>
    <section class="card"><h2>At a glance</h2>
      <ul class="facts">
        <li><strong>84.0 years</strong> — life expectancy at birth, 2023, among the highest in the world.</li>
        <li><strong>1.20</strong> — total fertility rate, 2023, far below the 2.1 replacement level.</li>
        <li><strong>29.1%</strong> of the population is aged 65 or older — the highest share of any large country.</li>
        <li><strong>536</strong> — Japan's PISA 2022 mathematics score, well above the OECD average of 472.</li>
        <li><strong>25.7%</strong> of electricity came from renewables in 2024, up from 15.5% in 2015.</li>
      </ul>
      <p>Every figure on this site names its source and year. <a href="#/sources">See sources &amp; methods →</a></p></section>`;
}

function viewPopulation() {
  return sectionHead('Population',
    '123.9 million people in 2024 — and falling by roughly 600,000 a year. Japan is the world’s oldest large society.') +
    kpiCards() +
    `<section class="card"><h2>Total population, 2015–2024</h2>
      ${yearRangeControls('pop', 2015, 2024)}
      <div id="pop-chart">${lineChart({ labels: YEARS, values: POPULATION, unit: 'm', floor: 115 })}</div>
      ${sourceNote('Statistics Bureau of Japan, Population Estimates.')}
      <div id="pop-table">${popTable(2015, 2024)}</div></section>
    <div class="grid-2">
      <section class="card"><h2>Age structure, 2024</h2>
        ${donutChart({ parts: [
          { label: '0–14 years', value: AGE_STRUCTURE[0].share, color: '#2e86ab' },
          { label: '15–64 years', value: AGE_STRUCTURE[1].share, color: '#1d3a5f' },
          { label: '65+ years', value: AGE_STRUCTURE[2].share, color: '#c0392b' },
        ] })}
        ${sourceNote('Statistics Bureau of Japan, 2024.')}
        <p>Nearly one person in three is over 65. The working-age share (15–64) has fallen from 68% in 1990 to 59.5% today.</p></section>
      <section class="card"><h2>Fertility: 1.20 births per woman</h2>
        ${lineChart({ labels: YEARS, values: FERTILITY, unit: '', color: '#2e86ab', decimals: 2 })}
        ${sourceNote('Ministry of Health, Labour and Welfare, Vital Statistics 2015–2023 (2024 held at 1.20).')}
        <p>Births fell below 720,000 in 2024, the lowest since records began in 1899. The government’s child-care subsidies have not yet reversed the trend.</p></section>
    </div>`;
}

function popTable(from, to) {
  const s = seriesSlice(POPULATION, from, to);
  const rows = s.labels.map((y, i) => {
    const chg = i === 0 ? '—' : `${(s.values[i] - s.values[i - 1]).toFixed(1)}m`;
    return `<tr><td class="num">${y}</td><td class="num">${s.values[i].toFixed(1)}m</td><td class="num">${chg}</td></tr>`;
  }).join('');
  return `<table class="data-table"><thead><tr><th>Year</th><th>Population</th><th>Change vs prior year</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function viewEconomy() {
  return sectionHead('Economy',
    'The world’s 4th-largest economy: $4.03 trillion in 2024, with unemployment at 2.5% and government debt at 236% of GDP.') +
    kpiCards() +
    `<section class="card"><h2>Nominal GDP, US$ trillion</h2>
      ${yearRangeControls('gdp', 2015, 2024)}
      <div id="gdp-chart">${lineChart({ labels: YEARS, values: GDP_NOMINAL, unit: ' $tn', color: '#1d3a5f', decimals: 2, floor: 3.5 })}</div>
      ${sourceNote('IMF World Economic Outlook, Oct 2025. Dollar GDP falls when the yen weakens; real growth is the better guide.')}
      <div id="gdp-table">${gdpTable(2015, 2024)}</div></section>
    <div class="grid-2">
      <section class="card"><h2>Real GDP growth, %</h2>
        ${barChart({ labels: YEARS.map(String), values: GDP_GROWTH, unit: '%', color: '#2e86ab' })}
        ${sourceNote('IMF WEO. The 2020 crash (−4.2%) was the pandemic; 2021–2023 was the rebound.')}</section>
      <section class="card"><h2>Inflation is back</h2>
        ${lineChart({ labels: YEARS, values: CPI, unit: '%', color: '#c0392b' })}
        ${sourceNote('Statistics Bureau, CPI. After decades near zero, inflation ran above 2% from 2022.')}
        <p>The Bank of Japan ended negative rates in March 2024 — its first rate rise in 17 years.</p></section>
    </div>
    <section class="card"><h2>Economy in detail</h2>${indicatorTable(ECONOMY, 'econ-table')}
      ${sourceNote('IMF WEO Oct 2025; JETRO trade statistics 2024; OECD labour data. Click any column header to sort.')}</section>`;
}

function gdpTable(from, to) {
  const g = seriesSlice(GDP_NOMINAL, from, to);
  const gr = seriesSlice(GDP_GROWTH, from, to);
  const rows = g.labels.map((y, i) => `<tr><td class="num">${y}</td><td class="num">$${g.values[i].toFixed(2)}tn</td><td class="num">${gr.values[i].toFixed(1)}%</td></tr>`).join('');
  return `<table class="data-table"><thead><tr><th>Year</th><th>Nominal GDP</th><th>Real growth</th></tr></thead><tbody>${rows}</tbody></table>`;
}

function viewEducation() {
  return sectionHead('Education',
    'Near-universal schooling, world-class test scores, and two in three young adults holding a degree.') +
    `<section class="card"><h2>PISA 2022 scores — Japan vs OECD average</h2>
      ${barChart({ labels: ['Maths — Japan', 'Maths — OECD avg', 'Reading — Japan', 'Reading — OECD avg', 'Science — Japan', 'Science — OECD avg'], values: [536, 472, 516, 476, 547, 485], unit: '', color: '#1d3a5f', decimals: 0 })}
      ${sourceNote('OECD PISA 2022. Japan ranked 5th of 81 systems in mathematics.')}
      <p>Japanese 15-year-olds score about 60 points above the OECD mean in maths — roughly two school years ahead.</p></section>
    <section class="card"><h2>Education in detail</h2>${indicatorTable(EDUCATION, 'edu-table')}
      ${sourceNote('OECD Education at a Glance 2024; OECD PISA 2022; UNESCO. Click any column header to sort.')}</section>
    <section class="card"><h2>How the system works</h2>
      <p>School is compulsory for nine years (ages 6–15) and free at public schools. Almost all pupils continue to upper secondary school (96% completion), and about 58% of school-leavers go on to university or junior college. The school year starts in April, and entrance exams in January–February decide university places — a high-stakes season known as <em>juken</em>.</p></section>`;
}

function viewHealth() {
  return sectionHead('Health',
    'Universal coverage since 1961, the world’s longest lives, and health spending of 11.0% of GDP.') +
    `<section class="card"><h2>Life expectancy at birth, years</h2>
      ${lineChart({ labels: YEARS, values: LIFE_EXPECTANCY, unit: ' yrs', color: '#2e86ab', decimals: 1, floor: 82 })}
      ${sourceNote('World Bank / MHLW life tables. Japan has led the world on life expectancy for decades.')}
      <p>Women live to 87.1 years on average, men to 81.1 — a 6-year gap, one of the widest in the OECD.</p></section>
    <section class="card"><h2>Health in detail</h2>${indicatorTable(HEALTH, 'health-table')}
      ${sourceNote('OECD Health Statistics 2024; World Bank; WHO. Click any column header to sort.')}</section>
    <section class="card"><h2>How the system works</h2>
      <p>Every resident must join public health insurance; patients pay 30% of costs at the point of care (less for children and older people) and monthly out-of-pocket costs are capped. Japan has more hospital beds per person than any other OECD country — 12.6 per 1,000 — and more CT and MRI scanners per head than anywhere else.</p></section>`;
}

function viewEnvironment() {
  return sectionHead('Environment',
    'Emissions are falling, renewables are rising, and 68.5% of the country is forest — but coal still generates about 30% of electricity.') +
    `<div class="grid-2">
      <section class="card"><h2>CO₂ emissions, billion tonnes</h2>
        ${lineChart({ labels: YEARS, values: CO2, unit: ' Gt', color: '#4a7c59', decimals: 2, floor: 0.8 })}
        ${sourceNote('IEA, CO₂ from fuel combustion. Down about 15% since 2015.')}</section>
      <section class="card"><h2>Renewables share of electricity, %</h2>
        ${lineChart({ labels: YEARS, values: RENEWABLES, unit: '%', color: '#2e86ab' })}
        ${sourceNote('Agency for Natural Resources and Energy. Solar alone passed 92 GW of capacity in 2024.')}</section>
    </div>
    <section class="card"><h2>Environment in detail</h2>${indicatorTable(ENVIRONMENT, 'env-table')}
      ${sourceNote('IEA; ANRE; IRENA; FAO; Ministry of the Environment; WHO. Click any column header to sort.')}</section>
    <section class="card"><h2>The 2050 net-zero pledge</h2>
      <p>Japan has committed to net-zero greenhouse-gas emissions by 2050 and a 46% cut from 2013 levels by 2030. The plan leans on restarting nuclear reactors, expanding offshore wind, and ammonia co-firing at coal plants — the last of these is contested by climate researchers, who note it keeps coal plants running.</p></section>`;
}

function viewRegions() {
  return sectionHead('Regions & prefectures',
    'Japan has 47 prefectures. The ten largest hold about 60% of the population; Tokyo alone holds 14.1 million.') +
    `<section class="card"><h2>Largest prefectures, 2024</h2>
      <div class="controls"><label>Highlight a prefecture
        <select id="pref-select">${PREFECTURES.map((p) => `<option value="${p.name}">${p.name}</option>`).join('')}</select></label>
        <span class="hint" id="pref-detail"></span></div>
      ${barChart({ labels: PREFECTURES.map((p) => p.name), values: PREFECTURES.map((p) => p.pop), unit: 'm', color: '#1d3a5f', height: 320 })}
      ${sourceNote('Statistics Bureau of Japan, Population Estimates 2024.')}
      <table class="data-table" id="pref-table"><thead><tr>
        <th><button class="sort-btn" data-table="pref-table" data-col="0">Prefecture ▲▼</button></th>
        <th><button class="sort-btn" data-table="pref-table" data-col="1">Population (m) ▲▼</button></th>
        <th><button class="sort-btn" data-table="pref-table" data-col="2">Area (km²) ▲▼</button></th>
        <th><button class="sort-btn" data-table="pref-table" data-col="3">Density (/km²) ▲▼</button></th>
        <th><button class="sort-btn" data-table="pref-table" data-col="4">Capital ▲▼</button></th>
        </tr></thead><tbody>${PREFECTURES.map((p) =>
          `<tr><td>${p.name}</td><td class="num">${p.pop.toFixed(2)}</td><td class="num">${p.area.toLocaleString('en-US')}</td><td class="num">${p.density.toLocaleString('en-US')}</td><td>${p.capital}</td></tr>`).join('')}</tbody></table></section>
    <section class="card"><h2>The other 37</h2>
      <p>Beyond the big ten, the picture splits: commuter prefectures around Tokyo and Osaka keep growing, while rural prefectures such as Akita (−1.4% in 2024) and Aomori shrink fastest. Hokkaido, the northern island, is larger than Ireland but holds just 5.1 million people — a density of 62 per km², against Tokyo’s 6,426.</p></section>`;
}

function viewSources() {
  return sectionHead('Sources & methods',
    'Where every number comes from, and how to read it. All figures were the latest published values available in November 2026.') +
    `<section class="card"><h2>Sources</h2>
      <table class="data-table"><thead><tr><th>Publisher</th><th>What we used</th><th>Site</th></tr></thead><tbody>
      ${SOURCES.map((s) => `<tr><td>${s.name}</td><td>${s.what}</td><td>${s.urlLabel}</td></tr>`).join('')}</tbody></table></section>
    <section class="card"><h2>Methods &amp; caveats</h2><ol class="methods">${METHODS.map((m) => `<li>${m}</li>`).join('')}</ol></section>
    <section class="card"><h2>About StatAtlas</h2>
      <p>StatAtlas is an independent, original reference site built for people who need a country’s numbers quickly — journalists, students, researchers and the merely curious. It is not affiliated with the Statistics Bureau of Japan, the IMF, the OECD or any government. Figures are reproduced as published; rounding may make totals differ by 0.1. If you spot an error, the source named beside each figure is the place to check first.</p></section>`;
}

// ---- search ---------------------------------------------------------------

const SEARCH_INDEX = [
  ...EDUCATION.map((r) => ({ text: r.indicator, route: '#/education', value: r.value })),
  ...HEALTH.map((r) => ({ text: r.indicator, route: '#/health', value: r.value })),
  ...ECONOMY.map((r) => ({ text: r.indicator, route: '#/economy', value: r.value })),
  ...ENVIRONMENT.map((r) => ({ text: r.indicator, route: '#/environment', value: r.value })),
  ...PREFECTURES.map((p) => ({ text: `${p.name} prefecture — population ${p.pop.toFixed(2)}m`, route: '#/regions', value: `${p.pop.toFixed(2)}m` })),
  { text: 'Population 123.9 million 2024', route: '#/population', value: '123.9m' },
  { text: 'GDP 4.03 trillion dollars 2024', route: '#/economy', value: '$4.03tn' },
  { text: 'Life expectancy 84.0 years', route: '#/health', value: '84.0 yrs' },
  { text: 'Fertility rate 1.20 births per woman', route: '#/population', value: '1.20' },
  { text: 'Unemployment 2.5 percent', route: '#/economy', value: '2.5%' },
];

function runSearch(q) {
  const query = q.trim().toLowerCase();
  if (query.length < 2) { searchResults.innerHTML = ''; searchResults.hidden = true; return; }
  const hits = SEARCH_INDEX.filter((h) => h.text.toLowerCase().includes(query)).slice(0, 8);
  if (!hits.length) {
    searchResults.innerHTML = '<div class="search-empty">No indicator matches — try “GDP”, “Tokyo” or “PISA”.</div>';
  } else {
    searchResults.innerHTML = hits.map((h) =>
      `<a class="search-hit" href="${h.route}"><span>${h.text}</span><strong>${h.value}</strong></a>`).join('');
  }
  searchResults.hidden = false;
}

// ---- sorting ---------------------------------------------------------------

function sortTable(table, col, numeric) {
  const tbody = table.querySelector('tbody');
  const rows = [...tbody.querySelectorAll('tr')];
  const dir = table.dataset.sortCol === String(col) && table.dataset.sortDir === 'asc' ? 'desc' : 'asc';
  rows.sort((a, b) => {
    const av = a.children[col].textContent.trim();
    const bv = b.children[col].textContent.trim();
    const an = parseFloat(av.replace(/[^0-9.\-]/g, ''));
    const bn = parseFloat(bv.replace(/[^0-9.\-]/g, ''));
    let cmp;
    if (!Number.isNaN(an) && !Number.isNaN(bn) && /\d/.test(av) && /\d/.test(bv)) cmp = an - bn;
    else cmp = av.localeCompare(bv);
    return dir === 'asc' ? cmp : -cmp;
  });
  rows.forEach((r) => tbody.appendChild(r));
  table.dataset.sortCol = String(col);
  table.dataset.sortDir = dir;
}

// ---- router ----------------------------------------------------------------

const ROUTES = {
  '': viewOverview,
  '/': viewOverview,
  '/population': viewPopulation,
  '/economy': viewEconomy,
  '/education': viewEducation,
  '/health': viewHealth,
  '/environment': viewEnvironment,
  '/regions': viewRegions,
  '/sources': viewSources,
};

function currentRoute() {
  const hash = window.location.hash || '#/';
  return hash.replace(/^#/, '') || '/';
}

function render() {
  const route = currentRoute();
  const view = ROUTES[route] || viewOverview;
  main.innerHTML = view();
  document.querySelectorAll('.nav-link').forEach((a) => {
    a.classList.toggle('active', a.getAttribute('href') === `#${route}`);
    a.removeAttribute('aria-current');
    if (a.getAttribute('href') === `#${route}`) a.setAttribute('aria-current', 'page');
  });
  window.scrollTo(0, 0);
  bindPage(route);
}

function bindPage(route) {
  main.querySelectorAll('.sort-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      const table = document.getElementById(btn.dataset.table);
      if (table) sortTable(table, Number(btn.dataset.col));
    });
  });
  // Year-range controls re-render the population / GDP chart + table.
  main.querySelectorAll('select[data-prefix]').forEach((sel) => {
    sel.addEventListener('change', () => {
      const prefix = sel.dataset.prefix;
      const from = Number(document.getElementById(`${prefix}-from`).value);
      const to = Number(document.getElementById(`${prefix}-to`).value);
      const lo = Math.min(from, to);
      const hi = Math.max(from, to);
      if (prefix === 'pop') {
        const s = seriesSlice(POPULATION, lo, hi);
        document.getElementById('pop-chart').innerHTML = lineChart({ labels: s.labels, values: s.values, unit: 'm', floor: 115 });
        document.getElementById('pop-table').innerHTML = popTable(lo, hi);
      } else if (prefix === 'gdp') {
        const s = seriesSlice(GDP_NOMINAL, lo, hi);
        document.getElementById('gdp-chart').innerHTML = lineChart({ labels: s.labels, values: s.values, unit: ' $tn', color: '#1d3a5f', decimals: 2, floor: 3.5 });
        document.getElementById('gdp-table').innerHTML = gdpTable(lo, hi);
      }
    });
  });
  // Prefecture selector shows the chosen prefecture's detail line.
  const prefSel = document.getElementById('pref-select');
  if (prefSel) {
    const showPref = () => {
      const p = PREFECTURES.find((x) => x.name === prefSel.value);
      const detail = document.getElementById('pref-detail');
      if (p && detail) detail.textContent = `${p.name}: ${p.pop.toFixed(2)}m people, ${p.area.toLocaleString('en-US')} km², ${p.density.toLocaleString('en-US')}/km², capital ${p.capital}.`;
    };
    prefSel.addEventListener('change', showPref);
    showPref();
  }
}

searchInput.addEventListener('input', () => runSearch(searchInput.value));
searchInput.addEventListener('keydown', (e) => { if (e.key === 'Escape') { searchResults.hidden = true; searchInput.value = ''; } });
document.addEventListener('click', (e) => {
  if (!e.target.closest('.search-box')) searchResults.hidden = true;
});
searchResults.addEventListener('click', () => { searchResults.hidden = true; searchInput.value = ''; });

window.addEventListener('hashchange', render);
render();
