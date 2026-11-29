import { getState } from './store.js';
import { formatMoney, formatSigned, formatDate } from './format.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

function incomeOf(txs) { return txs.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0); }
function outOf(txs) { return txs.filter((t) => t.amount < 0).reduce((s, t) => s + Math.abs(t.amount), 0); }

export function mount(container) {
  const s = getState();
  const txs = s.transactions;
  const income = incomeOf(txs);
  const spent = outOf(txs);
  const left = income - spent;

  const bucketSum = (bucket) => txs
    .filter((t) => t.amount < 0 && t.bucket === bucket)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);

  const needsAmt = bucketSum('needs');
  const wantsAmt = bucketSum('wants');
  const savingsAmt = bucketSum('savings');

  const catSpent = {};
  txs.filter((t) => t.amount < 0).forEach((t) => {
    catSpent[t.category] = (catSpent[t.category] || 0) + Math.abs(t.amount);
  });

  const recent = [...txs]
    .sort((a, b) => (b.date > a.date ? 1 : b.date < a.date ? -1 : b.id - a.id))
    .slice(0, 5);

  const guidePct = { needs: 0.5, wants: 0.3, savings: 0.2 };
  const bucketLabel = { needs: 'Needs', wants: 'Wants', savings: 'Savings' };

  const stripRows = ['needs', 'wants', 'savings'].map((b) => {
    const amt = b === 'needs' ? needsAmt : b === 'wants' ? wantsAmt : savingsAmt;
    const actual = income > 0 ? amt / income : 0;
    const guide = guidePct[b];
    const over = actual > guide;
    const width = Math.min(actual * 100, 100);
    const guidePos = guide * 100;
    return `<div class="strip-row">
      <div class="strip-head">
        <span class="strip-name">${bucketLabel[b]}</span>
        <span class="strip-nums">${(actual * 100).toFixed(1)}% <span class="muted">/ ${(guide * 100).toFixed(0)}% guide</span></span>
      </div>
      <div class="bar track">
        <div class="bar fill ${over ? 'accent' : 'teal'}" style="width:${width}%"></div>
        <div class="guide-mark" style="left:${guidePos}%"></div>
      </div>
      <div class="strip-amt">${formatMoney(amt)} of ${formatMoney(income)}</div>
    </div>`;
  }).join('');

  const planRows = Object.keys(s.plan).map((cat) => {
    const planned = s.plan[cat];
    const spentCat = catSpent[cat] || 0;
    const ratio = planned > 0 ? spentCat / planned : 0;
    const width = Math.min(ratio * 100, 100);
    const over = spentCat - planned;
    return `<div class="cat-row">
      <div class="cat-head">
        <span>${escape(cat)}</span>
        <span class="cat-nums">${formatMoney(spentCat)} <span class="muted">/ ${formatMoney(planned)}</span>${over > 0 ? ` <span class="over">${formatSigned(over)}</span>` : ''}</span>
      </div>
      <div class="bar track">
        <div class="bar fill ${over > 0 ? 'accent' : 'teal'}" style="width:${width}%"></div>
      </div>
    </div>`;
  }).join('');

  const recentRows = recent.map((tx) => `
    <li>
      <span class="r-date">${formatDate(tx.date)}</span>
      <span class="r-name">${escape(tx.name)}</span>
      <span class="r-cat">${escape(tx.category)}</span>
      <span class="r-amt ${tx.amount >= 0 ? 'pos' : 'neg'}">${formatSigned(tx.amount)}</span>
    </li>`).join('');

  container.innerHTML = `
    <h1>Dashboard</h1>
    <div class="blocks">
      <div class="block"><div class="block-label">Income</div><div class="block-value">${formatMoney(income)}</div></div>
      <div class="block"><div class="block-label">Spent</div><div class="block-value">${formatMoney(spent)}</div></div>
      <div class="block"><div class="block-label">Left to spend</div><div class="block-value">${formatMoney(left)}</div></div>
    </div>
    <section class="card">
      <h2>50 / 30 / 20</h2>
      ${stripRows}
    </section>
    <section class="card">
      <h2>Spent vs plan</h2>
      ${planRows}
    </section>
    <section class="card">
      <h2>Recent transactions</h2>
      <ul class="recent">${recentRows}</ul>
    </section>
  `;
}
