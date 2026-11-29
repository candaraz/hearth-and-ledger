import { getState } from './store.js';
import { formatMoney, formatDate } from './format.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

export function mount(container) {
  const s = getState();

  const goalRows = s.goals.map((g) => {
    const pct = g.target > 0 ? (g.saved / g.target) * 100 : 0;
    const width = Math.min(pct, 100);
    return `<div class="goal">
      <div class="goal-head">
        <span class="goal-name">${escape(g.name)}</span>
        <span class="goal-nums">${formatMoney(g.saved)} <span class="muted">/ ${formatMoney(g.target)}</span> · ${pct.toFixed(0)}%</span>
      </div>
      <div class="bar track"><div class="bar fill teal" style="width:${width}%"></div></div>
    </div>`;
  }).join('');

  const billRows = s.bills.map((b) => `
    <li class="bill-row">
      <span class="b-name">${escape(b.name)}</span>
      <span class="b-due">${formatDate(b.due)}</span>
      <span class="b-amt">${formatMoney(b.amount)}</span>
    </li>`).join('');

  container.innerHTML = `
    <h1>Goals &amp; Bills</h1>
    <section class="card">
      <h2>Goals</h2>
      ${goalRows}
    </section>
    <section class="card">
      <h2>Upcoming bills</h2>
      <ul class="bill-list">${billRows}</ul>
    </section>
  `;
}
