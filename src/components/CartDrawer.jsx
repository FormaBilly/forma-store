import { useState } from 'react';
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { formatCurrency } from '../utils/formatters';

export function CartDrawer({
  isOpen,
  onClose,
  cart,
  catalog,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
  onCompleteOrder,
}) {
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [receipt, setReceipt] = useState(null);

  if (!isOpen) return null;

  const subtotal = cart.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  );
  const tax = Math.round(subtotal * 0.08 * 100) / 100;
  const total = subtotal + tax;

  const getAvailableStock = (productId) => {
    const found = catalog.find((p) => p.id === productId);
    return found ? found.stock : 0;
  };

  const handleCheckout = (e) => {
    e.preventDefault();
    if (cart.length === 0) return;
    const order = onCompleteOrder({
      customerName: customerName.trim() || 'Guest Customer',
      customerEmail: customerEmail.trim() || 'guest@example.com',
      subtotal,
      tax,
      total,
    });
    setReceipt(order);
    setCustomerName('');
    setCustomerEmail('');
  };

  return (
    <div
      className="drawer-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          setReceipt(null);
          onClose();
        }
      }}
    >
      <aside className="drawer-panel">
        <div className="drawer-header">
          <h2>Bag</h2>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {cart.length > 0 && !receipt && (
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={onClearCart}
              >
                Clear
              </button>
            )}
            <button
              type="button"
              className="icon-btn"
              aria-label="Close bag"
              onClick={() => {
                setReceipt(null);
                onClose();
              }}
            >
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="drawer-body">
          {receipt ? (
            <div style={{ textAlign: 'center', padding: '28px 10px' }}>
              <CheckCircle2
                size={44}
                color="var(--accent-green)"
                style={{ margin: '0 auto 14px' }}
              />
              <h3 style={{ margin: '0 0 6px', fontSize: 22 }}>Order Confirmed</h3>
              <p style={{ margin: '0 0 18px', color: 'var(--ink-secondary)', fontSize: 13.5 }}>
                Order <strong>#{receipt.orderNumber}</strong> for{' '}
                {receipt.customerName} has been placed and inventory updated.
              </p>
              <div
                style={{
                  background: 'var(--bg-page)',
                  borderRadius: 14,
                  padding: 16,
                  textAlign: 'left',
                  fontSize: 13,
                  marginBottom: 20,
                }}
              >
                {receipt.items.map((item) => (
                  <div
                    key={item.key}
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      marginBottom: 8,
                    }}
                  >
                    <span>
                      {item.quantity}x {item.name} ({item.finish})
                    </span>
                    <strong className="tabular">
                      {formatCurrency(item.unitPrice * item.quantity)}
                    </strong>
                  </div>
                ))}
                <div
                  style={{
                    borderTop: '1px solid var(--border-hairline)',
                    paddingTop: 8,
                    marginTop: 8,
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontWeight: 600,
                  }}
                >
                  <span>Total paid</span>
                  <span className="tabular">{formatCurrency(receipt.total)}</span>
                </div>
              </div>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setReceipt(null);
                  onClose();
                }}
              >
                Continue Shopping
              </button>
            </div>
          ) : cart.length === 0 ? (
            <div style={{ textAlign: 'center', padding: '64px 16px' }}>
              <ShoppingBag
                size={36}
                color="var(--ink-tertiary)"
                style={{ margin: '0 auto 12px' }}
              />
              <h3 style={{ margin: '0 0 6px', fontSize: 18 }}>Your bag is empty.</h3>
              <p style={{ margin: '0 0 20px', color: 'var(--ink-secondary)', fontSize: 13.5 }}>
                Free delivery and free returns on every hardware order.
              </p>
              <button type="button" className="btn btn-primary" onClick={onClose}>
                Browse Products
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const available = getAvailableStock(item.productId);
              return (
                <div key={item.key} className="cart-item">
                  <div
                    className={`cart-item-thumb ${
                      item.theme === 'dark' ? 'is-dark' : ''
                    }`}
                  >
                    <img src={item.image} alt={item.name} />
                  </div>

                  <div className="cart-item-info">
                    <div className="cart-item-top">
                      <span>{item.name}</span>
                      <span className="tabular">
                        {formatCurrency(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                    <div className="cart-item-sub">
                      {item.finish} &middot; {item.variantLabel}
                    </div>

                    <div className="cart-item-controls">
                      <div className="qty-stepper" aria-label="Adjust quantity">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity - 1)
                          }
                        >
                          <Minus size={13} />
                        </button>
                        <span className="tabular">{item.quantity}</span>
                        <button
                          type="button"
                          aria-label="Increase quantity"
                          disabled={item.quantity >= available}
                          onClick={() =>
                            onUpdateQuantity(item.key, item.quantity + 1)
                          }
                        >
                          <Plus size={13} />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="icon-btn"
                        aria-label={`Remove ${item.name}`}
                        onClick={() => onRemoveItem(item.key)}
                      >
                        <Trash2 size={15} color="var(--ink-secondary)" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && !receipt && (
          <form className="drawer-footer" onSubmit={handleCheckout}>
            <div style={{ display: 'grid', gap: 8, marginBottom: 6 }}>
              <input
                type="text"
                className="form-input"
                placeholder="Your name (optional)"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
              />
              <input
                type="email"
                className="form-input"
                placeholder="Receipt email (optional)"
                value={customerEmail}
                onChange={(e) => setCustomerEmail(e.target.value)}
              />
            </div>

            <div className="summary-row">
              <span>Subtotal</span>
              <span className="tabular">{formatCurrency(subtotal)}</span>
            </div>
            <div className="summary-row">
              <span>Shipping</span>
              <span>FREE</span>
            </div>
            <div className="summary-row">
              <span>Estimated tax (8%)</span>
              <span className="tabular">{formatCurrency(tax)}</span>
            </div>
            <div className="summary-row total">
              <span>Total</span>
              <span className="tabular">{formatCurrency(total)}</span>
            </div>

            <button
              type="submit"
              className="btn btn-primary"
              style={{ width: '100%', marginTop: 4 }}
            >
              Check Out
            </button>
          </form>
        )}
      </aside>
    </div>
  );
}
