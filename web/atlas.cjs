'use strict';
const { profile, sample, sampleForId } = require('../src/edition.cjs');
const { inputChart } = require('../atlas/input.cjs');
const api = require('../src/patterns.cjs'),
  manifest = require('../atlas/manifest.json');
const explain = api.explainZiweiPattern || api.explainWesternPattern,
  detect = api.detectZiweiPatterns || api.detectWesternPatterns;
const zi = profile.slug === 'ziwei',
  byId = new Map(manifest.rules.map((r) => [r.id, r]));

const el = (id) => document.getElementById(id);
const cn = { matched: '成立', miss: '未成立', 'needs-input': '待補資料', pending: '待補資料' };
const fmt = (n) => n.toLocaleString('zh-TW');
function node(tag, txt, cl) {
  const n = document.createElement(tag);
  if (txt !== undefined) n.textContent = txt;
  if (cl) n.className = cl;
  return n;
}
function appendLink(parent, txt, href) {
  const a = node('a', txt);
  a.href = href;
  parent.append(a);
  return a;
}
const fields = ['date', 'hour', 'gender'];
let current, rule;
for (const group of [...new Set(manifest.rules.map((r) => r.group))]) {
  const g = node('optgroup');
  g.label = group;
  for (const r of manifest.rules.filter((r) => r.group === group)) {
    const o = node('option', r.name + (r.english ? ' · ' + r.english : ''));
    o.value = r.id;
    g.append(o);
  }
  el('rule').append(g);
}
for (let h = 0; h < 24; h += zi ? 2 : 1) {
  const o = node('option', String(h).padStart(2, '0') + ':30');
  o.value = String(h);
  el('hour').append(o);
}
if (!zi) el('genderField').hidden = true;
function valueAt(chart, path) {
  return path
    .slice(1)
    .split('/')
    .reduce((x, k) => x?.[k], chart);
}
function checkRow(c, chart) {
  const li = node('li');
  const label = node('span', cn[c.status] + '　', 'badge ' + c.status);
  li.append(label, document.createTextNode(c.label));
  if (c.separation !== undefined)
    li.append(
      node(
        'small',
        '實際 ' +
          c.separation.toFixed(3) +
          '°，偏差 ' +
          c.deviation.toFixed(3) +
          '°，容許 ' +
          c.orb +
          '°',
      ),
    );
  else if (c.value !== undefined)
    li.append(node('small', '盤面值　' + (Array.isArray(c.value) ? c.value.join('／') : c.value)));
  if (c.children) {
    const ul = node('ul');
    for (const child of c.children) ul.append(checkRow(child, chart));
    li.append(ul);
  }
  if (c.periods)
    li.append(
      node(
        'small',
        c.periods
          .map(
            (p) => chart.palaces[p.index].name.replace(/宮$/, '') + '宮　虛歲 ' + p.ages.join('–'),
          )
          .join(' → '),
      ),
    );
  if (c.annual) li.append(node('small', '流年命宮　' + c.annual.branch + '，虛歲 ' + c.annual.age));
  if (c.refs?.length) {
    const det = node('details');
    det.append(node('summary', '盤面欄位'));
    for (const ref of c.refs) {
      const raw = valueAt(chart, ref);
      const val = Array.isArray(raw)
        ? raw
            .map((x) => (typeof x === 'object' ? x.name || '' : String(x)))
            .filter(Boolean)
            .join('、')
        : raw;
      det.append(node('code', ref + (val ? '　' + val : '')));
    }
    li.append(det);
  }
  return li;
}
const bodyNames = {
  Sun: '太陽',
  Moon: '月亮',
  Mercury: '水星',
  Venus: '金星',
  Mars: '火星',
  Jupiter: '木星',
  Saturn: '土星',
  Uranus: '天王星',
  Neptune: '海王星',
  Pluto: '冥王星',
};
function draw(chart, res) {
  const holder = el('diagram');
  holder.replaceChildren();
  if (zi) {
    const places = [12, 8, 4, 0, 1, 2, 3, 7, 11, 15, 14, 13];
    const grid = node('div', undefined, 'palaces');
    for (const p of chart.palaces) {
      const cell = node(
        'div',
        undefined,
        'palace' + (p.index === chart.lifePalaceIndex ? ' life' : ''),
      );
      cell.style.gridArea = Math.floor(places[p.index] / 4) + 1 + '/' + ((places[p.index] % 4) + 1);
      cell.append(
        node('small', p.branch + ' · ' + p.name),
        node('strong', p.majorStars.map((x) => x.name).join('、') || '空宮'),
      );
      grid.append(cell);
    }
    const center = node('div', undefined, 'center');
    center.append(
      node('small', '命宮主星'),
      node(
        'strong',
        chart.palaces[chart.lifePalaceIndex].majorStars.map((x) => x.name).join('、') || '空宮',
      ),
    );
    grid.append(center);
    holder.append(grid);
    return;
  }
  const canvas = node('canvas');
  canvas.width = 640;
  canvas.height = 640;
  canvas.setAttribute('aria-label', '依實際黃經繪製的十顆行星，連線角度詳列於判準');
  canvas.setAttribute('role', 'img');
  holder.append(canvas);
  const ctx = canvas.getContext('2d'),
    s = getComputedStyle(document.body),
    accent = s.getPropertyValue('--accent').trim(),
    ink = s.getPropertyValue('--ink').trim(),
    line = s.getPropertyValue('--line').trim();
  const xy = (i, r) => {
    const a = (-chart.positions[i].longitude * Math.PI) / 180 - Math.PI / 2;
    return [320 + r * Math.cos(a), 320 + r * Math.sin(a)];
  };
  ctx.lineWidth = 2;
  ctx.strokeStyle = line;
  ctx.beginPath();
  ctx.arc(320, 320, 238, 0, 2 * Math.PI);
  ctx.stroke();
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    ctx.beginPath();
    ctx.moveTo(320 + 226 * Math.cos(a), 320 + 226 * Math.sin(a));
    ctx.lineTo(320 + 248 * Math.cos(a), 320 + 248 * Math.sin(a));
    ctx.stroke();
  }
  const primary = res.instances?.[0] || res.closest,
    checks = primary?.checks || [];
  for (const e of checks) {
    if (e.angle === undefined) continue;
    const [i, j] = e.refs.map((r) => Number(r.split('/')[2]));
    ctx.beginPath();
    ctx.setLineDash(e.status === 'miss' ? [8, 7] : []);
    ctx.strokeStyle = e.status === 'miss' ? '#a16c52' : accent;
    ctx.moveTo(...xy(i, 234));
    ctx.lineTo(...xy(j, 234));
    ctx.stroke();
  }
  ctx.setLineDash([]);
  ctx.font = '18px system-ui';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  const order = chart.positions
    .map((_, i) => i)
    .sort((a, b) => chart.positions[a].longitude - chart.positions[b].longitude);
  let lane = 0;
  for (const i of order) {
    const [x, y] = xy(i, 238);
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.arc(x, y, 4, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillText(String(i + 1), ...xy(i, 259 + 16 * (lane++ % 3)));
  }
  holder.append(
    node(
      'small',
      chart.positions.map((p, i) => i + 1 + ' ' + bodyNames[p.body]).join('　'),
      'legend',
    ),
  );
}
function describe(chart, res) {
  const a = el('evidence');
  a.replaceChildren();
  if (res.checks) {
    const ul = node('ul');
    for (const c of Array.isArray(res.checks) ? res.checks : [res.checks])
      ul.append(checkRow(c, chart));
    a.append(ul);
  }
  const sets = res.instances?.length ? res.instances : res.closest ? [res.closest] : [];
  for (const [i, instance] of sets.entries()) {
    const d = node('details');
    d.open = i === 0;
    d.append(
      node(
        'summary',
        (res.closest ? '最接近的組合　' : '') +
          instance.bodies.map((b) => bodyNames[b] || b).join('、'),
      ),
    );
    const ul = node('ul');
    for (const c of instance.checks) ul.append(checkRow(c, chart));
    d.append(ul);
    a.append(d);
  }
}
function read(r, id) {
  const data = sampleForId(id),
    chart = inputChart(data.input),
    res = explain(chart, r.id),
    all = detect(chart);
  current = id;
  rule = r;
  el('rule').value = r.id;
  el('ruleName').textContent = r.name;
  el('group').textContent = r.group + (r.english ? ' · ' + r.english : '');
  el('reading').textContent = r.reading;
  el('score').textContent = fmt(r.matched);
  el('pool').textContent = '／ ' + fmt(manifest.charts) + ' 筆樣本';
  el('extra').textContent = '未成立 ' + fmt(r.miss) + ' 筆　·　待補資料 ' + fmt(r.pending) + ' 筆';
  el('sampleId').textContent =
    id
      .replace('T', ' ')
      .replace(':00+08:00', '')
      .replace('/female', '　女盤')
      .replace('/male', '　男盤') + '　UTC+8';
  el('outcome').textContent = cn[res.status];
  el('outcome').className = 'badge ' + res.status;
  el('examples').replaceChildren();
  for (const [k, label] of [
    ['matched', '看成例'],
    [
      r.examples.pairedContrast ? 'pairedContrast' : r.examples.nearMiss ? 'nearMiss' : 'miss',
      '看對照盤',
    ],
    ['pending', '看待補資料的盤'],
  ])
    if (r.examples[k]) {
      const b = node('button', label);
      b.type = 'button';
      b.setAttribute('aria-pressed', String(r.examples[k] === id));
      b.onclick = () => route(r, r.examples[k]);
      el('examples').append(b);
    }
  el('source').replaceChildren();
  if (r.source) appendLink(el('source'), '查原典／圖例', r.source);
  appendLink(
    el('source'),
    '查看判定規則',
    'https://github.com/openfate-ai/' + profile.repo + '/blob/main/src/pattern-rules.cjs',
  );
  el('date').value = id.slice(0, 10);
  el('hour').value = String(Number(id.slice(11, 13)));
  el('gender').value = data.input.gender || 'female';
  el('chapter').href =
    '../#' +
    new URLSearchParams({
      date: el('date').value,
      hour: el('hour').value,
      ...(zi ? { gender: el('gender').value } : {}),
    });
  el('all').replaceChildren();
  if (!all.matches.length) el('all').append(node('span', '這張盤未符合本版其他格局。'));
  for (const key of all.matches) {
    const b = node('button', byId.get(key).name);
    b.type = 'button';
    b.onclick = () => route(byId.get(key), id);
    el('all').append(b);
  }
  require('./observations.cjs').observations(chart, r);
  describe(chart, res);
  draw(chart, res);
  el('status').textContent = '';
}
function route(r, id) {
  const hash = new URLSearchParams({ rule: r.id, id }).toString();
  if (location.hash === '#' + hash) read(r, id);
  else location.hash = hash;
}
function fromHash() {
  try {
    const q = new URLSearchParams(location.hash.slice(1)),
      given = q.get('rule'),
      r = byId.get(given || el('rule').value) || byId.get(zi ? 'three-transformations' : 'kite');
    const id =
      q.get('id') ||
      r.examples.matched ||
      r.examples.pending ||
      r.examples.nearMiss ||
      r.examples.miss;
    read(r, id);
    if (given && !byId.has(given)) el('status').textContent = '查無這條規則，已顯示預設格局。';
  } catch (err) {
    el('status').textContent = err.message;
  }
}
el('rule').value = zi ? 'three-transformations' : 'kite';
el('rule').onchange = () => {
  const r = byId.get(el('rule').value);
  route(r, r.examples.matched || r.examples.pending || r.examples.nearMiss || r.examples.miss);
};
el('picker').onsubmit = (e) => {
  e.preventDefault();
  const h = Number(el('hour').value);
  route(
    rule || byId.get(el('rule').value),
    sample(el('date').value, h + (zi && el('gender').value === 'male' ? 1 : 0)).id,
  );
};
window.addEventListener('hashchange', fromHash);
fromHash();
