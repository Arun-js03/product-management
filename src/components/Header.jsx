import { useEffect, useRef, useState } from "react";
import { Bell, Menu, Plus, Search } from "lucide-react";

export default function Header({
  onOpenMobileMenu,
  onAddProduct,
  onFocusSearch,
  outOfStockProducts,
}) {
  const [showNotifications, setShowNotifications] = useState(false);
  const notificationRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        notificationRef.current &&
        !notificationRef.current.contains(event.target)
      ) {
        setShowNotifications(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const outOfStockCount = outOfStockProducts.length;

  return (
    <header className="sticky top-0 z-30 border-b border-[#E2E8F0] bg-white/95 backdrop-blur-xs">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3 min-w-0">
          <button
            type="button"
            onClick={onOpenMobileMenu}
            aria-label="Open navigation menu"
            className="inline-flex items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] lg:hidden"
          >
            <Menu className="h-5 w-5" aria-hidden="true" />
          </button>

          <div className="min-w-0">
            <nav
              aria-label="Breadcrumb"
              className="flex items-center gap-1.5 text-xs font-medium text-[#64748B]"
            >
              <span>Dashboard</span>
              <span aria-hidden="true">/</span>
              <span className="text-[#4F46E5]">Products</span>
            </nav>
            <h1 className="truncate text-lg font-semibold tracking-tight text-[#0F172A] sm:text-xl">
              Product Management
            </h1>
          </div>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            type="button"
            onClick={onFocusSearch}
            aria-label="Focus product search"
            className="hidden md:flex items-center gap-2.5 rounded-lg border border-[#E2E8F0] bg-[#F8FAFC] px-3 py-2 text-sm text-[#64748B] transition-colors hover:border-slate-300 hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <Search className="h-4 w-4 text-[#64748B]" aria-hidden="true" />
            <span>Quick search...</span>
            <kbd className="rounded border border-[#E2E8F0] bg-white px-1.5 py-0.5 text-[11px] font-medium text-[#64748B]">
              Ctrl K
            </kbd>
          </button>

          <div className="relative" ref={notificationRef}>
            <button
              type="button"
              onClick={() => setShowNotifications((prev) => !prev)}
              aria-label="View stock notifications"
              aria-expanded={showNotifications}
              className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <Bell className="h-4 w-4" aria-hidden="true" />
              {outOfStockCount > 0 && (
                <span
                  aria-label={`${outOfStockCount} out of stock alert`}
                  className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-[#DC2626]"
                />
              )}
            </button>

            {showNotifications && (
              <div className="absolute right-0 mt-2 w-72 rounded-xl border border-[#E2E8F0] bg-white p-3 shadow-lg">
                <div className="flex items-center justify-between border-b border-[#E2E8F0] pb-2">
                  <span className="text-xs font-semibold uppercase tracking-wider text-[#0F172A]">
                    Stock Alerts
                  </span>
                  <span className="rounded-full bg-[#F8FAFC] px-2 py-0.5 text-xs font-medium text-[#64748B]">
                    {outOfStockCount}
                  </span>
                </div>
                <div className="mt-2 max-h-56 overflow-y-auto">
                  {outOfStockCount === 0 ? (
                    <p className="py-3 text-center text-xs text-[#64748B]">
                      All products are currently in stock.
                    </p>
                  ) : (
                    <ul className="space-y-2">
                      {outOfStockProducts.map((item) => (
                        <li
                          key={item.id}
                          className="rounded-lg bg-red-50/70 px-2.5 py-2 text-xs"
                        >
                          <p className="font-medium text-[#0F172A]">
                            {item.name}
                          </p>
                          <p className="text-[#DC2626]">
                            Out of stock (0 units remaining)
                          </p>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}
          </div>

          <div
            className="hidden sm:flex items-center gap-2 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5"
            title="Admin User"
          >
            <div className="flex h-6 w-6 items-center justify-center rounded-full bg-[#4F46E5] text-xs font-semibold text-white">
              A
            </div>
            <span className="hidden xl:inline text-xs font-medium text-[#0F172A]">
              Admin
            </span>
          </div>

          <button
            type="button"
            onClick={onAddProduct}
            className="inline-flex items-center gap-2 rounded-lg bg-[#4F46E5] px-3.5 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-indigo-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] focus-visible:ring-offset-2"
          >
            <Plus className="h-4 w-4" aria-hidden="true" />
            <span>Add Product</span>
          </button>
        </div>
      </div>
    </header>
  );
}
