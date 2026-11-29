import { onChange } from './js/store.js';
import { mount as mountDashboard } from './js/dashboard.js';
import { mount as mountPlanner } from './js/planner.js';
import { mount as mountTransactions } from './js/transactions.js';
import { mount as mountGoals } from './js/goals.js';

const app = document.getElementById('app');

const routes = {
  '': mountDashboard,
  '#/': mountDashboard,
  '#/dashboard': mountDashboard,
  '#/planner': mountPlanner,
  '#/transactions': mountTransactions,
  '#/goals': mountGoals,
};

function route() {
  window.__shotReady = false;
  const hash = location.hash || '#/';
  const mount = routes[hash] || routes['#/'];
  mount(app);
  window.__shotReady = true;
}

window.addEventListener('hashchange', route);
onChange(route);
route();
