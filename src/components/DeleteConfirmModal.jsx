import { useEffect } from "react";
import { AlertTriangle, X } from "lucide-react";

export default function DeleteConfirmModal({
  product,
  bulkProducts = [],
  onCancel,
  onConfirm,
}) {
  const isBulk = !product && bulkProducts.length > 0;
  const isOpen = Boolean(product) || isBulk;

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") {
        onCancel();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onCancel]);

  if (!isOpen) return null;

  const previewNames = bulkProducts.slice(0, 3).map((item) => item.name);
  const remainingCount = bulkProducts.length - previewNames.length;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 p-4 backdrop-blur-[1px]"
      onClick={onCancel}
      role="dialog"
      aria-modal="true"
      aria-labelledby="delete-modal-title"
    >
      <div
        className="w-full max-w-md rounded-2xl border border-[#E2E8F0] bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-red-50 text-[#DC2626]">
              <AlertTriangle className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <h2
                id="delete-modal-title"
                className="text-base font-semibold text-[#0F172A]"
              >
                {isBulk ? "Delete Selected Products" : "Delete Product"}
              </h2>

              {isBulk ? (
                <div className="mt-1.5 space-y-1.5 text-sm text-[#64748B]">
                  <p>
                    Are you sure you want to delete{" "}
                    <span className="font-semibold text-[#0F172A]">
                      {bulkProducts.length}{" "}
                      {bulkProducts.length === 1 ? "product" : "products"}
                    </span>
                    ? This action cannot be undone.
                  </p>
                  <p className="text-xs text-[#64748B]">
                    Selected:{" "}
                    <span className="font-medium text-[#0F172A]">
                      {previewNames.join(", ")}
                      {remainingCount > 0 ? `, and ${remainingCount} more` : ""}
                    </span>
                  </p>
                </div>
              ) : (
                <p className="mt-1.5 text-sm text-[#64748B]">
                  Are you sure you want to delete{" "}
                  <span className="font-semibold text-[#0F172A]">
                    &ldquo;{product.name}&rdquo;
                  </span>
                  ? This action cannot be undone.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={onCancel}
            aria-label="Close delete confirmation"
            className="rounded-lg p-1 text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-6 flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onCancel}
            className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-medium text-[#0F172A] transition-colors hover:bg-[#F8FAFC] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => onConfirm(isBulk ? undefined : product.id)}
            className="rounded-lg bg-[#DC2626] px-4 py-2 text-sm font-medium text-white shadow-xs transition-colors hover:bg-red-700 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] focus-visible:ring-offset-2"
          >
            {isBulk ? `Delete (${bulkProducts.length})` : "Delete"}
          </button>
        </div>
      </div>
    </div>
  );
}
