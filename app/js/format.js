// Pure formatting helpers for the budget site.

const MONTHS = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

function groupThousands(n) {
  return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
}

export function formatMoney(cents) {
  const negative = cents < 0;
  const abs = Math.abs(Math.trunc(cents));
  const whole = Math.floor(abs / 100);
  const frac = abs % 100;
  const body = `$${groupThousands(whole)}.${String(frac).padStart(2, '0')}`;
  return negative ? `-${body}` : body;
}

export function formatSigned(cents) {
  const sign = cents >= 0 ? '+' : '\u2212';
  return `${sign}${formatMoney(Math.abs(Math.trunc(cents)))}`;
}

export function formatDate(isoDate) {
  const match = String(isoDate).match(/^(\d{4})-(\d{2})-(\d{2})/);
  if (!match) return '';
  const month = MONTHS[Number(match[2]) - 1];
  if (!month) return '';
  return `${month} ${Number(match[3])}`;
}
