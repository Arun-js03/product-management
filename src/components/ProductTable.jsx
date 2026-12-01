import { Pencil, Trash2 } from "lucide-react";

const CATEGORY_BADGE_STYLES = {
  Electronics: "bg-indigo-50 text-indigo-700 border-indigo-200/70",
  Furniture: "bg-amber-50 text-amber-700 border-amber-200/70",
  Accessories: "bg-sky-50 text-sky-700 border-sky-200/70",
  Other: "bg-slate-100 text-slate-700 border-slate-200",
};

function formatPrice(value) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(Number(value));
}

function CategoryBadge({ category }) {
  const badgeClass =
    CATEGORY_BADGE_STYLES[category] || CATEGORY_BADGE_STYLES.Other;

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${badgeClass}`}
    >
      {category}
    </span>
  );
}

function StatusBadge({ status }) {
  const isActive = status === "Active";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-medium ${
        isActive
          ? "bg-green-50 text-[#16A34A] border border-green-200/80"
          : "bg-slate-100 text-[#64748B] border border-[#E2E8F0]"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          isActive ? "bg-[#16A34A]" : "bg-[#64748B]"
        }`}
        aria-hidden="true"
      />
      {status}
    </span>
  );
}

function StockDisplay({ stock }) {
  const qty = Number(stock);

  if (qty === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 text-sm font-medium text-[#DC2626] tabular-nums">
        <span>0</span>
        <span className="rounded bg-red-50 px-1.5 py-0.5 text-[11px] font-medium text-[#DC2626]">
          Out of stock
        </span>
      </span>
    );
  }

  return (
    <span className="text-sm font-medium text-[#0F172A] tabular-nums">
      {qty} {qty === 1 ? "unit" : "units"}
    </span>
  );
}

export default function ProductTable({ products, onEdit, onDelete }) {
  return (
    <div className="overflow-hidden rounded-xl border border-[#E2E8F0] bg-white shadow-xs">
      {/* Desktop Table View */}
      <div className="hidden md:block overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-[#E2E8F0] bg-[#F8FAFC]">
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              >
                Product Name
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              >
                Category
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              >
                Price
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              >
                Stock Quantity
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              >
                Status
              </th>
              <th
                scope="col"
                className="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wider text-[#64748B]"
              >
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#E2E8F0]">
            {products.map((product) => (
              <tr
                key={product.id}
                className="transition-colors hover:bg-[#F8FAFC]/80"
              >
                <td className="px-5 py-4 text-sm font-medium text-[#0F172A]">
                  {product.name}
                </td>
                <td className="px-5 py-4">
                  <CategoryBadge category={product.category} />
                </td>
                <td className="px-5 py-4 text-sm font-medium text-[#0F172A] tabular-nums">
                  {formatPrice(product.price)}
                </td>
                <td className="px-5 py-4">
                  <StockDisplay stock={product.stock} />
                </td>
                <td className="px-5 py-4">
                  <StatusBadge status={product.status} />
                </td>
                <td className="px-5 py-4 text-right">
                  <div className="inline-flex items-center justify-end gap-1.5">
                    <button
                      type="button"
                      onClick={() => onEdit(product)}
                      aria-label={`Edit ${product.name}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-[#4F46E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                    >
                      <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onDelete(product)}
                      aria-label={`Delete ${product.name}`}
                      className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#DC2626] transition-colors hover:border-red-200 hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                    >
                      <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Delete</span>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="divide-y divide-[#E2E8F0] md:hidden">
        {products.map((product) => (
          <div key={product.id} className="space-y-3 p-4">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-semibold text-[#0F172A]">
                  {product.name}
                </h3>
                <div className="mt-1.5 flex flex-wrap items-center gap-2">
                  <CategoryBadge category={product.category} />
                  <StatusBadge status={product.status} />
                </div>
              </div>
              <p className="text-sm font-semibold text-[#0F172A] tabular-nums">
                {formatPrice(product.price)}
              </p>
            </div>

            <div className="flex items-center justify-between pt-1">
              <div className="text-xs text-[#64748B]">
                Stock:{" "}
                <span className="ml-1">
                  <StockDisplay stock={product.stock} />
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => onEdit(product)}
                  aria-label={`Edit ${product.name}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:bg-indigo-50 hover:text-[#4F46E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
                >
                  <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Edit</span>
                </button>
                <button
                  type="button"
                  onClick={() => onDelete(product)}
                  aria-label={`Delete ${product.name}`}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E2E8F0] bg-white px-2.5 py-1.5 text-xs font-medium text-[#DC2626] transition-colors hover:bg-red-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626]"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Delete</span>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
