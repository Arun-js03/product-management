import { ArrowUpDown, Filter, RotateCcw, Search, X } from "lucide-react";
import { PRODUCT_CATEGORIES } from "../data/initialProducts";

export default function SearchFilter({
  searchQuery,
  onSearchChange,
  selectedCategory,
  onCategoryChange,
  minPrice,
  onMinPriceChange,
  maxPrice,
  onMaxPriceChange,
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
    minPrice.trim() !== "" ||
    maxPrice.trim() !== "" ||
    sortOrder !== "default";

  const hasInvalidPriceRange =
    minPrice.trim() !== "" &&
    maxPrice.trim() !== "" &&
    !Number.isNaN(Number(minPrice)) &&
    !Number.isNaN(Number(maxPrice)) &&
    Number(minPrice) > Number(maxPrice);

  return (
    <div className="rounded-xl border border-[#E2E8F0] bg-white p-4 shadow-xs">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-2 xl:grid-cols-12">
        <div className="relative md:col-span-2 xl:col-span-4">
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

        {/* Category Filterr */}
        <div className="relative xl:col-span-2">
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
            className="w-full appearance-none rounded-lg border border-[#E2E8F0] bg-white py-2 pl-9 pr-8 text-sm font-medium text-[#0F172A] transition-colors hover:border-slate-300 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
          >
            <option value="All">All Categories</option>
            {PRODUCT_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-2 xl:col-span-3">
          <div>
            <label htmlFor="min-price-filter" className="sr-only">
              Minimum Price
            </label>
            <input
              id="min-price-filter"
              type="number"
              min="0"
              step="any"
              value={minPrice}
              onChange={(e) => onMinPriceChange(e.target.value)}
              placeholder="Min price"
              aria-label="Minimum price"
              className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:outline-none focus:ring-2 ${
                hasInvalidPriceRange
                  ? "border-amber-400 focus:border-amber-500 focus:ring-amber-500/20"
                  : "border-[#E2E8F0] hover:border-slate-300 focus:border-[#4F46E5] focus:ring-[#4F46E5]/20"
              }`}
            />
          </div>
          <div>
            <label htmlFor="max-price-filter" className="sr-only">
              Maximum Price
            </label>
            <input
              id="max-price-filter"
              type="number"
              min="0"
              step="any"
              value={maxPrice}
              onChange={(e) => onMaxPriceChange(e.target.value)}
              placeholder="Max price"
              aria-label="Maximum price"
              className={`w-full rounded-lg border bg-white px-3 py-2 text-sm text-[#0F172A] placeholder:text-[#64748B] transition-colors focus:outline-none focus:ring-2 ${
                hasInvalidPriceRange
                  ? "border-amber-400 focus:border-amber-500 focus:ring-amber-500/20"
                  : "border-[#E2E8F0] hover:border-slate-300 focus:border-[#4F46E5] focus:ring-[#4F46E5]/20"
              }`}
            />
          </div>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row xl:col-span-3">
          <div className="relative flex-1">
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
              className="w-full appearance-none rounded-lg border border-[#E2E8F0] bg-white py-2 pl-9 pr-8 text-sm font-medium text-[#0F172A] transition-colors hover:border-slate-300 focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-[#4F46E5]/20"
            >
              <option value="default">Default</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
            </select>
          </div>

          <button
            type="button"
            onClick={onResetFilters}
            disabled={!hasActiveFilters}
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <RotateCcw
              className="h-3.5 w-3.5 text-[#64748B]"
              aria-hidden="true"
            />
            <span>Clear Filters</span>
          </button>
        </div>
      </div>

      <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[#E2E8F0] pt-3 text-xs text-[#64748B]">
        <span>
          Showing{" "}
          <strong className="font-semibold text-[#0F172A]">
            {filteredCount}
          </strong>{" "}
          of{" "}
          <strong className="font-semibold text-[#0F172A]">{totalCount}</strong>{" "}
          {totalCount === 1 ? "product" : "products"}
        </span>

        <div className="flex items-center gap-3">
          {hasInvalidPriceRange && (
            <span className="font-medium text-amber-600">
              Min price exceeds max price
            </span>
          )}
          {hasActiveFilters && (
            <span className="font-medium text-[#4F46E5]">Filters active</span>
          )}
        </div>
      </div>
    </div>
  );
}
