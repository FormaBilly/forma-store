import { useState } from 'react';
import {
  ArrowLeft,
  Edit3,
  Minus,
  Plus,
  RotateCcw,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { CATEGORIES } from '../data/initialCatalog';
import { formatCurrency, getStockBadge } from '../utils/formatters';

export function CatalogManager({
  products,
  onBackToStore,
  onCreateProduct,
  onEditProduct,
  onUpdateStock,
  onToggleFeatured,
  onDeleteProduct,
  onResetDefaults,
}) {
  const [query, setQuery] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [confirmDeleteId, setConfirmDeleteId] = useState(null);

  const filtered = products.filter((p) => {
    const matchesCat =
      categoryFilter === 'All' || p.category === categoryFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.tagline.toLowerCase().includes(q);
    return matchesCat && matchesQuery;
  });

  const totalInventoryValue = products.reduce(
    (sum, item) => sum + item.price * item.stock,
    0
  );
  const lowStockCount = products.filter((item) => item.stock <= 5).length;
  const featuredCount = products.filter((item) => item.featured).length;

  return (
    <section className="manager-section" aria-label="Catalog Manager">
      <div className="container">
        <div className="manager-header">
          <div>
            <button
              type="button"
              className="specialist-action"
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: 6,
                marginBottom: 10,
              }}
              onClick={onBackToStore}
            >
              <ArrowLeft size={14} /> Return to Storefront
            </button>
            <h1 className="section-title" style={{ fontSize: 34 }}>
              <strong>Catalog Manager.</strong> Full inventory CRUD workspace.
            </h1>
          </div>

          <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onResetDefaults}
            >
              <RotateCcw size={15} />
              Reset Demo Data
            </button>
            <button
              type="button"
              className="btn btn-primary"
              onClick={onCreateProduct}
            >
              <Plus size={16} />
              New Product
            </button>
          </div>
        </div>

        <div className="manager-metrics">
          <div className="metric-card">
            <div className="metric-label">Total Products</div>
            <div className="metric-value tabular">{products.length}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Inventory Valuation</div>
            <div className="metric-value tabular">
              {formatCurrency(totalInventoryValue)}
            </div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Low / Out of Stock</div>
            <div className="metric-value tabular">{lowStockCount}</div>
          </div>
          <div className="metric-card">
            <div className="metric-label">Featured on Shelf</div>
            <div className="metric-value tabular">{featuredCount}</div>
          </div>
        </div>

        <div className="manager-card">
          <div className="manager-toolbar">
            <div className="search-box">
              <Search size={15} color="var(--ink-secondary)" />
              <input
                type="search"
                placeholder="Filter catalog by name or category..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <select
                className="select-input"
                aria-label="Filter category"
                value={categoryFilter}
                onChange={(e) => setCategoryFilter(e.target.value)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c} value={c}>
                    {c === 'All' ? 'All Categories' : c}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="table-wrap">
            <table className="crud-table">
              <thead>
                <tr>
                  <th>Product</th>
                  <th>Category</th>
                  <th>Price</th>
                  <th>Stock (Quick Update)</th>
                  <th>Shelf</th>
                  <th style={{ textAlign: 'right' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td
                      colSpan={6}
                      style={{
                        textAlign: 'center',
                        padding: '44px 18px',
                        color: 'var(--ink-secondary)',
                      }}
                    >
                      No products match your filter. Click “New Product” to create
                      one.
                    </td>
                  </tr>
                ) : (
                  filtered.map((product) => {
                    const stockBadge = getStockBadge(product.stock);
                    const isConfirming = confirmDeleteId === product.id;

                    return (
                      <tr key={product.id}>
                        <td>
                          <div className="table-product-cell">
                            <div
                              className={`table-thumb ${
                                product.theme === 'dark' ? 'is-dark' : ''
                              }`}
                            >
                              <img src={product.image} alt="" />
                            </div>
                            <div>
                              <div style={{ fontWeight: 600 }}>{product.name}</div>
                              <div
                                style={{
                                  fontSize: 12,
                                  color: 'var(--ink-secondary)',
                                }}
                              >
                                {product.tagline}
                              </div>
                            </div>
                          </div>
                        </td>
                        <td>{product.category}</td>
                        <td className="tabular" style={{ fontWeight: 500 }}>
                          {formatCurrency(product.price)}
                        </td>
                        <td>
                          <div
                            style={{
                              display: 'flex',
                              alignItems: 'center',
                              gap: 10,
                            }}
                          >
                            <div className="qty-stepper">
                              <button
                                type="button"
                                aria-label={`Decrease stock for ${product.name}`}
                                disabled={product.stock <= 0}
                                onClick={() =>
                                  onUpdateStock(product.id, product.stock - 1)
                                }
                              >
                                <Minus size={12} />
                              </button>
                              <span className="tabular">{product.stock}</span>
                              <button
                                type="button"
                                aria-label={`Increase stock for ${product.name}`}
                                onClick={() =>
                                  onUpdateStock(product.id, product.stock + 1)
                                }
                              >
                                <Plus size={12} />
                              </button>
                            </div>
                            <span className={`stock-pill ${stockBadge.tone}`}>
                              {stockBadge.label}
                            </span>
                          </div>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="icon-btn"
                            title={
                              product.featured
                                ? 'Featured on shelf'
                                : 'Add to featured shelf'
                            }
                            aria-label={`Toggle featured for ${product.name}`}
                            onClick={() => onToggleFeatured(product.id)}
                          >
                            <Star
                              size={16}
                              fill={product.featured ? '#bf4800' : 'none'}
                              color={
                                product.featured
                                  ? '#bf4800'
                                  : 'var(--ink-tertiary)'
                              }
                            />
                          </button>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          {isConfirming ? (
                            <div
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => {
                                  onDeleteProduct(product);
                                  setConfirmDeleteId(null);
                                }}
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => setConfirmDeleteId(null)}
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <div
                              style={{
                                display: 'inline-flex',
                                alignItems: 'center',
                                gap: 6,
                              }}
                            >
                              <button
                                type="button"
                                className="btn btn-secondary btn-sm"
                                onClick={() => onEditProduct(product)}
                              >
                                <Edit3 size={13} /> Edit
                              </button>
                              <button
                                type="button"
                                className="btn btn-danger btn-sm"
                                onClick={() => setConfirmDeleteId(product.id)}
                              >
                                <Trash2 size={13} /> Delete
                              </button>
                            </div>
                          )}
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
