// App wiring: filter controls, sorting, hash routing and the result count.
// State lives in one object; every change re-renders the grid from filters.js,
// so the count, the cards and the URL always match what the shopper picked.
import { DEALS, CATEGORIES, STORES, DISCOUNT_STEPS, CHECKED } from './deals.js';
import { filterDeals, sortDeals, summary } from './filters.js';
import { gridHtml, detailHtml } from './views.js';

const state = { query: '', category: 'All', store: 'All', minDiscount: 0, verdict: 'All', sort: 'discount' };

const grid = document.getElementById('grid');
const count = document.getElementById('count');
const detail = document.getElementById('detail');
const listView = document.getElementById('list-view');

function readShareableParams() {
  const p = new URLSearchParams(location.search);
  if (p.get('q')) state.query = p.get('q');
  if (p.get('cat') && CATEGORIES.includes(p.get('cat'))) state.category = p.get('cat');
  if (p.get('store') && STORES.includes(p.get('store'))) state.store = p.get('store');
  const min = Number(p.get('min'));
  if (Number.isFinite(min)) state.minDiscount = min;
  if (p.get('sort')) state.sort = p.get('sort');
}

function syncControls() {
  document.getElementById('search').value = state.query;
  document.getElementById('category').value = state.category;
  document.getElementById('store').value = state.store;
  document.getElementById('discount').value = String(state.minDiscount);
  document.getElementById('verdict').value = state.verdict;
  document.getElementById('sort').value = state.sort;
}

function renderList() {
  const filtered = sortDeals(filterDeals(state), state.sort);
  grid.innerHTML = gridHtml(filtered);
  count.textContent = `${filtered.length} of ${DEALS.length} deals`;
  listView.hidden = false;
  detail.hidden = true;
  detail.innerHTML = '';
}

function renderRoute() {
  const match = location.hash.match(/^#\/deal\/([\w-]+)$/);
  if (!match) { renderList(); return; }
  const deal = DEALS.find((d) => d.id === match[1]);
  // Unknown deal id in the hash: fall back to the full list, never a blank page.
  if (!deal) { renderList(); return; }
  detail.innerHTML = detailHtml(deal);
  detail.hidden = false;
  listView.hidden = true;
  window.scrollTo(0, 0);
}

function bindControls() {
  document.getElementById('search').addEventListener('input', (e) => { state.query = e.target.value; renderList(); });
  document.getElementById('category').addEventListener('change', (e) => { state.category = e.target.value; renderList(); });
  document.getElementById('store').addEventListener('change', (e) => { state.store = e.target.value; renderList(); });
  document.getElementById('discount').addEventListener('change', (e) => { state.minDiscount = Number(e.target.value); renderList(); });
  document.getElementById('verdict').addEventListener('change', (e) => { state.verdict = e.target.value; renderList(); });
  document.getElementById('sort').addEventListener('change', (e) => { state.sort = e.target.value; renderList(); });
  document.getElementById('reset').addEventListener('click', () => {
    Object.assign(state, { query: '', category: 'All', store: 'All', minDiscount: 0, verdict: 'All', sort: 'discount' });
    syncControls();
    renderList();
  });
  window.addEventListener('hashchange', renderRoute);
}

function fillSelects() {
  const cat = document.getElementById('category');
  CATEGORIES.forEach((c) => { const o = document.createElement('option'); o.value = c; o.textContent = c === 'All' ? 'All categories' : c; cat.appendChild(o); });
  const store = document.getElementById('store');
  STORES.forEach((s) => { const o = document.createElement('option'); o.value = s; o.textContent = s === 'All' ? 'All stores' : s; store.appendChild(o); });
  const disc = document.getElementById('discount');
  DISCOUNT_STEPS.forEach((s) => { const o = document.createElement('option'); o.value = String(s.min); o.textContent = s.label; disc.appendChild(o); });
}

function showSummary() {
  const s = summary();
  document.getElementById('summary').textContent =
    `${s.total} verified deals · ${s.newLows} new lows · $${s.saved.toLocaleString('en-US')} total savings if you bought one of each · all prices checked ${CHECKED}`;
}

readShareableParams();
fillSelects();
syncControls();
bindControls();
showSummary();
renderRoute();
