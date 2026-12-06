import { useState } from 'react';
import { Plus, Trash2, X } from 'lucide-react';
import { CATEGORIES, IMAGE_PRESETS } from '../data/initialCatalog';
import { slugifyId } from '../utils/formatters';

const PRODUCT_CATEGORIES = CATEGORIES.filter((c) => c !== 'All');

export function ProductFormModal({ initialProduct, onClose, onSave }) {
  const isEditing = Boolean(initialProduct);

  const [name, setName] = useState(initialProduct?.name || '');
  const [eyebrow, setEyebrow] = useState(initialProduct?.eyebrow || 'NEW');
  const [category, setCategory] = useState(
    initialProduct?.category || 'Laptops'
  );
  const [price, setPrice] = useState(
    initialProduct ? String(initialProduct.price) : '999'
  );
  const [stock, setStock] = useState(
    initialProduct ? String(initialProduct.stock) : '12'
  );
  const [theme, setTheme] = useState(initialProduct?.theme || 'light');
  const [featured, setFeatured] = useState(
    initialProduct ? Boolean(initialProduct.featured) : true
  );
  const [tagline, setTagline] = useState(initialProduct?.tagline || '');
  const [description, setDescription] = useState(
    initialProduct?.description || ''
  );
  const [image, setImage] = useState(
    initialProduct?.image || IMAGE_PRESETS[0].value
  );
  const [finishes, setFinishes] = useState(
    initialProduct?.finishes?.length
      ? initialProduct.finishes
      : [{ name: 'Silver', hex: '#d8d9dd' }]
  );
  const [variants, setVariants] = useState(
    initialProduct?.variants?.length
      ? initialProduct.variants
      : [{ label: 'Standard', priceDelta: 0 }]
  );
  const [errors, setErrors] = useState({});

  const validate = () => {
    const nextErrors = {};
    if (!name.trim()) nextErrors.name = 'Product name is required.';
    if (!tagline.trim()) nextErrors.tagline = 'Short tagline is required.';
    const numPrice = Number(price);
    if (!Number.isFinite(numPrice) || numPrice <= 0) {
      nextErrors.price = 'Enter a valid price greater than 0.';
    }
    const numStock = Number(stock);
    if (!Number.isInteger(numStock) || numStock < 0) {
      nextErrors.stock = 'Stock must be a whole number (0 or higher).';
    }
    if (!image.trim()) nextErrors.image = 'Provide an image path or URL.';
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const cleanFinishes = finishes
      .filter((f) => f.name.trim())
      .map((f) => ({ name: f.name.trim(), hex: f.hex || '#d8d9dd' }));

    const cleanVariants = variants
      .filter((v) => v.label.trim())
      .map((v) => ({
        label: v.label.trim(),
        priceDelta: Number(v.priceDelta) || 0,
      }));

    const payload = {
      id: initialProduct?.id || slugifyId(name),
      name: name.trim(),
      eyebrow: eyebrow.trim().toUpperCase(),
      category,
      price: Math.round(Number(price) * 100) / 100,
      stock: Number(stock),
      theme,
      featured,
      tagline: tagline.trim(),
      description: description.trim() || tagline.trim(),
      image: image.trim(),
      finishes: cleanFinishes.length
        ? cleanFinishes
        : [{ name: 'Standard', hex: '#d8d9dd' }],
      variants: cleanVariants.length
        ? cleanVariants
        : [{ label: 'Standard', priceDelta: 0 }],
    };

    onSave(payload, isEditing);
    onClose();
  };

  return (
    <div
      className="modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label={isEditing ? 'Edit Product' : 'Create Product'}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="modal-card modal-narrow">
        <button
          type="button"
          className="modal-close"
          aria-label="Close form"
          onClick={onClose}
        >
          <X size={18} />
        </button>

        <h2 style={{ margin: '0 0 6px', fontSize: 22, fontWeight: 600 }}>
          {isEditing ? `Edit ${initialProduct.name}` : 'Create New Product'}
        </h2>
        <p style={{ margin: '0 0 20px', fontSize: 13.5, color: 'var(--ink-secondary)' }}>
          {isEditing
            ? 'Changes immediately update the storefront, shelf, and bag.'
            : 'Publish a new hardware item to the live storefront catalog.'}
        </p>

        <form onSubmit={handleSubmit} className="form-grid">
          <div className="form-field">
            <label htmlFor="prod-name">Product Name</label>
            <input
              id="prod-name"
              className="form-input"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. FormaBook Air 15"
            />
            {errors.name && <span className="form-error">{errors.name}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="prod-category">Category</label>
            <select
              id="prod-category"
              className="form-input"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="prod-price">Base Price ($ USD)</label>
            <input
              id="prod-price"
              type="number"
              min="1"
              step="1"
              className="form-input"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
            />
            {errors.price && <span className="form-error">{errors.price}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="prod-stock">Stock Quantity</label>
            <input
              id="prod-stock"
              type="number"
              min="0"
              step="1"
              className="form-input"
              value={stock}
              onChange={(e) => setStock(e.target.value)}
            />
            {errors.stock && <span className="form-error">{errors.stock}</span>}
          </div>

          <div className="form-field">
            <label htmlFor="prod-eyebrow">Badge / Eyebrow</label>
            <input
              id="prod-eyebrow"
              className="form-input"
              value={eyebrow}
              onChange={(e) => setEyebrow(e.target.value)}
              placeholder="NEW, PRO, STUDIO, or leave blank"
            />
          </div>

          <div className="form-field">
            <label htmlFor="prod-theme">Card Surface</label>
            <select
              id="prod-theme"
              className="form-input"
              value={theme}
              onChange={(e) => setTheme(e.target.value)}
            >
              <option value="light">Light Studio (#ffffff)</option>
              <option value="dark">Dark Obsidian (#000000)</option>
            </select>
          </div>

          <div className="form-field full">
            <label htmlFor="prod-tagline">Tagline</label>
            <input
              id="prod-tagline"
              className="form-input"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Short one-line pitch shown on product cards"
            />
            {errors.tagline && <span className="form-error">{errors.tagline}</span>}
          </div>

          <div className="form-field full">
            <label htmlFor="prod-desc">Full Description</label>
            <textarea
              id="prod-desc"
              className="form-textarea"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Materials, display, battery, and key specs..."
            />
          </div>

          <div className="form-field">
            <label htmlFor="prod-preset">Studio Image Preset</label>
            <select
              id="prod-preset"
              className="form-input"
              value={
                IMAGE_PRESETS.some((p) => p.value === image) ? image : 'custom'
              }
              onChange={(e) => {
                if (e.target.value !== 'custom') setImage(e.target.value);
              }}
            >
              {IMAGE_PRESETS.map((preset) => (
                <option key={preset.value} value={preset.value}>
                  {preset.label}
                </option>
              ))}
              <option value="custom">Custom Image URL</option>
            </select>
          </div>

          <div className="form-field">
            <label htmlFor="prod-img">Image Path / URL</label>
            <input
              id="prod-img"
              className="form-input"
              value={image}
              onChange={(e) => setImage(e.target.value)}
              placeholder="/images/laptop-pro.jpg or https://..."
            />
            {errors.image && <span className="form-error">{errors.image}</span>}
          </div>

          {/* Finishes */}
          <div className="form-field full">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <label>Finishes</label>
              <button
                type="button"
                className="specialist-action"
                onClick={() =>
                  setFinishes([...finishes, { name: 'Graphite', hex: '#4a4b50' }])
                }
              >
                <Plus size={12} style={{ verticalAlign: 'middle' }} /> Add Finish
              </button>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {finishes.map((finish, idx) => (
                <div
                  key={idx}
                  style={{ display: 'flex', gap: 8, alignItems: 'center' }}
                >
                  <input
                    type="color"
                    value={finish.hex}
                    onChange={(e) => {
                      const next = [...finishes];
                      next[idx] = { ...finish, hex: e.target.value };
                      setFinishes(next);
                    }}
                    style={{
                      width: 36,
                      height: 36,
                      border: 'none',
                      background: 'none',
                      padding: 0,
                      cursor: 'pointer',
                    }}
                  />
                  <input
                    className="form-input"
                    value={finish.name}
                    placeholder="Finish name"
                    onChange={(e) => {
                      const next = [...finishes];
                      next[idx] = { ...finish, name: e.target.value };
                      setFinishes(next);
                    }}
                  />
                  {finishes.length > 1 && (
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="Remove finish"
                      onClick={() =>
                        setFinishes(finishes.filter((_, i) => i !== idx))
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Variants */}
          <div className="form-field full">
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}
            >
              <label>Configurations / Storage Tiers</label>
              <button
                type="button"
                className="specialist-action"
                onClick={() =>
                  setVariants([
                    ...variants,
                    { label: '1TB Edition', priceDelta: 200 },
                  ])
                }
              >
                <Plus size={12} style={{ verticalAlign: 'middle' }} /> Add Tier
              </button>
            </div>
            <div style={{ display: 'grid', gap: 8 }}>
              {variants.map((variant, idx) => (
                <div
                  key={idx}
                  style={{ display: 'flex', gap: 8, alignItems: 'center' }}
                >
                  <input
                    className="form-input"
                    value={variant.label}
                    placeholder="e.g. 512GB SSD"
                    onChange={(e) => {
                      const next = [...variants];
                      next[idx] = { ...variant, label: e.target.value };
                      setVariants(next);
                    }}
                  />
                  <input
                    type="number"
                    className="form-input"
                    style={{ maxWidth: 120 }}
                    value={variant.priceDelta}
                    placeholder="+$ Delta"
                    onChange={(e) => {
                      const next = [...variants];
                      next[idx] = {
                        ...variant,
                        priceDelta: Number(e.target.value),
                      };
                      setVariants(next);
                    }}
                  />
                  {variants.length > 1 && (
                    <button
                      type="button"
                      className="icon-btn"
                      aria-label="Remove tier"
                      onClick={() =>
                        setVariants(variants.filter((_, i) => i !== idx))
                      }
                    >
                      <Trash2 size={14} />
                    </button>
                  )}
                </div>
              ))}
            </div>
          </div>

          <div
            className="form-field full"
            style={{ flexDirection: 'row', alignItems: 'center', gap: 10 }}
          >
            <input
              id="prod-featured"
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              style={{ width: 16, height: 16 }}
            />
            <label htmlFor="prod-featured" style={{ margin: 0 }}>
              Feature in “The latest.” horizontal storefront shelf
            </label>
          </div>

          <div
            className="form-field full"
            style={{
              flexDirection: 'row',
              justifyContent: 'flex-end',
              gap: 10,
              marginTop: 8,
            }}
          >
            <button type="button" className="btn btn-secondary" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="btn btn-primary">
              {isEditing ? 'Save Changes' : 'Create Product'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
