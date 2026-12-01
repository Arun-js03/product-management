import { useEffect, useMemo, useRef, useState } from "react";
import { CheckCircle2, Info, X } from "lucide-react";
import DeleteConfirmModal from "./components/DeleteConfirmModal";
import EmptyState from "./components/EmptyState";
import Header from "./components/Header";
import ProductForm from "./components/ProductForm";
import ProductTable from "./components/ProductTable";
import SearchFilter from "./components/SearchFilter";
import Sidebar from "./components/Sidebar";
import SummaryCards from "./components/SummaryCards";
import { useProducts } from "./hooks/useProducts";

export default function App() {
  const { products, summary, addProduct, updateProduct, deleteProduct } =
    useProducts();

  const [activeNav, setActiveNav] = useState("products");
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [sortOrder, setSortOrder] = useState("default");

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);
  const [deletingProduct, setDeletingProduct] = useState(null);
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
    [products]
  );

  const filteredProducts = useMemo(() => {
    const normalizedQuery = searchQuery.trim().toLowerCase();

    const filtered = products.filter((product) => {
      const matchesSearch =
        normalizedQuery === "" ||
        product.name.toLowerCase().includes(normalizedQuery);
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "price-asc") {
      return [...filtered].sort((a, b) => a.price - b.price);
    }
    if (sortOrder === "price-desc") {
      return [...filtered].sort((a, b) => b.price - a.price);
    }

    return filtered;
  }, [products, searchQuery, selectedCategory, sortOrder]);

  const handleSelectNav = (item) => {
    if (item.presentational) {
      showToast(`${item.label} is a preview section in this dashboard.`, "info");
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
      showToast(`Added "${formData.name.trim()}" to catalog.`);
    }
    handleCloseForm();
  };

  const handleConfirmDelete = (id) => {
    const targetName = deletingProduct?.name;
    deleteProduct(id);
    setDeletingProduct(null);
    showToast(targetName ? `Deleted "${targetName}".` : "Product deleted.");
  };

  const handleResetFilters = () => {
    setSearchQuery("");
    setSelectedCategory("All");
    setSortOrder("default");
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
              onSearchChange={setSearchQuery}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              sortOrder={sortOrder}
              onSortChange={setSortOrder}
              onResetFilters={handleResetFilters}
              totalCount={products.length}
              filteredCount={filteredProducts.length}
              searchInputRef={searchInputRef}
            />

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
              <ProductTable
                products={filteredProducts}
                onEdit={handleOpenEditForm}
                onDelete={(product) => setDeletingProduct(product)}
              />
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

      {/* Delete Confirmation Modal */}
      <DeleteConfirmModal
        product={deletingProduct}
        onCancel={() => setDeletingProduct(null)}
        onConfirm={handleConfirmDelete}
      />

      {/* Feedback Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 text-sm font-medium text-[#0F172A] shadow-lg"
        >
          {toast.type === "info" ? (
            <Info className="h-4 w-4 shrink-0 text-[#4F46E5]" aria-hidden="true" />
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
