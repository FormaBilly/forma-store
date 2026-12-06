import { Plus } from 'lucide-react';
import { CATEGORIES } from '../data/initialCatalog';
import { ProductCard } from './ProductCard';

export function ProductGrid({
  products,
  activeCategory,
  onSelectCategory,
  sortBy,
  onChangeSort,
  searchQuery,
  onClearSearch,
  onConfigure,
  onQuickAdd,
  onOpenCreateModal,
}) {
  return (
    <section id="catalog-lineup" className="catalog-section">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <strong>Explore the lineup.</strong> Precision-crafted essentials.
          </h2>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onOpenCreateModal}
          >
            <Plus size={15} />
            Add Product
          </button>
        </div>

        <div className="catalog-toolbar">
          <div className="filter-pills" role="tablist" aria-label="Filter category">
            {CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={activeCategory === category}
                className={`filter-pill ${
                  activeCategory === category ? 'is-active' : ''
                }`}
                onClick={() => onSelectCategory(category)}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="catalog-controls">
            <label htmlFor="sort-select" className="sr-only">
              Sort products
            </label>
            <select
              id="sort-select"
              className="select-input"
              value={sortBy}
              onChange={(e) => onChangeSort(e.target.value)}
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="name-asc">Name: A to Z</option>
            </select>
          </div>
        </div>

        {searchQuery && (
          <p style={{ marginBottom: 18, color: 'var(--ink-secondary)', fontSize: 13.5 }}>
            Showing {products.length} result{products.length === 1 ? '' : 's'} for “
            <strong>{searchQuery}</strong>”{' '}
            <button
              type="button"
              className="specialist-action"
              onClick={onClearSearch}
            >
              Clear search
            </button>
          </p>
        )}

        {products.length === 0 ? (
          <div
            style={{
              background: 'var(--bg-surface)',
              borderRadius: 'var(--radius-card)',
              padding: '56px 24px',
              textAlign: 'center',
              boxShadow: 'var(--shadow-card)',
            }}
          >
            <h3 style={{ margin: '0 0 8px', fontSize: 20 }}>No matching products</h3>
            <p style={{ margin: '0 0 20px', color: 'var(--ink-secondary)' }}>
              Try another category or add a new item to the catalog.
            </p>
            <button
              type="button"
              className="btn btn-primary"
              onClick={() => {
                onSelectCategory('All');
                onClearSearch();
              }}
            >
              Show All Products
            </button>
          </div>
        ) : (
          <div className="product-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onConfigure={onConfigure}
                onQuickAdd={onQuickAdd}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
