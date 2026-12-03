'use strict';
const { lookup, profile, adjacent } = require('./chart.cjs');
const ziwei = profile.slug === 'ziwei';
const el = (id) => document.getElementById(id);
const date = el('date'),
  hour = el('hour'),
  gender = el('gender'),
  topic = el('topic');
const initialDate = ziwei ? '2000-08-16' : '2024-04-09',
  initialHour = ziwei ? 4 : 2;
const signNames = {
  Aries: '牡羊',
  Taurus: '金牛',
  Gemini: '雙子',
  Cancer: '巨蟹',
  Leo: '獅子',
  Virgo: '處女',
  Libra: '天秤',
  Scorpio: '天蠍',
  Sagittarius: '射手',
  Capricorn: '摩羯',
  Aquarius: '水瓶',
  Pisces: '雙魚',
};
let current;
let comparison;
function displayComparison() {
  if (!el('compare').open || !current) return;
  comparison ??= adjacent(current.id);
  const selected = current.chapters.find((c) => c.id === topic.value);
  const neighbor = comparison.chapters.find((c) => c.id === topic.value);
  const changed = current.chapters.filter((c, i) => c.text !== comparison.chapters[i].text);
  const date = comparison.id.slice(0, 10),
    time = comparison.id.slice(11, 16);
  el('comparison-label').textContent =
    date + '　' + time + ' · 13 章中有 ' + changed.length + ' 章文字不同';
  el('comparison-text').textContent =
    selected.text === neighbor.text ? '這兩個時刻的本章文字相同。' : neighbor.text;
  const q = new URLSearchParams({
    date,
    hour: String(Number(time.slice(0, 2))),
    chapter: topic.value,
  });
  if (ziwei) q.set('gender', comparison.id.split('/')[1]);
  el('comparison-link').href = '#' + q.toString();
}
function option(value, label) {
  return new Option(label, String(value));
}
for (let h = 0; h < 24; h += ziwei ? 2 : 1) hour.add(option(h, String(h).padStart(2, '0') + ':30'));
function displayChapter() {
  const c = current.chapters.find((x) => x.id === topic.value);
  el('title').textContent = c.title;
  el('text').textContent = c.text;
  el('rule').textContent = c.rule;
  const rows = document.createDocumentFragment();
  for (const ref of c.refs) {
    const value = ref
      .slice(1)
      .split('/')
      .reduce((parent, key) => parent[key], current.chart);
    const dt = document.createElement('dt'),
      dd = document.createElement('dd'),
      code = document.createElement('code');
    code.textContent = ref;
    dt.append(code);
    dd.textContent = Array.isArray(value) ? value.join('、') || '無' : String(value);
    rows.append(dt, dd);
  }
  el('evidence').replaceChildren(rows);
  displayComparison();
}
function display(state) {
  const d = state.get('date') || initialDate;
  const h = Number(state.get('hour') ?? initialHour);
  const g = state.get('gender') || 'female';
  if (
    !Number.isInteger(h) ||
    h < 0 ||
    h > 23 ||
    (ziwei && (h % 2 !== 0 || !['female', 'male'].includes(g)))
  )
    throw new Error('網址中的時刻不在收錄範圍。');
  const slot = ziwei ? h + (g === 'male' ? 1 : 0) : h;
  const next = lookup(d, slot);
  date.value = d;
  hour.value = String(h);
  if (ziwei) gender.value = g;
  current = next;
  comparison = undefined;
  el('when').textContent =
    d +
    '　' +
    String(h).padStart(2, '0') +
    ':30' +
    (ziwei ? (g === 'male' ? '　男盤' : '　女盤') : '　台北座標');
  const f = next.chart;
  if (ziwei) {
    const p = f.palaces[f.life];
    el('facts').textContent =
      '命宮在' +
      p.branch +
      ' · ' +
      (p.stars.join('、') || '本宮無主星') +
      ' · 身宮在' +
      f.palaces[f.body].branch +
      ' · ' +
      f.bureau;
  } else {
    el('facts').textContent =
      '太陽' +
      signNames[f.positions[0].sign] +
      '座 · 月亮' +
      signNames[f.positions[1].sign] +
      '座 · 上升' +
      signNames[f.ascendant.sign] +
      '座';
  }
  const target = state.get('chapter') || (ziwei ? 'life' : 'aspect');
  topic.replaceChildren(...next.chapters.map((c) => option(c.id, c.title.split('｜')[0])));
  topic.value = next.chapters.some((c) => c.id === target) ? target : next.chapters[0].id;
  displayChapter();
  el('download').href =
    'https://github.com/openfate-ai/' +
    profile.repo +
    '/releases/download/corpus-v1.0.0/' +
    profile.slug +
    '-' +
    d.slice(0, 4) +
    '.jsonl.gz';
  el('status').textContent = '';
  el('book').hidden = false;
}
function stateFromForm() {
  const state = new URLSearchParams({ date: date.value, hour: hour.value });
  if (ziwei) state.set('gender', gender.value);
  state.set('chapter', topic.value || (ziwei ? 'life' : 'aspect'));
  return state;
}
function load() {
  try {
    display(new URLSearchParams(location.hash.slice(1)));
  } catch (e) {
    el('status').textContent = e.message;
    el('book').hidden = true;
  }
}
function navigate(state) {
  try {
    display(state);
    history.pushState(null, '', '#' + state.toString());
  } catch (e) {
    el('status').textContent = e.message;
    el('book').hidden = true;
  }
}
el('picker').addEventListener('submit', (e) => {
  e.preventDefault();
  navigate(stateFromForm());
});
topic.addEventListener('change', () => {
  displayChapter();
  const state = new URLSearchParams(location.hash.slice(1));
  state.set('date', current.id.slice(0, 10));
  state.set('hour', String(Number(current.id.slice(11, 13))));
  if (ziwei) state.set('gender', current.id.split('/')[1]);
  state.set('chapter', topic.value);
  history.pushState(null, '', '#' + state);
});
window.addEventListener('popstate', load);
el('compare').addEventListener('toggle', displayComparison);
window.addEventListener('hashchange', load);
date.min = profile.start;
date.max = profile.end;
date.value = initialDate;
hour.value = String(initialHour);
load();
