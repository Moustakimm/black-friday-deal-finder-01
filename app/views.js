// Rendering: deal cards, the comparison strip and the single-deal page.
// Views build plain HTML strings; main.js puts them in the page and wires
// the buttons. No view ever fetches anything — all data comes from deals.js.
import { CHECKED } from './deals.js';
import { discountOf, money, savingOf, compareWith } from './filters.js';

function verdictClass(v) {
  return 'v-' + v.toLowerCase().replace(/ /g, '-');
}

export function cardHtml(d) {
  const pct = discountOf(d);
  const others = compareWith(d);
  const compare = others.length
    ? `<p class="compare">Also at ${others.map((o) => `${o.store} ${money(o.sale)}`).join(' · ')}</p>`
    : '';
  return `<article class="card">
    <div class="card-top"><span class="cat">${d.category}</span><span class="badge">−${pct}%</span></div>
    <h3><a href="#/deal/${d.id}">${d.name}</a></h3>
    <p class="store">${d.store}</p>
    <p class="price"><span class="sale">${money(d.sale)}</span> <s>${money(d.usual)}</s> <span class="save">save ${money(savingOf(d))}</span></p>
    ${compare}
    <p class="verdict ${verdictClass(d.verdict)}">${d.verdict}</p>
    <p class="meta">Checked ${CHECKED} · ${d.source}</p>
    <div class="card-actions"><a class="btn" href="#/deal/${d.id}">Why this deal?</a><a class="btn store-btn" href="${d.link}" target="_blank" rel="noopener">Shop at ${d.store} ↗</a></div>
  </article>`;
}

export function gridHtml(list) {
  if (!list.length) return '<p class="empty">No deals match those filters. Loosen the discount or clear the search.</p>';
  return list.map(cardHtml).join('');
}

export function detailHtml(d) {
  const pct = discountOf(d);
  const others = compareWith(d);
  const rows = others.map((o) => `<tr><td>${o.store}</td><td>${money(o.sale)}</td><td>−${discountOf(o)}%</td><td>${o.verdict}</td><td><a href="${o.link}" target="_blank" rel="noopener">Shop ↗</a></td></tr>`).join('');
  const compareTable = others.length
    ? `<h2>Same product, other stores</h2><table class="compare-table"><thead><tr><th>Store</th><th>Price</th><th>Off</th><th>Verdict</th><th></th></tr></thead><tbody><tr class="here"><td>${d.store} (this deal)</td><td>${money(d.sale)}</td><td>−${pct}%</td><td>${d.verdict}</td><td></td></tr>${rows}</tbody></table>`
    : `<h2>Same product, other stores</h2><p>We found this product at one store only this weekend.</p>`;
  return `<article class="detail">
    <p><a href="#/">← Back to all deals</a></p>
    <span class="cat">${d.category}</span>
    <h2>${d.name}</h2>
    <p class="store">${d.store}</p>
    <p class="price big"><span class="sale">${money(d.sale)}</span> <s>${money(d.usual)}</s> <span class="badge">−${pct}%</span> <span class="save">save ${money(savingOf(d))}</span></p>
    <p class="verdict ${verdictClass(d.verdict)}">${d.verdict}</p>
    <p class="evidence"><strong>Why:</strong> ${d.evidence}</p>
    <dl class="facts">
      <dt>Checked</dt><dd>${CHECKED}</dd>
      <dt>Price source</dt><dd>${d.source}</dd>
      <dt>Sale ends</dt><dd>Most Black Friday sales end 29–30 Nov 2026; Best Buy doorbusters end 28 Nov.</dd>
      <dt>Condition</dt><dd>No code needed — the sale price is live on the store page.</dd>
    </dl>
    <p><a class="btn store-btn" href="${d.link}" target="_blank" rel="noopener">Shop at ${d.store} ↗</a></p>
    ${compareTable}
  </article>`;
}
