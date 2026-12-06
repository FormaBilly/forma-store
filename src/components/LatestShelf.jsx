import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { formatCurrency, formatMonthly } from '../utils/formatters';

export function LatestShelf({ products, onSelectProduct }) {
  const trackRef = useRef(null);
  const featured = products.filter((item) => item.featured);
  const shelfItems = featured.length > 0 ? featured : products.slice(0, 5);

  if (shelfItems.length === 0) return null;

  const scrollByAmount = (direction) => {
    if (!trackRef.current) return;
    trackRef.current.scrollBy({
      left: direction * 388,
      behavior: 'smooth',
    });
  };

  return (
    <section className="shelf-section" aria-label="The latest products">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">
            <strong>The latest.</strong> Take a look at what’s new, right now.
          </h2>
          <div className="shelf-controls">
            <button
              type="button"
              className="shelf-arrow"
              aria-label="Scroll shelf left"
              onClick={() => scrollByAmount(-1)}
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              className="shelf-arrow"
              aria-label="Scroll shelf right"
              onClick={() => scrollByAmount(1)}
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        <div className="shelf-track" ref={trackRef}>
          {shelfItems.map((product) => (
            <button
              key={product.id}
              type="button"
              className={`shelf-card ${product.theme === 'dark' ? 'is-dark' : ''}`}
              onClick={() => onSelectProduct(product)}
            >
              <div>
                {product.eyebrow && (
                  <span className="shelf-card-eyebrow">{product.eyebrow}</span>
                )}
                <h3 className="shelf-card-title">{product.name}</h3>
                <p className="shelf-card-sub tabular">
                  {product.tagline} From {formatCurrency(product.price)} or{' '}
                  {formatMonthly(product.price)}
                </p>
              </div>
              <div className="shelf-card-media">
                <img src={product.image} alt={product.name} loading="lazy" />
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
