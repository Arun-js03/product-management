import { useEffect, useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Info, X } from "lucide-react";
import BulkActionsBar from "./components/BulkActionsBar";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import EmptyState from "./components/EmptyState";
import Header from "./components/Header";
import Pagination from "./components/Pagination";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import SearchFilter from "./components/SearchFilter";
import Sidebar from "./components/Sidebar";
import SummaryCards from "./components/SummaryCards";
import { useProducts } from "./hooks/useProducts";

function getFilteredProducts(
  products,
  { searchQuery, selectedCategory, minPrice, maxPrice, sortOrder },
) {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const parsedMin =
    minPrice.trim() !== "" && !Number.isNaN(Number(minPrice))
      ? Number(minPrice)
      : null;
  const parsedMax =
    maxPrice.trim() !== "" && !Number.isNaN(Number(maxPrice))
      ? Number(maxPrice)
      : null;

  const filtered = products.filter((product) => {
    const matchesSearch =
      normalizedQuery === "" ||
      product.name.toLowerCase().includes(normalizedQuery);
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const price = Number(product.price);
    const matchesMinPrice = parsedMin === null || price >= parsedMin;
    const matchesMaxPrice = parsedMax === null || price <= parsedMax;

    return (
      matchesSearch && matchesCategory && matchesMinPrice && matchesMaxPrice
    );
  });

  if (sortOrder === "price-asc") {
    return [...filtered].sort((a, b) => a.price - b.price);
  }
  if (sortOrder === "price-desc") {
    return [...filtered].sort((a, b) => b.price - a.price);
  }

  return filtered;
}

export default function App() {
  const {
    products,
    summary,
    addProduct,
    updateProduct,
    deleteProduct,
    bulkDeleteProducts,
    duplicateProducts,
    bulkUpdateStatus,
  } = useProducts();

  const [activeNav, setActiveNav] = useState("products");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [sortOrder, setSortOrder] = useState("default");

  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);
  const [rawSelectedIds, setRawSelectedIds] = useState([]);

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
  const [isBulkDeleteOpen, setIsBulkDeleteOpen] = useState(false);
  const [toast, setToast] = useState(null);

  const searchInputRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (message, type = "success") => {
    if (toastTimerRef.current) {
      clearTimeout(toastTimerRef.current);
    }
    setToast({ message, type });
    toastTimerRef.current = setTimeout(() => {
      setToast(null);
    }, 3200);
  };

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const focusSearchInput = () => {
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "center",
    });
  };

  useEffect(() => {
    const handleGlobalKeyDown = (event) => {
      if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        focusSearchInput();
      }
    };

    document.addEventListener("keydown", handleGlobalKeyDown);
    return () => document.removeEventListener("keydown", handleGlobalKeyDown);
  }, []);

  const outOfStockProducts = useMemo(
    () => products.filter((product) => Number(product.stock) === 0),
    [products],
  );

  const filteredProducts = useMemo(
    () =>
      getFilteredProducts(products, {
        searchQuery,
        selectedCategory,
        minPrice,
        maxPrice,
        sortOrder,
      }),
    [products, searchQuery, selectedCategory, minPrice, maxPrice, sortOrder],
  );

  const filteredIdSet = useMemo(
    () => new Set(filteredProducts.map((product) => product.id)),
    [filteredProducts],
  );

  // Derive valid selection so deleted or filtered-out items never linger
  const selectedIds = useMemo(
    () => rawSelectedIds.filter((id) => filteredIdSet.has(id)),
    [rawSelectedIds, filteredIdSet],
  );

  const selectedIdSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const bulkSelectedProducts = useMemo(
    () => products.filter((product) => selectedIdSet.has(product.id)),
    [products, selectedIdSet],
  );

  const totalPages = Math.max(
    1,
    Math.ceil(filteredProducts.length / itemsPerPage),
  );
  const safeCurrentPage = Math.min(currentPage, totalPages);

  const paginatedProducts = useMemo(() => {
    const startIndex = (safeCurrentPage - 1) * itemsPerPage;
    return filteredProducts.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProducts, safeCurrentPage, itemsPerPage]);

  const updateFilterAndPruneSelection = (nextFilters) => {
    const mergedFilters = {
      searchQuery,
      selectedCategory,
      minPrice,
      maxPrice,
      sortOrder,
      ...nextFilters,
    };
    const nextFilteredIds = new Set(
      getFilteredProducts(products, mergedFilters).map((product) => product.id),
    );
    setRawSelectedIds((prev) => prev.filter((id) => nextFilteredIds.has(id)));
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchQuery(value);
    updateFilterAndPruneSelection({ searchQuery: value });
  };

  const handleCategoryChange = (value) => {
    setSelectedCategory(value);
    updateFilterAndPruneSelection({ selectedCategory: value });
  };

  const handleMinPriceChange = (value) => {
    setMinPrice(value);
    updateFilterAndPruneSelection({ minPrice: value });
  };

  const handleMaxPriceChange = (value) => {
    setMaxPrice(value);
    updateFilterAndPruneSelection({ maxPrice: value });
  };

  const handleSortChange = (value) => {
    setSortOrder(value);
    setCurrentPage(1);
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setMinPrice("");
    setMaxPrice("");
    setSortOrder("default");
    setRawSelectedIds([]);
    setCurrentPage(1);
  };

  const handleItemsPerPageChange = (value) => {
    setItemsPerPage(value);
    setCurrentPage(1);
  };

  const handleSelectNav = (item) => {
    if (item.presentational) {
      showToast(
        `${item.label} is a preview section in this dashboard.`,
        "info",
      );
      return;
    }
    setActiveNav(item.id);
  };

  const handleOpenAddForm = () => {
    setEditingProduct(null);
    setIsFormOpen(true);
  };

  const handleOpenEditForm = (product) => {
    setEditingProduct(product);
    setIsFormOpen(true);
  };

  const handleCloseForm = () => {
    setIsFormOpen(false);
    setEditingProduct(null);
  };

  const handleFormSubmit = (formData) => {
    if (editingProduct) {
      updateProduct(editingProduct.id, formData);
      showToast(`Updated "${formData.name.trim()}".`);
    } else {
      addProduct(formData);
      setCurrentPage(1);
      showToast(`Added "${formData.name.trim()}" to catalog.`);
    }
    handleCloseForm();
  };

  const handleToggleSelect = (id) => {
    setRawSelectedIds((prev) => {
      const cleanPrev = prev.filter((itemId) => filteredIdSet.has(itemId));
      return cleanPrev.includes(id)
        ? cleanPrev.filter((itemId) => itemId !== id)
        : [...cleanPrev, id];
    });
  };

  const handleToggleSelectAllOnPage = () => {
    const pageIds = paginatedProducts.map((product) => product.id);
    if (pageIds.length === 0) return;

    const allPageSelected = pageIds.every((id) => selectedIdSet.has(id));
    setRawSelectedIds((prev) => {
      const cleanPrev = prev.filter((id) => filteredIdSet.has(id));
      if (allPageSelected) {
        const pageIdSet = new Set(pageIds);
        return cleanPrev.filter((id) => !pageIdSet.has(id));
      }
      const nextSet = new Set(cleanPrev);
      pageIds.forEach((id) => nextSet.add(id));
      return Array.from(nextSet);
    });
  };

  const handleSelectAllFiltered = () => {
    setRawSelectedIds(filteredProducts.map((product) => product.id));
  };

  const handleClearSelection = () => {
    setRawSelectedIds([]);
  };

  const handleDuplicateSelected = () => {
    if (selectedIds.length === 0) return;
    const count = duplicateProducts(selectedIds);
    setRawSelectedIds([]);
    if (sortOrder === "default") {
      setCurrentPage(1);
    }
    showToast(`Duplicated ${count} ${count === 1 ? "product" : "products"}.`);
  };

  const handleBulkStatusUpdate = (status) => {
    if (selectedIds.length === 0) return;
    const count = selectedIds.length;
    bulkUpdateStatus(selectedIds, status);
    setRawSelectedIds([]);
    showToast(
      `Updated ${count} ${count === 1 ? "product" : "products"} to ${status}.`,
    );
  };

  const handleRequestBulkDelete = () => {
    if (selectedIds.length === 0) return;
    setDeletingProduct(null);
    setIsBulkDeleteOpen(true);
  };

  const handleConfirmDelete = (id) => {
    if (isBulkDeleteOpen) {
      const count = selectedIds.length;
      const remainingFilteredCount = Math.max(
        0,
        filteredProducts.length - count,
      );
      const nextTotalPages = Math.max(
        1,
        Math.ceil(remainingFilteredCount / itemsPerPage),
      );
      bulkDeleteProducts(selectedIds);
      setRawSelectedIds([]);
      setIsBulkDeleteOpen(false);
      setCurrentPage((prev) => Math.min(prev, nextTotalPages));
      showToast(
        `Deleted ${count} selected ${count === 1 ? "product" : "products"}.`,
      );
      return;
    }

    const targetName = deletingProduct?.name;
    const isTargetVisible = filteredIdSet.has(id);
    const remainingFilteredCount = isTargetVisible
      ? Math.max(0, filteredProducts.length - 1)
      : filteredProducts.length;
    const nextTotalPages = Math.max(
      1,
      Math.ceil(remainingFilteredCount / itemsPerPage),
    );

    deleteProduct(id);
    setRawSelectedIds((prev) => prev.filter((itemId) => itemId !== id));
    setDeletingProduct(null);
    setCurrentPage((prev) => Math.min(prev, nextTotalPages));
    showToast(targetName ? `Deleted "${targetName}".` : "Product deleted.");
  };

  const handleCancelDelete = () => {
    setDeletingProduct(null);
    setIsBulkDeleteOpen(false);
  };

  return (
    <div className="flex min-h-screen bg-[#F8FAFC] text-[#0F172A]">
      <Sidebar
        activeNav={activeNav}
        onSelectNav={handleSelectNav}
        isCollapsed={isSidebarCollapsed}
        onToggleCollapse={() => setIsSidebarCollapsed((prev) => !prev)}
        isMobileOpen={isMobileMenuOpen}
        onCloseMobile={() => setIsMobileMenuOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        <Header
          onOpenMobileMenu={() => setIsMobileMenuOpen(true)}
          onAddProduct={handleOpenAddForm}
          onFocusSearch={focusSearchInput}
          outOfStockProducts={outOfStockProducts}
        />

        <main className="mx-auto w-full max-w-7xl flex-1 space-y-6 px-4 py-6 sm:px-6 lg:px-8">
          <SummaryCards summary={summary} />

          <section aria-label="Product catalog" className="space-y-4">
            <SearchFilter
              searchQuery={searchQuery}
              onSearchChange={handleSearchChange}
              selectedCategory={selectedCategory}
              onCategoryChange={handleCategoryChange}
              minPrice={minPrice}
              onMinPriceChange={handleMinPriceChange}
              maxPrice={maxPrice}
              onMaxPriceChange={handleMaxPriceChange}
              sortOrder={sortOrder}
              onSortChange={handleSortChange}
              onResetFilters={handleResetFilters}
              totalCount={products.length}
              filteredCount={filteredProducts.length}
              searchInputRef={searchInputRef}
            />

            {products.length > 0 && (
              <BulkActionsBar
                selectedCount={selectedIds.length}
                totalFilteredCount={filteredProducts.length}
                onClearSelection={handleClearSelection}
                onSelectAllFiltered={handleSelectAllFiltered}
                onDuplicate={handleDuplicateSelected}
                onSetActive={() => handleBulkStatusUpdate("Active")}
                onSetInactive={() => handleBulkStatusUpdate("Inactive")}
                onBulkDelete={handleRequestBulkDelete}
              />
            )}

            {products.length === 0 ? (
              <EmptyState
                variant="no-products"
                onAddProduct={handleOpenAddForm}
              />
            ) : filteredProducts.length === 0 ? (
              <EmptyState
                variant="no-results"
                onResetFilters={handleResetFilters}
              />
            ) : (
              <>
                <ProductTable
                  products={paginatedProducts}
                  selectedIds={selectedIds}
                  onToggleSelect={handleToggleSelect}
                  onToggleSelectAllOnPage={handleToggleSelectAllOnPage}
                  onEdit={handleOpenEditForm}
                  onDelete={(product) => {
                    setIsBulkDeleteOpen(false);
                    setDeletingProduct(product);
                  }}
                />

                <Pagination
                  currentPage={safeCurrentPage}
                  totalPages={totalPages}
                  itemsPerPage={itemsPerPage}
                  totalFilteredCount={filteredProducts.length}
                  onPageChange={setCurrentPage}
                  onItemsPerPageChange={handleItemsPerPageChange}
                />
              </>
            )}
          </section>
        </main>
      </div>

      {/* Add / Edit Reusable Product Modal */}
      {isFormOpen && (
        <ProductForm
          key={editingProduct ? editingProduct.id : "new"}
          isOpen={isFormOpen}
          onClose={handleCloseForm}
          onSubmit={handleFormSubmit}
          editingProduct={editingProduct}
        />
      )}

      {/* Single & Bulk Delete Confirmation Modal */}
      <DeleteConfirmModal
        product={deletingProduct}
        bulkProducts={isBulkDeleteOpen ? bulkSelectedProducts : []}
        onCancel={handleCancelDelete}
        onConfirm={handleConfirmDelete}
      />

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] shadow-lg"
        >
          {toast.type === "error" ? (
            <AlertCircle
              className="h-4 w-4 shrink-0 text-[#DC2626]"
              aria-hidden="true"
            />
          ) : toast.type === "info" ? (
            <Info
              className="h-4 w-4 shrink-0 text-[#4F46E5]"
              aria-hidden="true"
            />
          ) : (
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[#16A34A]"
              aria-hidden="true"
            />
          )}
          <span>{toast.message}</span>
          <button
            type="button"
            onClick={() => setToast(null)}
            aria-label="Dismiss notification"
            className="ml-1 rounded p-0.5 text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      )}
    </div>
  );
}
