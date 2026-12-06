import { Search, ShoppingBag, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES } from '../data/initialCatalog';

export function Navbar({
  activeCategory,
  onSelectCategory,
  viewMode,
  onChangeViewMode,
  cartCount,
  onOpenCart,
  searchOpen,
  onToggleSearch,
  searchQuery,
  onChangeSearch,
}) {
  return (
    <header className="site-nav">
      <div className="container nav-inner">
        <button
          type="button"
          className="nav-brand"
          onClick={() => {
            onChangeViewMode('store');
            onSelectCategory('All');
          }}
        >
          <svg width="18" height="18" viewBox="0 0 32 32" fill="none" aria-hidden="true">
            <rect width="32" height="32" rx="8" fill="#1d1d1f" />
            <path
              d="M10.5 9.5C10.5 8.95 10.95 8.5 11.5 8.5H21C21.55 8.5 22 8.95 22 9.5V10.5C22 11.05 21.55 11.5 21 11.5H13.5V15H19C19.55 15 20 15.45 20 16V17C20 17.55 19.55 18 19 18H13.5V22.5C13.5 23.05 13.05 23.5 12.5 23.5H11.5C10.95 23.5 10.5 23.05 10.5 22.5V9.5Z"
              fill="#f5f5f7"
            />
          </svg>
          <span>Forma</span>
        </button>

        <nav aria-label="Product categories">
          <ul className="nav-links">
            {CATEGORIES.map((category) => (
              <li key={category}>
                <button
                  type="button"
                  className={`nav-link ${
                    viewMode === 'store' && activeCategory === category ? 'is-active' : ''
                  }`}
                  onClick={() => {
                    onChangeViewMode('store');
                    onSelectCategory(category);
                    if (category !== 'All') {
                      document
                        .getElementById('catalog-lineup')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                  }}
                >
                  {category === 'All' ? 'Store' : category}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="nav-actions">
          <button
            type="button"
            className="icon-btn"
            aria-label={searchOpen ? 'Close search' : 'Search products'}
            onClick={onToggleSearch}
          >
            {searchOpen ? <X size={17} /> : <Search size={17} />}
          </button>

          <button
            type="button"
            className={`nav-pill-btn ${viewMode === 'manager' ? 'is-active' : ''}`}
            onClick={() =>
              onChangeViewMode(viewMode === 'manager' ? 'store' : 'manager')
            }
          >
            <SlidersHorizontal size={13} />
            <span>{viewMode === 'manager' ? 'Back to Store' : 'Manage Catalog'}</span>
          </button>

          <button
            type="button"
            className="icon-btn bag-btn"
            aria-label={`Open shopping bag (${cartCount} items)`}
            onClick={onOpenCart}
          >
            <ShoppingBag size={18} />
            {cartCount > 0 && <span className="bag-badge tabular">{cartCount}</span>}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="nav-search-bar">
          <div className="container nav-search-inner">
            <Search size={16} color="#6e6e73" />
            <input
              type="search"
              className="nav-search-input"
              placeholder="Search FormaBook, FormaPhone, studio audio, accessories..."
              value={searchQuery}
              onChange={(e) => {
                onChangeSearch(e.target.value);
                if (viewMode !== 'store') onChangeViewMode('store');
              }}
              autoFocus
            />
            {searchQuery && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => onChangeSearch('')}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
