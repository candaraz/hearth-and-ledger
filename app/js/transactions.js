import { getState, addTransaction } from './store.js';
import { formatMoney, formatSigned, formatDate } from './format.js';
import { categories, bucketOf } from './data.js';

const escape = (s) => String(s).replace(/[&<>\"']/g, (c) => `&#${c.charCodeAt(0)};`);

let filter = 'All';

export function mount(container) {
  const s = getState();
  const txs = [...s.transactions].sort((a, b) =>
    b.date > a.date ? 1 : b.date < a.date ? -1 : b.id - a.id);

  const filtered = filter === 'All' ? txs : txs.filter((t) => t.category === filter);

  const rows = filtered.map((tx) => `
    <li class="tx-row">
      <span class="t-date">${formatDate(tx.date)}</span>
      <span class="t-name">${escape(tx.name)}</span>
      <span class="t-cat">${escape(tx.category)}</span>
      <span class="t-amt ${tx.amount >= 0 ? 'pos' : 'neg'}">${formatSigned(tx.amount)}</span>
    </li>`).join('');

  const catOptions = categories.map((c) =>
    `<option value="${escape(c)}">${escape(c)}</option>`).join('');

  const filterOptions = ['All', ...categories].map((c) =>
    `<option value="${escape(c)}" ${c === filter ? 'selected' : ''}>${escape(c)}</option>`).join('');

  container.innerHTML = `
    <h1>Transactions</h1>
    <div class="toolbar">
      <label>Filter by category
        <select id="filter">${filterOptions}</select>
      </label>
    </div>
    <ul class="tx-list">${rows}</ul>
    <section class="card">
      <h2>Add transaction</h2>
      <form id="add-form" class="add-form">
        <div class="field"><label>Date<input type="date" name="date" required value="2026-11-28"></label></div>
        <div class="field"><label>Name<input type="text" name="name" required placeholder="Coffee"></label></div>
        <div class="field"><label>Category<select name="category" required>${catOptions}</select></label></div>
        <div class="field"><label>Amount<input type="number" name="amount" step="0.01" min="0" required placeholder="0.00"></label></div>
        <div class="field"><label>Type<select name="type" required>
          <option value="out">Money out</option>
          <option value="in">Money in</option>
        </select></label></div>
        <button type="submit">Add</button>
      </form>
    </section>
  `;

  container.querySelector('#filter').addEventListener('change', (e) => {
    filter = e.target.value;
    mount(container);
  });

  container.querySelector('#add-form').addEventListener('submit', (e) => {
    e.preventDefault();
    const fd = new FormData(e.target);
    const amount = parseFloat(fd.get('amount'));
    if (!Number.isFinite(amount) || amount <= 0) return;
    const cents = Math.round(amount * 100);
    const signed = fd.get('type') === 'in' ? cents : -cents;
    const category = fd.get('category');
    addTransaction({
      date: fd.get('date'),
      name: fd.get('name'),
      category,
      bucket: bucketOf[category] || 'needs',
      amount: signed,
    });
  });
}
