import {
  seedTransactions, seedPlan, seedGoals, seedBills,
} from './data.js';

const KEY = 'hearthledger:v1';
let state = load() || seedState();
const listeners = [];

function seedState() {
  return {
    transactions: seedTransactions.map((x) => ({ ...x })),
    plan: { ...seedPlan },
    goals: seedGoals.map((x) => ({ ...x })),
    bills: seedBills.map((x) => ({ ...x })),
    nextId: seedTransactions.length + 1,
  };
}

function load() {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || !Array.isArray(parsed.transactions)) return null;
    return parsed;
  } catch (e) {
    return null;
  }
}

function save() {
  try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) {}
}

export function getState() { return state; }

export function onChange(cb) { listeners.push(cb); }

function emit() { listeners.forEach((cb) => { try { cb(); } catch (e) {} }); }

export function updatePlan(category, cents) {
  state.plan[category] = Math.round(cents);
  save();
  emit();
}

export function addTransaction(tx) {
  const id = state.nextId++;
  state.transactions.push({ id, ...tx });
  save();
  emit();
}

export function reset() {
  state = seedState();
  save();
  emit();
}
