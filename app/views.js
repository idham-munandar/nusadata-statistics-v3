// Page renderers for NusaStat v3: Overview, Economy, People, Provinces, Compare.
import { headlineIndicators, gdpGrowthSeries, censusSeries, inflationSeries, povertySeries, hdiSeries, gdpSectors, ageGroups, wellbeingFacts, tradeFacts } from './data/indicators.js';
import { gdpPerCapitaSeries, lifeExpectancySeries, internetSeries, schoolingSeries, tradeSeries, giniSeries } from './data/series.js';
import { provinces, provinceSourceNote, totalPop } from './data/provinces.js';
import { lineChart, barChart, donut, pyramid, groupedTrade, sparkline, card } from './charts.js';
import { tileMap } from './map.js';
const el = (h) => { const d = document.createElement('div'); d.innerHTML = h; return d.firstElementChild; };
const fmtPop = (k) => (k/1000).toFixed(2) + ' jt';
function animateCounters(root) { root.querySelectorAll('[data-count]').forEach(n => { const target = parseFloat(n.dataset.count), dec = n.dataset.dec||0, suf=n.dataset.suf||''; const t0 = performance.now(); const tick = (t) => { const p = Math.min(1,(t-t0)/900); n.textContent = (target*(0.2+0.8*p)).toFixed(dec) + suf; if (p<1) requestAnimationFrame(tick); }; requestAnimationFrame(tick); }); }
const sparkData = { population: censusSeries.points.map(p=>p.value), gdp: gdpGrowthSeries.points.map(p=>p.value), 'gdp-per-capita': gdpPerCapitaSeries.points.map(p=>p.value), inflation: inflationSeries.points.map(p=>p.value), poverty: povertySeries.points.map(p=>p.value), unemployment: [5.8,5.6,5.5,5.2,5.0,6.1,5.4,5.0,4.9,4.76], hdi: hdiSeries.points.map(p=>p.value), gini: giniSeries.points.map(p=>p.value) };
export function overview() {
  const root = el(`<div><section class="hero"><p class="kicker">NUSASTAT v3 · INDONESIA IN NUMBERS · BPS & WORLD BANK</p><h1>284 million people.<br>One archipelago, in data.</h1><p class="lede">A national statistics portal for Indonesia — economy, people and all 38 provinces, every figure sourced and dated.</p><div class="heroNums"><div><b data-count="284.4" data-dec="1">0</b><span>population (jt, 2025)</span></div><div><b data-count="1.40" data-dec="2" data-suf=" T">0</b><span>GDP (US$, 2024)</span></div><div><b data-count="5.03" data-dec="2" data-suf="%">0</b><span>growth 2024</span></div><div><b data-count="75.02" data-dec="2">0</b><span>HDI 2024</span></div></div></section></div>`);
  const grid = el(`<div class="kpis"></div>`);
  headlineIndicators.forEach(h => { const k = el(`<article class="kpi"><span>${h.label}</span><b>${h.value} <small>${h.unit}</small></b><i>${h.change}</i></article>`); k.append(sparkline(sparkData[h.id]||[1,2,3], h.direction==='down' ? '#147a6e' : '#b3202c')); k.title = h.source; grid.append(k); });
  root.append(grid);
  const mapCard = el(`<section class="card wide"><h3>38 provinces — tile map by HDI (click a tile)</h3><p class="note">One tile per province, placed roughly where it sits in the archipelago. Click any tile to open it in the explorer.</p></section>`);
  mapCard.append(tileMap(provinces, 'hdi', p => { sessionStorage.setItem('prov', p.name); location.hash = '#/provinces'; }));
  mapCard.append(el(`<p class="src">Source: ${provinceSourceNote}</p>`)); root.append(mapCard);
  const row = el(`<div class="grid2"></div>`); row.append(card(gdpGrowthSeries.title, lineChart(gdpGrowthSeries), gdpGrowthSeries.source, gdpGrowthSeries.note), card(povertySeries.title, lineChart(povertySeries, '#147a6e'), povertySeries.source, povertySeries.note)); root.append(row);
  const row2 = el(`<div class="grid2"></div>`); row2.append(card(gdpPerCapitaSeries.title, barChart(gdpPerCapitaSeries), gdpPerCapitaSeries.source, gdpPerCapitaSeries.note), card(internetSeries.title, lineChart(internetSeries, '#c99327'), internetSeries.source, internetSeries.note)); root.append(row2);
  animateCounters(root); return root;
}
export function economy() {
  const root = el(`<div><h2 class="pt">Economy</h2><p class="lede2">Growth, prices, trade and the structure of a US$1.40 trillion economy.</p></div>`);
  const r1 = el(`<div class="grid2"></div>`); r1.append(card(gdpGrowthSeries.title, lineChart(gdpGrowthSeries), gdpGrowthSeries.source, gdpGrowthSeries.note), card(inflationSeries.title, barChart(inflationSeries, '#b3202c'), inflationSeries.source, inflationSeries.note)); root.append(r1);
  const r2 = el(`<div class="grid2"></div>`); r2.append(card(gdpSectors.title, donut(gdpSectors), gdpSectors.source), card(tradeSeries.title, groupedTrade(tradeSeries), tradeSeries.source, tradeSeries.note)); root.append(r2);
  const r3 = el(`<div class="grid2"></div>`); r3.append(card(gdpPerCapitaSeries.title, lineChart(gdpPerCapitaSeries, '#147a6e'), gdpPerCapitaSeries.source, gdpPerCapitaSeries.note), card(giniSeries.title, lineChart(giniSeries, '#7a5ea8'), giniSeries.source, giniSeries.note)); root.append(r3);
  const facts = el(`<section class="card wide"><h3>Trade & labour facts</h3><div class="facts">${tradeFacts.map(f=>`<div><span>${f.label}</span><b>${f.value}</b><small>${f.source}</small></div>`).join('')}</div></section>`); root.append(facts); return root;
}
export function people() {
  const root = el(`<div><h2 class="pt">People</h2><p class="lede2">Censuses, the 2020 age pyramid, health, schooling and connectivity.</p></div>`);
  const r1 = el(`<div class="grid2"></div>`); r1.append(card(censusSeries.title, barChart(censusSeries), censusSeries.source, censusSeries.note), card(ageGroups.title, pyramid(ageGroups.rows), ageGroups.source, ageGroups.note)); root.append(r1);
  const r2 = el(`<div class="grid2"></div>`); r2.append(card(hdiSeries.title, lineChart(hdiSeries, '#147a6e'), hdiSeries.source, hdiSeries.note), card(lifeExpectancySeries.title, lineChart(lifeExpectancySeries, '#31597f'), lifeExpectancySeries.source, lifeExpectancySeries.note)); root.append(r2);
  const r3 = el(`<div class="grid2"></div>`); r3.append(card(schoolingSeries.title, barChart(schoolingSeries, '#c99327'), schoolingSeries.source, schoolingSeries.note), card(internetSeries.title, lineChart(internetSeries), internetSeries.source, internetSeries.note)); root.append(r3);
  const facts = el(`<section class="card wide"><h3>Wellbeing facts</h3><div class="facts">${wellbeingFacts.map(f=>`<div><span>${f.label}</span><b>${f.value}</b><small>${f.source}</small></div>`).join('')}</div></section>`); root.append(facts); return root;
}
export function provincesView() {
  const root = el(`<div><h2 class="pt">Provinces explorer</h2><p class="lede2">All 38 provinces — search, sort, switch the map metric, click a row or tile for detail. Total population in table: ${(totalPop()/1000).toFixed(1)} jt.</p></div>`);
  let metric = 'hdi', sortKey = 'pop', dir = -1, query = '', selected = sessionStorage.getItem('prov') || 'Jakarta';
  const controls = el(`<div class="controls"><input id="q" type="search" placeholder="Search province or capital…" aria-label="Search provinces"><label>Map metric <select id="m"><option value="hdi">HDI</option><option value="poverty">Poverty %</option><option value="unemp">Unemployment %</option><option value="pop">Population</option><option value="share">GDP share %</option></select></label></div>`);
  const mapBox = el(`<section class="card wide"></section>`); const detail = el(`<section class="card wide detail" aria-live="polite"></section>`); const tableBox = el(`<section class="card wide tblwrap"></section>`);
  function showDetail(p) { selected = p.name; detail.innerHTML = `<h3>${p.name} — ${p.capital}</h3><div class="facts"><div><span>Region</span><b>${p.region}</b></div><div><span>Population</span><b>${fmtPop(p.pop)}</b></div><div><span>HDI 2024</span><b>${p.hdi}</b></div><div><span>Poverty</span><b>${p.poverty}%</b></div><div><span>Unemployment</span><b>${p.unemp}%</b></div><div><span>GDP share</span><b>${p.share}%</b></div></div><p class="src">Source: ${provinceSourceNote}</p>`; }
  function render() {
    mapBox.innerHTML = `<h3>Tile map — ${metric}</h3>`; mapBox.append(tileMap(provinces, metric, showDetail)); mapBox.append(el(`<p class="src">Source: ${provinceSourceNote}</p>`));
    const list = provinces.filter(p => (p.name+' '+p.capital).toLowerCase().includes(query)).sort((a,b) => (a[sortKey] > b[sortKey] ? 1 : -1) * dir);
    tableBox.innerHTML = `<table><thead><tr>${[['name','Province'],['pop','Population (000)'],['hdi','HDI'],['poverty','Poverty %'],['unemp','Unemp %'],['share','GDP share %']].map(([k,l])=>`<th><button data-k="${k}">${l} ${sortKey===k?(dir<0?'↓':'↑'):''}</button></th>`).join('')}<th>Capital</th></tr></thead><tbody>${list.map(p=>`<tr data-n="${p.name}" class="${p.name===selected?'sel':''}"><td><b>${p.name}</b></td><td>${p.pop.toLocaleString()}</td><td>${p.hdi}</td><td>${p.poverty}</td><td>${p.unemp}</td><td>${p.share}</td><td>${p.capital}</td></tr>`).join('')}</tbody></table><p class="src">Showing ${list.length} of 38 provinces. Source: ${provinceSourceNote}</p>`;
    tableBox.querySelectorAll('th button').forEach(b => b.onclick = () => { const k=b.dataset.k; if (sortKey===k) dir*=-1; else { sortKey=k; dir = k==='name'?1:-1; } render(); });
    tableBox.querySelectorAll('tr[data-n]').forEach(tr => tr.onclick = () => showDetail(provinces.find(p=>p.name===tr.dataset.n)));
  }
  controls.querySelector('#q').oninput = (e) => { query = e.target.value.toLowerCase(); render(); };
  controls.querySelector('#m').onchange = (e) => { metric = e.target.value; render(); };
  root.append(controls, mapBox, detail, tableBox); render(); showDetail(provinces.find(p=>p.name===selected) || provinces[11]); return root;
}
export function compare() {
  const root = el(`<div><h2 class="pt">Compare provinces</h2><p class="lede2">Pick any two provinces and compare them side by side across five indicators.</p></div>`);
  const opts = provinces.map(p=>`<option>${p.name}</option>`).join('');
  const controls = el(`<div class="controls"><label>Province A <select id="a">${opts}</select></label><label>Province B <select id="b">${opts}</select></label></div>`);
  controls.querySelector('#a').value = 'Jakarta'; controls.querySelector('#b').value = 'Highland Papua';
  const box = el(`<section class="card wide"></section>`);
  const metrics = [['pop','Population (000)'],['hdi','HDI'],['poverty','Poverty %'],['unemp','Unemployment %'],['share','GDP share %']];
  function render() { const A = provinces.find(p=>p.name===controls.querySelector('#a').value), B = provinces.find(p=>p.name===controls.querySelector('#b').value);
    box.innerHTML = `<h3>${A.name} vs ${B.name}</h3>` + metrics.map(([k,l]) => { const max = Math.max(A[k], B[k]) || 1; return `<div class="cmp"><span>${l}</span><div class="bar a" style="width:${Math.max(4,A[k]/max*100)}%">${A.name}: ${A[k]}</div><div class="bar b" style="width:${Math.max(4,B[k]/max*100)}%">${B.name}: ${B[k]}</div></div>`; }).join('') + `<p class="note">Capitals: ${A.capital} · ${B.capital}. Regions: ${A.region} · ${B.region}.</p><p class="src">Source: ${provinceSourceNote}</p>`; }
  controls.querySelectorAll('select').forEach(s => s.onchange = render);
  root.append(controls, box); render(); return root;
}
