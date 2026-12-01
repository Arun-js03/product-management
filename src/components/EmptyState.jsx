import { PackageOpen, Plus, RotateCcw, SearchX } from "lucide-react";

export default function EmptyState({
  variant = "no-products",
  onAddProduct,
  onResetFilters,
}) {
  const isNoResults = variant === "no-results";

  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-[#E2E8F0] bg-white px-6 py-14 text-center shadow-xs">
      <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F8FAFC] border border-[#E2E8F0] text-[#64748B]">
        {isNoResults ? (
          <SearchX className="h-6 w-6" aria-hidden="true" />
        ) : (
          <PackageOpen className="h-6 w-6" aria-hidden="true" />
        )}
      </div>

      <h3 className="mt-4 text-base font-semibold text-[#0F172A]">
        {isNoResults ? "No matching products found" : "No products in catalog"}
      </h3>
      <p className="mt-1.5 max-w-sm text-sm text-[#64748B]">
        {isNoResults
          ? "No products match your current search or category filter. Try adjusting or clearing your filters."
          : "Your product inventory is empty. Add your first product to start tracking pricing and stock levels."}
      </p>

      <div className="mt-5">
        {isNoResults ? (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] shadow-xs transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <RotateCcw className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            <span>Clear Filters</span>
          </button>
        ) : (
          <button
            type="button"
            onClick={onAddProduct}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Product</span>
          </button>
        )}
      </div>
    </div>
  );
}
