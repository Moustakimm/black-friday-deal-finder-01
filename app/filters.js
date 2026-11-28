// Filtering and sorting for the deal finder. Every function here is pure:
// it takes the deal list and a state object and returns a new list, so the
// grid and the result count always agree.
import { DEALS } from './deals.js';

/** Whole-percent discount of a deal, from its two prices only. */
export function discountOf(deal) {
  if (!deal.usual || deal.usual <= 0) return 0;
  return Math.round((1 - deal.sale / deal.usual) * 100);
}

/** Money saved on a deal. */
export function savingOf(deal) {
  return Math.max(0, deal.usual - deal.sale);
}

export function money(n) {
  return '$' + n.toFixed(2).replace(/\.00$/, '');
}

/** Verdict strength, strongest first, used by the verdict sort. */
export const VERDICT_RANK = { 'NEW LOW': 0, 'STRONG DEAL': 1, 'FAIR': 2, 'WEAK': 3 };

export function filterDeals(state) {
  const q = (state.query || '').trim().toLowerCase();
  return DEALS.filter((d) => {
    if (state.category && state.category !== 'All' && d.category !== state.category) return false;
    if (state.store && state.store !== 'All' && d.store !== state.store) return false;
    if (discountOf(d) < (state.minDiscount || 0)) return false;
    if (state.verdict && state.verdict !== 'All' && d.verdict !== state.verdict) return false;
    if (q && !(d.name + ' ' + d.store + ' ' + d.category).toLowerCase().includes(q)) return false;
    return true;
  });
}

export function sortDeals(list, sort) {
  const out = [...list];
  if (sort === 'price-low') out.sort((a, b) => a.sale - b.sale);
  else if (sort === 'price-high') out.sort((a, b) => b.sale - a.sale);
  else if (sort === 'saving') out.sort((a, b) => savingOf(b) - savingOf(a));
  else if (sort === 'verdict') out.sort((a, b) => VERDICT_RANK[a.verdict] - VERDICT_RANK[b.verdict] || discountOf(b) - discountOf(a));
  else out.sort((a, b) => discountOf(b) - discountOf(a) || savingOf(b) - savingOf(a));
  return out;
}

/** Other listings of the same product at another store, for comparison. */
export function compareWith(deal) {
  if (!deal.group) return [];
  return DEALS.filter((d) => d.group === deal.group && d.id !== deal.id);
}

/** Summary counts for the header strip. */
export function summary() {
  const newLows = DEALS.filter((d) => d.verdict === 'NEW LOW').length;
  const saved = DEALS.reduce((s, d) => s + savingOf(d), 0);
  return { total: DEALS.length, newLows, saved: Math.round(saved) };
}
