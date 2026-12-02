import {
  Boxes,
  ChevronLeft,
  ChevronRight,
  LayoutDashboard,
  Package,
  Settings,
  Warehouse,
  X,
} from "lucide-react";

const NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard",
    icon: LayoutDashboard,
    presentational: false,
  },
  { id: "products", label: "Products", icon: Package, presentational: false },
  {
    id: "inventory",
    label: "Inventory",
    icon: Warehouse,
    presentational: true,
  },
  { id: "settings", label: "Settings", icon: Settings, presentational: true },
];

export default function Sidebar({
  activeNav,
  onSelectNav,
  isCollapsed,
  onToggleCollapse,
  isMobileOpen,
  onCloseMobile,
}) {
  const handleItemClick = (item) => {
    onSelectNav(item);
    onCloseMobile();
  };

  const renderNavList = (collapsed) => (
    <nav className="flex-1 space-y-1 px-3 py-4" aria-label="Main navigation">
      {NAV_ITEMS.map((item) => {
        const Icon = item.icon;
        const isActive = activeNav === item.id;

        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleItemClick(item)}
            title={collapsed ? item.label : undefined}
            aria-current={isActive ? "page" : undefined}
            className={`group flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] ${
              isActive
                ? "bg-[#EEF2FF] text-[#4F46E5]"
                : "text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]"
            } ${collapsed ? "justify-center px-2" : ""}`}
          >
            <Icon
              className={`h-5 w-5 shrink-0 ${
                isActive
                  ? "text-[#4F46E5]"
                  : "text-[#64748B] group-hover:text-[#0F172A]"
              }`}
              aria-hidden="true"
            />
            {!collapsed && (
              <span className="flex flex-1 items-center justify-between truncate">
                <span>{item.label}</span>
              </span>
            )}
          </button>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`hidden lg:flex lg:flex-col lg:shrink-0 border-r border-[#E2E8F0] bg-white transition-all duration-200 ${
          isCollapsed ? "w-20" : "w-64"
        }`}
      >
        <div
          className={`flex h-16 items-center border-b border-[#E2E8F0] px-4 ${
            isCollapsed ? "justify-center" : "justify-between"
          }`}
        >
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#4F46E5] text-white shadow-xs">
              <Boxes className="h-5 w-5" aria-hidden="true" />
            </div>
            {!isCollapsed && (
              <span className="text-lg font-semibold tracking-tight text-[#0F172A]">
                Stockly
              </span>
            )}
          </div>

          {!isCollapsed && (
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Collapse sidebar"
              className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>

        {renderNavList(isCollapsed)}

        {isCollapsed && (
          <div className="border-t border-[#E2E8F0] p-3 flex justify-center">
            <button
              type="button"
              onClick={onToggleCollapse}
              aria-label="Expand sidebar"
              className="rounded-lg p-2 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}

        {!isCollapsed && (
          <div className="border-t border-[#E2E8F0] p-4">
            <div className="rounded-lg bg-[#F8FAFC] p-3 border border-[#E2E8F0]">
              <p className="text-xs font-medium text-[#0F172A]">
                Stockly Admin
              </p>
              <p className="mt-0.5 text-xs text-[#64748B]">
                Inventory &amp; Catalog v1.0
              </p>
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Drawer Backdrop */}
      {isMobileOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-900/40 backdrop-blur-[1px] lg:hidden"
          onClick={onCloseMobile}
          aria-hidden="true"
        />
      )}

      {/* Mobile Drawer */}
      <aside
        aria-label="Mobile navigation"
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r border-[#E2E8F0] bg-white shadow-xl transition-transform duration-200 lg:hidden ${
          isMobileOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex h-16 items-center justify-between border-b border-[#E2E8F0] px-4">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#4F46E5] text-white">
              <Boxes className="h-5 w-5" aria-hidden="true" />
            </div>
            <span className="text-lg font-semibold tracking-tight text-[#0F172A]">
              Stockly
            </span>
          </div>
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close navigation menu"
            className="rounded-lg p-1.5 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        {renderNavList(false)}
      </aside>
    </>
  );
}
