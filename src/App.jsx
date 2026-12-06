import { useEffect, useMemo, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroHeader } from './components/HeroHeader';
import { CategoryStrip } from './components/CategoryStrip';
import { LatestShelf } from './components/LatestShelf';
import { ProductGrid } from './components/ProductGrid';
import { ValueStrip } from './components/ValueStrip';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { CatalogManager } from './components/CatalogManager';
import { ProductFormModal } from './components/ProductFormModal';
import {
  loadCart,
  loadCatalog,
  loadOrders,
  resetCatalogStorage,
  saveCart,
  saveCatalog,
  saveOrders,
} from './utils/storage';

export default function App() {
  const [catalog, setCatalog] = useState(loadCatalog);
  const [cart, setCart] = useState(loadCart);
  const [orders, setOrders] = useState(loadOrders);

  const [viewMode, setViewMode] = useState('store');
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [activeProductModal, setActiveProductModal] = useState(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [formModalState, setFormModalState] = useState({
    open: false,
    product: null,
  });

  const [toast, setToast] = useState(null);

  useEffect(() => {
    saveCatalog(catalog);
  }, [catalog]);

  useEffect(() => {
    saveCart(cart);
  }, [cart]);

  useEffect(() => {
    saveOrders(orders);
  }, [orders]);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 4200);
    return () => clearTimeout(timer);
  }, [toast]);

  const showToast = (message, undoAction = null) => {
    setToast({ message, undoAction });
  };

  // Filtered & sorted catalog for storefront Read view
  const visibleProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const filtered = catalog.filter((item) => {
      const catMatch =
        activeCategory === 'All' || item.category === activeCategory;
      const queryMatch =
        !q ||
        item.name.toLowerCase().includes(q) ||
        item.tagline.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q);
      return catMatch && queryMatch;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'name-asc') {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else {
      sorted.sort((a, b) => Number(b.featured) - Number(a.featured));
    }
    return sorted;
  }, [catalog, activeCategory, searchQuery, sortBy]);

  // Catalog CRUD Handlers
  const handleSaveProduct = (productData, isEditing) => {
    if (isEditing) {
      setCatalog((prev) =>
        prev.map((item) => (item.id === productData.id ? productData : item))
      );
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productData.id
            ? {
                ...item,
                name: productData.name,
                image: productData.image,
                theme: productData.theme,
              }
            : item
        )
      );
      showToast(`Updated ${productData.name}`);
    } else {
      setCatalog((prev) => [productData, ...prev]);
      showToast(`Created ${productData.name}`);
    }
  };

  const handleUpdateStock = (productId, nextStock) => {
    const clamped = Math.max(0, nextStock);
    setCatalog((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, stock: clamped } : item
      )
    );
  };

  const handleToggleFeatured = (productId) => {
    setCatalog((prev) =>
      prev.map((item) =>
        item.id === productId ? { ...item, featured: !item.featured } : item
      )
    );
  };

  const handleDeleteProduct = (product) => {
    const previousCatalog = catalog;
    setCatalog((prev) => prev.filter((item) => item.id !== product.id));
    setCart((prev) => prev.filter((item) => item.productId !== product.id));
    showToast(`Deleted ${product.name}`, () => {
      setCatalog(previousCatalog);
      setToast(null);
    });
  };

  const handleResetDefaults = () => {
    const restored = resetCatalogStorage();
    setCatalog(restored);
    showToast('Restored default store catalog');
  };

  // Shopping Bag CRUD Handlers
  const handleAddToCart = (product, finishName, variant) => {
    if (product.stock <= 0) return;
    const key = `${product.id}__${finishName}__${variant.label}`;
    const unitPrice = product.price + (variant.priceDelta || 0);

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        if (existing.quantity >= product.stock) {
          showToast(`Maximum stock (${product.stock}) reached in bag`);
          return prev;
        }
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          key,
          productId: product.id,
          name: product.name,
          image: product.image,
          theme: product.theme,
          finish: finishName,
          variantLabel: variant.label,
          unitPrice,
          quantity: 1,
        },
      ];
    });

    showToast(`Added ${product.name} to Bag`);
    setCartOpen(true);
  };

  const handleUpdateCartQuantity = (key, nextQty) => {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((item) => item.key !== key));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.key === key ? { ...item, quantity: nextQty } : item
      )
    );
  };

  const handleRemoveCartItem = (key) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
    showToast('Removed item from Bag');
  };

  const handleCompleteOrder = ({ customerName, customerEmail, subtotal, tax, total }) => {
    const order = {
      orderNumber: `FM-${Math.floor(100000 + Math.random() * 900000)}`,
      createdAt: new Date().toISOString(),
      customerName,
      customerEmail,
      items: cart,
      subtotal,
      tax,
      total,
    };

    // Decrement purchased stock from catalog
    setCatalog((prev) =>
      prev.map((product) => {
        const bought = cart
          .filter((item) => item.productId === product.id)
          .reduce((sum, item) => sum + item.quantity, 0);
        if (!bought) return product;
        return { ...product, stock: Math.max(0, product.stock - bought) };
      })
    );

    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return order;
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <Navbar
        activeCategory={activeCategory}
        onSelectCategory={setActiveCategory}
        viewMode={viewMode}
        onChangeViewMode={setViewMode}
        cartCount={cartCount}
        onOpenCart={() => setCartOpen(true)}
        searchOpen={searchOpen}
        onToggleSearch={() => setSearchOpen((prev) => !prev)}
        searchQuery={searchQuery}
        onChangeSearch={setSearchQuery}
      />

      <div className="store-ribbon">
        Get 0% APR financing for 12 months and free two-day delivery.{' '}
        <span>
          {orders.length > 0
            ? `Recent order #${orders[0].orderNumber} confirmed.`
            : 'All catalog CRUD changes save automatically in your browser.'}
        </span>
      </div>

      <main>
        {viewMode === 'manager' ? (
          <CatalogManager
            products={catalog}
            onBackToStore={() => setViewMode('store')}
            onCreateProduct={() =>
              setFormModalState({ open: true, product: null })
            }
            onEditProduct={(product) =>
              setFormModalState({ open: true, product })
            }
            onUpdateStock={handleUpdateStock}
            onToggleFeatured={handleToggleFeatured}
            onDeleteProduct={handleDeleteProduct}
            onResetDefaults={handleResetDefaults}
          />
        ) : (
          <>
            <HeroHeader
              totalProducts={catalog.length}
              onOpenManager={() => setViewMode('manager')}
              onOpenCreateModal={() =>
                setFormModalState({ open: true, product: null })
              }
            />

            <CategoryStrip
              products={catalog}
              activeCategory={activeCategory}
              onSelectCategory={(cat) => {
                setActiveCategory(cat);
                document
                  .getElementById('catalog-lineup')
                  ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
            />

            {!searchQuery && activeCategory === 'All' && (
              <LatestShelf
                products={catalog}
                onSelectProduct={(product) =>
                  setActiveProductModal({ product, finish: null })
                }
              />
            )}

            <ProductGrid
              products={visibleProducts}
              activeCategory={activeCategory}
              onSelectCategory={setActiveCategory}
              sortBy={sortBy}
              onChangeSort={setSortBy}
              searchQuery={searchQuery}
              onClearSearch={() => setSearchQuery('')}
              onConfigure={(product, finish) =>
                setActiveProductModal({ product, finish })
              }
              onQuickAdd={handleAddToCart}
              onOpenCreateModal={() =>
                setFormModalState({ open: true, product: null })
              }
            />

            <ValueStrip />
          </>
        )}
      </main>

      <Footer onOpenManager={() => setViewMode('manager')} />

      {activeProductModal && (
        <ProductModal
          product={activeProductModal.product}
          initialFinish={activeProductModal.finish}
          onClose={() => setActiveProductModal(null)}
          onAddToCart={handleAddToCart}
          onEditProduct={(product) =>
            setFormModalState({ open: true, product })
          }
        />
      )}

      {formModalState.open && (
        <ProductFormModal
          initialProduct={formModalState.product}
          onClose={() => setFormModalState({ open: false, product: null })}
          onSave={handleSaveProduct}
        />
      )}

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        cart={cart}
        catalog={catalog}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={() => {
          setCart([]);
          showToast('Cleared shopping bag');
        }}
        onCompleteOrder={handleCompleteOrder}
      />

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          <span>{toast.message}</span>
          {toast.undoAction && (
            <button
              type="button"
              className="toast-undo"
              onClick={toast.undoAction}
            >
              Undo
            </button>
          )}
        </div>
      )}
    </>
  );
}
