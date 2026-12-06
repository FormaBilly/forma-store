# Forma Store — Minimalist React E-Commerce

A clean, client-side React e-commerce storefront inspired by minimalist industrial hardware retail design. Built with **React 18** and **Vite**, with zero backend dependencies — all product catalog and shopping bag data persists locally in the browser via `localStorage`.

---

## Features & CRUD Coverage

This project implements all four **CRUD (Create, Read, Update, Delete)** operations across both the **Product Catalog Manager** and the **Shopping Bag**:

| Operation | Catalog Manager (`Manage Catalog`) | Storefront & Shopping Bag |
| --- | --- | --- |
| **Create** | Add new hardware SKUs with name, category, price, stock, card theme (`light` / `dark`), custom color finishes, storage tiers, and studio images. | Add configured products (finish + tier) to the Shopping Bag; place simulated orders. |
| **Read** | Browse searchable, category-filtered inventory table with live stock valuation and low-stock indicators. | Browse the “The latest” horizontal product shelf, filter by category, sort by price/name, search, and inspect product details. |
| **Update** | Edit any existing product’s details, toggle featured shelf visibility, or adjust stock inline with `- / +` steppers. | Update item quantities inside the Shopping Bag drawer (stock-aware). |
| **Delete** | Delete products with inline confirmation and an undo toast notification. | Remove individual items or clear the Shopping Bag. |

---

## Tech Stack

- **React 18** (functional components, hooks, memoized filtering/sorting)
- **Vite 5** (fast dev server & production bundler)
- **Lucide React** (minimalist iconography)
- **Vanilla CSS** with custom design tokens (`src/styles/tokens.css` and `src/styles/global.css`)
- **Browser `localStorage`** for persistent client-side state

---

## Project Structure

```text
forma-store/
├── public/
│   ├── favicon.svg
│   └── images/              # Studio hardware product visuals
├── src/
│   ├── components/
│   │   ├── CartDrawer.jsx        # Slide-over shopping bag + simulated checkout
│   │   ├── CatalogManager.jsx    # Full CRUD inventory management studio
│   │   ├── CategoryStrip.jsx     # Quick category tile navigation
│   │   ├── Footer.jsx            # Clean minimal footer
│   │   ├── HeroHeader.jsx        # Asymmetric editorial store header
│   │   ├── LatestShelf.jsx       # Horizontal featured product shelf
│   │   ├── Navbar.jsx            # Translucent top bar + inline search
│   │   ├── ProductCard.jsx       # Interactive finish swatch & quick-add card
│   │   ├── ProductFormModal.jsx  # Create / Update product modal form
│   │   ├── ProductGrid.jsx       # Filterable & sortable storefront grid
│   │   ├── ProductModal.jsx      # Product detail & configuration modal
│   │   └── ValueStrip.jsx        # Store benefits strip
│   ├── data/
│   │   └── initialCatalog.js     # Seed catalog & category metadata
│   ├── styles/
│   │   ├── global.css
│   │   └── tokens.css
│   ├── utils/
│   │   ├── formatters.js         # Currency, monthly pricing & stock helpers
│   │   └── storage.js            # Safe localStorage read/write helpers
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
└── vite.config.js
```

---

## Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or newer) and `npm`

### Installation & Local Development

```bash
# 1. Install dependencies
npm install

# 2. Start the development server
npm run dev

# 3. Build for production
npm run build
```

Then open the local URL printed in your terminal (typically `http://localhost:5173`).

---

## Resetting Demo Data

If you edit or delete products and want to restore the original 8 hardware items, open **Manage Catalog** in the top navigation bar and click **Reset Demo Data**.
