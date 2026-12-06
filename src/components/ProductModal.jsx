import { useState } from 'react';
import { Edit3, ShieldCheck, Truck, X } from 'lucide-react';
import { formatCurrency, formatMonthly, getStockBadge } from '../utils/formatters';

export function ProductModal({
  product,
  initialFinish,
  onClose,
  onAddToCart,
  onEditProduct,
}) {
  const finishes = product.finishes?.length
    ? product.finishes
    : [{ name: 'Standard', hex: '#d8d9dd' }];
  const variants = product.variants?.length
    ? product.variants
    : [{ label: 'Standard', priceDelta: 0 }];

  const [selectedFinish, setSelectedFinish] = useState(
    initialFinish || finishes[0]
  );
  const [selectedVariantIdx, setSelectedVariantIdx] = useState(0);

  const activeVariant = variants[selectedVariantIdx] || variants[0];
  const totalPrice = product.price + (activeVariant.priceDelta || 0);
  const stockInfo = getStockBadge(product.stock);
  const outOfStock = product.stock <= 0;

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={`Configure ${product.name}`}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card">
        <button
          type="button"
          className="modal-close"
          aria-label="Close product dialog"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <div className="product-modal-grid">
          <div
            className={`product-modal-media ${
              product.theme === 'dark' ? 'is-dark' : ''
            }`}
          >
            <img src={product.image} alt={product.name} />
          </div>

          <div className="product-modal-details">
            <div>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                  marginBottom: 6,
                }}
              >
                {product.eyebrow && (
                  <span
                    style={{
                      fontSize: 11,
                      fontWeight: 600,
                      letterSpacing: '0.04em',
                      color: 'var(--accent-eyebrow)',
                    }}
                  >
                    {product.eyebrow}
                  </span>
                )}
                <span className={`stock-pill ${stockInfo.tone}`}>
                  {stockInfo.label}
                </span>
              </div>

              <h2
                style={{
                  margin: '0 0 6px',
                  fontSize: 28,
                  fontWeight: 600,
                  letterSpacing: '-0.02em',
                }}
              >
                {product.name}
              </h2>
              <p
                style={{
                  margin: 0,
                  fontSize: 14.5,
                  color: 'var(--ink-secondary)',
                  lineHeight: 1.5,
                }}
              >
                {product.description || product.tagline}
              </p>
            </div>

            <div>
              <span className="config-group-label">
                Finish — {selectedFinish.name}
              </span>
              <div className="swatch-row">
                {finishes.map((finish) => (
                  <button
                    key={finish.name}
                    type="button"
                    className={`swatch-dot ${
                      selectedFinish.name === finish.name ? 'is-selected' : ''
                    }`}
                    style={{
                      backgroundColor: finish.hex,
                      width: 24,
                      height: 24,
                    }}
                    title={finish.name}
                    aria-label={finish.name}
                    onClick={() => setSelectedFinish(finish)}
                  />
                ))}
              </div>
            </div>

            <div>
              <span className="config-group-label">Configuration</span>
              <div className="variant-grid">
                {variants.map((variant, idx) => (
                  <button
                    key={variant.label}
                    type="button"
                    className={`variant-option ${
                      idx === selectedVariantIdx ? 'is-selected' : ''
                    }`}
                    onClick={() => setSelectedVariantIdx(idx)}
                  >
                    <span className="variant-option-label">{variant.label}</span>
                    <span className="variant-option-delta tabular">
                      {variant.priceDelta > 0
                        ? `+${formatCurrency(variant.priceDelta)}`
                        : 'Included'}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div
              style={{
                paddingTop: 14,
                borderTop: '1px solid var(--border-hairline)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
              }}
            >
              <div>
                <div className="tabular" style={{ fontSize: 22, fontWeight: 600 }}>
                  {formatCurrency(totalPrice)}
                </div>
                <div
                  className="tabular"
                  style={{ fontSize: 12, color: 'var(--ink-secondary)' }}
                >
                  Or {formatMonthly(totalPrice)} for 12 mo. at 0% APR
                </div>
              </div>

              <button
                type="button"
                className="btn btn-primary"
                disabled={outOfStock}
                onClick={() => {
                  onAddToCart(product, selectedFinish.name, activeVariant);
                  onClose();
                }}
              >
                {outOfStock ? 'Currently Unavailable' : 'Add to Bag'}
              </button>
            </div>

            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 12,
                flexWrap: 'wrap',
                fontSize: 12,
                color: 'var(--ink-secondary)',
              }}
            >
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <Truck size={14} /> Free two-day delivery
              </span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                <ShieldCheck size={14} /> 14-day studio returns
              </span>
              <button
                type="button"
                className="specialist-action"
                style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}
                onClick={() => {
                  onClose();
                  onEditProduct(product);
                }}
              >
                <Edit3 size={13} /> Edit SKU
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
