// Tile choropleth: one tile per province, coloured by the chosen metric.
export function tileMap(provinces, metric, onPick) {
  const wrap = document.createElement('div'); wrap.className = 'tilemap';
  const vals = provinces.map(p => p[metric]);
  const lo = Math.min(...vals), hi = Math.max(...vals);
  for (const p of provinces) {
    const t = (p[metric] - lo) / ((hi - lo) || 1);
    const b = document.createElement('button'); b.className = 'tile';
    b.style.gridColumn = String(p.gx + 1); b.style.gridRow = String(p.gy + 1);
    // poverty reads inverted (higher = worse = redder); others teal scale
    b.style.background = metric === 'poverty' ? `rgb(${180+Math.round(60*t)},${Math.round(90-50*t)},${Math.round(70-40*t)})` : `rgb(${Math.round(210-150*t)},${Math.round(225-90*t)},${Math.round(215-60*t)})`;
    if (metric !== 'poverty' && t > 0.55) b.style.color = '#fff';
    if (metric === 'poverty' && t > 0.4) b.style.color = '#fff';
    b.innerHTML = `<b>${p.name.split(' ').map(w=>w[0]).join('').slice(0,3).toUpperCase()}</b><span>${p[metric]}</span>`;
    b.title = `${p.name} — ${metric}: ${p[metric]}`;
    b.onclick = () => onPick && onPick(p);
    wrap.append(b);
  }
  return wrap;
}
