import { ArrowUpDown, Filter, RotateCcw, Search, X } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/initialProducts";

export default function SearchFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  sortOrder,
  onSortChange,
  onResetFilters,
  totalCount,
  filteredCount,
  searchInputRef,
}) {
  const hasActiveFilters =
    searchQuery.trim() !== "" ||
    selectedCategory !== "All" ||
    sortOrder !== "default";

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-md">
          <label htmlFor="product-search" className="sr-only">
            Search products by name
          </label>
          <Search
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
            aria-hidden="true"
          />
          <input
            ref={searchInputRef}
            id="product-search"
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search products by name..."
            className="w-full rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] py-2 pl-9 pr-9 text-sm text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:border-[#4F46E5] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded p-0.5 text-[#64748B] transition-colors hover:bg-slate-200/60 hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          )}
        </div>

        {/* Category Filter & Price Sort */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <div className="relative">
            <label htmlFor="category-filter" className="sr-only">
              Filter by category
            </label>
            <Filter
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <select
              id="category-filter"
              value={selectedCategory}
              onChange={(e) => onCategoryChange(e.target.value)}
              className="w-full appearance-none rounded-lg border border-[#E2E8F0] bg-white py-2 pl-9 pr-8 text-sm font-medium text-[#0F172A] transition-colors hover:border-slate-300 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 sm:w-44"
            >
              <option value="All">All Categories</option>
              {PRODUCT_CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="relative">
            <label htmlFor="price-sort" className="sr-only">
              Sort products by price
            </label>
            <ArrowUpDown
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#64748B]"
              aria-hidden="true"
            />
            <select
              id="price-sort"
              value={sortOrder}
              onChange={(e) => onSortChange(e.target.value)}
              className="w-full appearance-none rounded-lg border border-[#E2E8F0] bg-white py-2 pl-9 pr-8 text-sm font-medium text-[#0F172A] transition-colors hover:border-slate-300 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20 sm:w-48"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#64748B] transition-colors hover:bg-slate-100 hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B]">
        <span>
          Showing{" "}
          <strong className="font-semibold text-[#0F172A]">
            {filteredCount}
          </strong>{" "}
          of{" "}
          <strong className="font-semibold text-[#0F172A]">{totalCount}</strong>{" "}
          {totalCount === 1 ? "product" : "products"}
        </span>
        {hasActiveFilters && (
          <span className="text-[#4F46E5] font-medium">Filters active</span>
        )}
      </div>
    </div>
  );
}
