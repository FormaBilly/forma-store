export function Footer({ onOpenManager }) {
  return (
    <footer className="site-footer">
      <div className="container">
        <p className="footer-note">
          Monthly pricing is calculated over 12 equal installments at 0% APR for
          illustration. Forma Store is a client-side React e-commerce application
          with full Create, Read, Update, and Delete (CRUD) catalog and cart
          operations persisted in browser <code>localStorage</code>.
        </p>

        <div className="footer-bottom">
          <span>Copyright &copy; {new Date().getFullYear()} Forma Hardware Inc.</span>
          <div style={{ display: 'flex', gap: 18 }}>
            <button
              type="button"
              className="specialist-action"
              onClick={onOpenManager}
            >
              Catalog Manager (CRUD)
            </button>
            <a
              href="#catalog-lineup"
              style={{ color: 'var(--ink-secondary)' }}
            >
              All Products
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
