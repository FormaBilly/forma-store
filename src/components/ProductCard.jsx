import { useState } from 'react';
import { formatCurrency, formatMonthly, getStockBadge } from '../utils/formatters';

export function ProductCard({ product, onConfigure, onQuickAdd }) {
  const [selectedFinishIdx, setSelectedFinishIdx] = useState(0);
  const finishes = product.finishes?.length
    ? product.finishes
    : [{ name: 'Standard', hex: '#d8d9dd' }];
  const activeFinish = finishes[selectedFinishIdx] || finishes[0];
  const defaultVariant = product.variants?.[0] || { label: 'Standard', priceDelta: 0 };
  const stockInfo = getStockBadge(product.stock);
  const outOfStock = product.stock <= 0;

  return (
    <article className="product-card">
      <div
        className={`product-card-stage ${product.theme === 'dark' ? 'is-dark' : ''}`}
        onClick={() => onConfigure(product, activeFinish)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            onConfigure(product, activeFinish);
          }
        }}
      >
        {product.eyebrow && (
          <span className="product-card-badge">{product.eyebrow}</span>
        )}
        <img src={product.image} alt={product.name} loading="lazy" />
      </div>

      <div className="product-card-body">
        <div className="product-card-meta">
          <span>{product.category}</span>
          <span className={`stock-pill ${stockInfo.tone}`}>{stockInfo.label}</span>
        </div>

        <h3
          className="product-card-title"
          onClick={() => onConfigure(product, activeFinish)}
        >
          {product.name}
        </h3>

        <p className="product-card-tagline">{product.tagline}</p>

        <div className="swatch-row" aria-label="Available finishes">
          {finishes.map((finish, idx) => (
            <button
              key={finish.name}
              type="button"
              className={`swatch-dot ${idx === selectedFinishIdx ? 'is-selected' : ''}`}
              style={{ backgroundColor: finish.hex }}
              title={finish.name}
              aria-label={`Select ${finish.name}`}
              onClick={() => setSelectedFinishIdx(idx)}
            />
          ))}
          <span className="swatch-name">{activeFinish.name}</span>
        </div>

        <div className="product-card-footer">
          <div className="price-block">
            <span className="price-main tabular">{formatCurrency(product.price)}</span>
            <span className="price-monthly tabular">
              {formatMonthly(product.price)}
            </span>
          </div>

          <div className="card-actions">
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onConfigure(product, activeFinish)}
            >
              Buy
            </button>
            <button
              type="button"
              className="btn btn-primary btn-sm"
              disabled={outOfStock}
              onClick={() =>
                onQuickAdd(product, activeFinish.name, defaultVariant)
              }
            >
              {outOfStock ? 'Sold Out' : 'Add'}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
