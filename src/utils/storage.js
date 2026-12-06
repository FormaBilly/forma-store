import { INITIAL_CATALOG } from '../data/initialCatalog';

const KEYS = {
  CATALOG: 'forma_store_catalog_v1',
  CART: 'forma_store_cart_v1',
  ORDERS: 'forma_store_orders_v1',
};

function readJSON(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return parsed ?? fallback;
  } catch {
    return fallback;
  }
}

function writeJSON(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted browsing modes
  }
}

export function loadCatalog() {
  const saved = readJSON(KEYS.CATALOG, null);
  if (Array.isArray(saved) && saved.length > 0) {
    return saved;
  }
  return INITIAL_CATALOG;
}

export function saveCatalog(catalog) {
  writeJSON(KEYS.CATALOG, catalog);
}

export function resetCatalogStorage() {
  writeJSON(KEYS.CATALOG, INITIAL_CATALOG);
  return INITIAL_CATALOG;
}

export function loadCart() {
  const saved = readJSON(KEYS.CART, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveCart(cart) {
  writeJSON(KEYS.CART, cart);
}

export function loadOrders() {
  const saved = readJSON(KEYS.ORDERS, []);
  return Array.isArray(saved) ? saved : [];
}

export function saveOrders(orders) {
  writeJSON(KEYS.ORDERS, orders);
}
