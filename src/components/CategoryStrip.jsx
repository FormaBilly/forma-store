import { CATEGORIES } from '../data/initialCatalog';

export function CategoryStrip({ products, activeCategory, onSelectCategory }) {
  const getCategoryThumb = (category) => {
    if (category === 'All') {
      return products[0]?.image || '/images/laptop-pro.jpg';
    }
    const match = products.find((item) => item.category === category);
    return match?.image || products[0]?.image || '/images/laptop-pro.jpg';
  };

  return (
    <section className="category-strip-section" aria-label="Browse by category">
      <div className="container">
        <div className="category-strip">
          {CATEGORIES.map((category) => (
            <button
              key={category}
              type="button"
              className={`category-chip ${activeCategory === category ? 'is-active' : ''}`}
              onClick={() => onSelectCategory(category)}
            >
              <div className="category-chip-thumb">
                <img src={getCategoryThumb(category)} alt="" loading="lazy" />
              </div>
              <span className="category-chip-label">{category}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
