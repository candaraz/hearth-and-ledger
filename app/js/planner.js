import { getState, updatePlan, reset } from './store.js';
import { formatMoney, formatSigned, formatDate } from './format.js';
import { planCategories, bucketOf } from './data.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

function incomeOf(txs) { return txs.filter((t) => t.amount > 0).reduce((s, t) => s + t.amount, 0); }
function bucketSum(txs, bucket) {
  return txs.filter((t) => t.amount < 0 && t.bucket === bucket)
    .reduce((sum, t) => sum + Math.abs(t.amount), 0);
}

export function mount(container) {
  const s = getState();
  const txs = s.transactions;
  const income = incomeOf(txs);
  const needsAmt = bucketSum(txs, 'needs');
  const wantsAmt = bucketSum(txs, 'wants');
  const savingsAmt = bucketSum(txs, 'savings');

  const needsPct = income > 0 ? needsAmt / income : 0;
  const wantsPct = income > 0 ? wantsAmt / income : 0;
  const savingsPct = income > 0 ? savingsAmt / income : 0;

  const parts = [];
  if (needsPct > 0.5) {
    parts.push(`Needs are running at ${(needsPct * 100).toFixed(0)}% of income, slightly over the 50% guide.`);
  } else {
    parts.push(`Needs are at ${(needsPct * 100).toFixed(0)}% of income against the 50% guide.`);
  }
  if (wantsPct < 0.3) {
    parts.push(`Wants are far under the 30% guide at ${(wantsPct * 100).toFixed(1)}%.`);
  } else {
    parts.push(`Wants are at ${(wantsPct * 100).toFixed(1)}% of income against the 30% guide.`);
  }
  if (savingsPct < 0.2) {
    parts.push(`Savings are behind the 20% guide at ${(savingsPct * 100).toFixed(1)}%.`);
  } else {
    parts.push(`Savings are at ${(savingsPct * 100).toFixed(1)}% of income against the 20% guide.`);
  }
  const advice = parts.join(' ');

  const rows = planCategories.map((cat) => `
    <div class="plan-row">
      <label for="plan-${cat}">${escape(cat)}</label>
      <input id="plan-${cat}" type="number" step="0.01" min="0" data-cat="${cat}" value="${(s.plan[cat] / 100).toFixed(2)}">
    </div>`).join('');

  const plannedTotal = planCategories.reduce((sum, c) => sum + (s.plan[c] || 0), 0);
  const plannedNeeds = ['Housing','Utilities','Groceries','Transport','Insurance','Health']
    .reduce((sum, c) => sum + (s.plan[c] || 0), 0);
  const plannedWants = ['Dining','Entertainment','Shopping']
    .reduce((sum, c) => sum + (s.plan[c] || 0), 0);
  const plannedSavings = ['Savings','Debt']
    .reduce((sum, c) => sum + (s.plan[c] || 0), 0);

  container.innerHTML = `
    <h1>Planner</h1>
    <section class="card advice-card">
      <h2>Advice</h2>
      <p class="advice">${advice}</p>
    </section>
    <section class="card">
      <h2>Planned amounts by category</h2>
      <form id="plan-form" class="plan-form">${rows}</form>
      <div class="plan-totals">
        <div>Planned total: <strong>${formatMoney(plannedTotal)}</strong></div>
        <div class="muted">Needs ${formatMoney(plannedNeeds)} · Wants ${formatMoney(plannedWants)} · Savings ${formatMoney(plannedSavings)}</div>
      </div>
    </section>
    <button id="reset-btn" class="reset-btn">Reset to the November seed</button>
  `;

  container.querySelectorAll('input[data-cat]').forEach((input) => {
    input.addEventListener('change', () => {
      const val = parseFloat(input.value);
      const cents = Number.isFinite(val) ? Math.round(val * 100) : 0;
      updatePlan(input.dataset.cat, cents);
    });
  });
  container.querySelector('#reset-btn').addEventListener('click', reset);
}
