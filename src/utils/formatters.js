export function formatCurrency(value) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: value % 1 === 0 ? 0 : 2,
  }).format(value);
}

export function formatMonthly(value, months = 12) {
  const monthly = value / months;
  return `${formatCurrency(Math.round(monthly * 100) / 100)}/mo.`;
}

export function getStockBadge(stock) {
  if (stock <= 0) {
    return { label: 'Out of stock', tone: 'out-stock' };
  }
  if (stock <= 5) {
    return { label: `Only ${stock} left`, tone: 'low-stock' };
  }
  return { label: 'In stock', tone: 'in-stock' };
}

export function slugifyId(name) {
  const base = name
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
  return `${base || 'product'}-${Date.now().toString(36).slice(-4)}`;
}
