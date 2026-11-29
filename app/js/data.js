// Seed data for HEARTH & LEDGER (Hartley household, November 2026). Amounts are integer cents.

export const categories = [
  'Income', 'Housing', 'Utilities', 'Groceries', 'Transport', 'Insurance',
  'Health', 'Dining', 'Entertainment', 'Shopping', 'Savings', 'Debt',
];

export const planCategories = [
  'Housing', 'Utilities', 'Groceries', 'Transport', 'Insurance', 'Health',
  'Dining', 'Entertainment', 'Shopping', 'Savings', 'Debt',
];

export const bucketOf = {
  Income: 'income',
  Housing: 'needs',
  Utilities: 'needs',
  Groceries: 'needs',
  Transport: 'needs',
  Insurance: 'needs',
  Health: 'needs',
  Dining: 'wants',
  Entertainment: 'wants',
  Shopping: 'wants',
  Savings: 'savings',
  Debt: 'savings',
};

const t = (id, date, name, category, amount) => ({
  id,
  date,
  name,
  category,
  bucket: bucketOf[category],
  amount,
});

export const seedTransactions = [
  t(1, '2026-11-01', 'Paycheck — Alex', 'Income', 312000),
  t(2, '2026-11-15', 'Paycheck — Priya', 'Income', 272000),
  t(3, '2026-11-01', 'Rent', 'Housing', -185000),
  t(4, '2026-11-03', 'Electric bill', 'Utilities', -11240),
  t(5, '2026-11-05', 'Water bill', 'Utilities', -4680),
  t(6, '2026-11-06', 'Internet', 'Utilities', -7999),
  t(7, '2026-11-02', 'Groceries — FreshMart', 'Groceries', -16842),
  t(8, '2026-11-09', 'Groceries — FreshMart', 'Groceries', -15218),
  t(9, '2026-11-16', 'Groceries — Market Basket', 'Groceries', -16565),
  t(10, '2026-11-27', 'Groceries — FreshMart', 'Groceries', -14137),
  t(11, '2026-11-08', 'Fuel — Shell', 'Transport', -5230),
  t(12, '2026-11-18', 'Fuel — Shell', 'Transport', -4380),
  t(13, '2026-11-10', 'Car insurance', 'Insurance', -14800),
  t(14, '2026-11-12', 'Phone plan', 'Utilities', -8500),
  t(15, '2026-11-20', 'Pharmacy', 'Health', -3460),
  t(16, '2026-11-07', 'Dinner — Osteria', 'Dining', -8650),
  t(17, '2026-11-14', 'Movie night', 'Entertainment', -4200),
  t(18, '2026-11-11', 'Streaming — Streamly', 'Entertainment', -1599),
  t(19, '2026-11-19', 'Coffee shops', 'Dining', -2840),
  t(20, '2026-11-21', 'New shoes', 'Shopping', -7499),
  t(21, '2026-11-22', 'Books', 'Shopping', -3625),
  t(22, '2026-11-15', 'Transfer to emergency fund', 'Savings', -40000),
  t(23, '2026-11-15', 'Transfer to holiday fund', 'Savings', -15000),
  t(24, '2026-11-25', 'Extra card payment', 'Debt', -20000),
];

export const seedPlan = {
  Housing: 185000,
  Utilities: 33000,
  Groceries: 65000,
  Transport: 16000,
  Insurance: 14800,
  Health: 12000,
  Dining: 22000,
  Entertainment: 12000,
  Shopping: 20000,
  Savings: 116800,
  Debt: 20000,
};

export const seedGoals = [
  { name: 'Emergency fund', saved: 620000, target: 1000000 },
  { name: 'Holiday in June', saved: 85000, target: 180000 },
  { name: 'New laptop', saved: 34000, target: 120000 },
];

export const seedBills = [
  { name: 'Rent', amount: 185000, due: '2026-12-01' },
  { name: 'Electric (estimated)', amount: 11200, due: '2026-12-03' },
  { name: 'Internet', amount: 7999, due: '2026-12-05' },
  { name: 'Car insurance', amount: 14800, due: '2026-12-12' },
];
