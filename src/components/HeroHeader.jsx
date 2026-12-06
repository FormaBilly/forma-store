import { Layers, PlusCircle } from 'lucide-react';

export function HeroHeader({ totalProducts, onOpenManager, onOpenCreateModal }) {
  return (
    <section className="store-hero">
      <div className="container store-hero-grid">
        <h1 className="store-hero-title">
          <strong>Store.</strong> The best way to buy the products you love.
        </h1>

        <div className="store-hero-aside">
          <div className="specialist-row">
            <div className="specialist-avatar" aria-hidden="true">
              <Layers size={17} />
            </div>
            <div className="specialist-meta">
              <strong>Catalog Studio ({totalProducts} products)</strong>
              <button
                type="button"
                className="specialist-action"
                onClick={onOpenManager}
              >
                Create, edit, or delete items &rsaquo;
              </button>
            </div>
          </div>

          <div className="specialist-row">
            <div className="specialist-avatar" aria-hidden="true">
              <PlusCircle size={17} />
            </div>
            <div className="specialist-meta">
              <strong>Add custom hardware</strong>
              <button
                type="button"
                className="specialist-action"
                onClick={onOpenCreateModal}
              >
                Publish a new SKU &rsaquo;
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
