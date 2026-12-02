# Stockly — Product Management Dashboard

A modern, responsive SaaS Product Management Dashboard built with **React.js**, **Vite**, **Tailwind CSS v4**, and **Lucide React**. Designed for clean inventory and catalog management with full client-side CRUD operations, real-time search/filtering/sorting, dynamic summary metrics, and LocalStorage persistence.

## Project Overview

**Stockly** enables administrators to manage a product catalog through an intuitive enterprise interface. Every change—adding, editing, or deleting products—updates summary metrics immediately and persists across browser refreshes via `localStorage`.

## Technologies Used

- **React.js (v19)** — Functional components and Hooks (`useState`, `useEffect`, `useMemo`, `useRef`)
- **Vite** — Fast development server and production bundler
- **JavaScript (ES6+)** — Clean, readable application logic without TypeScript
- **Tailwind CSS v4** — Utility-first styling with `@tailwindcss/vite`
- **Lucide React** — Consistent vector iconography
- **Browser LocalStorage** — Client-side data persistence

## Installation Instructions

1. Clone the repository:

   ```bash
   git clone <repository-url>
   cd product-management
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

## Development Server & Production Build

Start the local development server:

```bash
npm run dev
```

Run ESLint checks:

```bash
npm run lint
```

Create a production build (ready for Vercel deployment):

```bash
npm run build
```

Preview the production build locally:

```bash
npm run preview
```

## Project Structure

```text
product-management/
├── index.html
├── package.json
├── vite.config.js
└── src/
    ├── components/
    │   ├── BulkActionsBar.jsx      # Multi-select toolbar (duplicate, status update, bulk delete)
    │   ├── DeleteConfirmModal.jsx  # Single & bulk delete confirmation dialog
    │   ├── EmptyState.jsx          # Empty catalog & no-search-results states
    │   ├── Header.jsx              # Top bar with breadcrumbs, quick search, stock alerts & Add CTA
    │   ├── Pagination.jsx          # Page size selector (5/10), page info & Prev/Next controls
    │   ├── ProductForm.jsx         # Reusable Add/Edit modal form with validation
    │   ├── ProductTable.jsx        # Desktop table + responsive mobile cards with checkboxes
    │   ├── SearchFilter.jsx        # Search, category, min/max price & price sorting controls
    │   ├── Sidebar.jsx             # Collapsible desktop sidebar & mobile navigation drawer
    │   └── SummaryCards.jsx        # Dynamic Total, Active, and Out of Stock KPI cards
    ├── data/
    │   └── initialProducts.js      # Initial catalog seed data, categories & statuses
    ├── hooks/
    │   └── useProducts.js          # Custom hook managing CRUD state & LocalStorage sync
    ├── App.jsx                     # Main dashboard layout & state orchestration
    ├── index.css                   # Tailwind CSS v4 entry & base typography
    └── main.jsx                    # React application entry point
```

## Main Functionality

- **Dynamic Summary Cards**: Automatically computes **Total Products**, **Active Products**, and **Out of Stock** (quantity equal to `0`) counts whenever products change.
- **Product Listing**: Displays product name, category badge, formatted price, stock quantity (highlighting out-of-stock items), status badge (`Active` / `Inactive`), and row actions on desktop, switching to stacked cards on mobile screens.
- **Reusable Add / Edit Form**: Single `ProductForm` component handling both creation and editing with field-level validation (non-empty name, non-negative price, non-negative integer stock, valid category and status).
- **Delete Confirmation**: Modal dialog supporting both single-product deletion and bulk deletion with selected item preview.
- **Advanced Search, Filter & Sort**: Case-insensitive search by product name, category filtering (`All Categories`, `Electronics`, `Furniture`, `Accessories`, `Other`), minimum and maximum price range inputs, and price sorting (`Default`, `Price: Low to High`, `Price: High to Low`) working together with a `Clear Filters` button.
- **Multi-Select & Bulk Actions**: Per-row and Select All (per-page) checkboxes with multi-page selection support, **Duplicate** (preserving original details with unique IDs), **Set Active / Set Inactive** bulk status updates, and **Bulk Delete** with confirmation.
- **Pagination**: Configurable 5 or 10 products per page, Previous/Next controls, current/total page indicator, filtered product count, automatic reset to page 1 on filter changes, and page clamping on deletion.
- **LocalStorage Persistence**: Loads saved products from `localStorage` on startup, falling back to `initialProducts` only when no saved key exists, and saves updates automatically.
- **Responsive Navigation & Feedback**: Collapsible desktop sidebar, mobile slide-over drawer, keyboard shortcut (`Ctrl+K` / `Cmd+K`) for search focus, stock alert notifications for zero-stock items, and action toast feedback.

## Vercel Deployment

The project is configured for zero-config deployment on Vercel:

- **Framework Preset**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
