import { CheckCircle2, Copy, PauseCircle, Trash2, X } from "lucide-react";

export default function BulkActionsBar({
  selectedCount,
  totalFilteredCount,
  onClearSelection,
  onSelectAllFiltered,
  onDuplicate,
  onSetActive,
  onSetInactive,
  onBulkDelete,
}) {
  const hasSelection = selectedCount > 0;

  return (
    <div className="flex flex-col gap-3 rounded-xl border border-[#E2E8F0] bg-white px-4 py-3 shadow-xs sm:flex-row sm:items-center sm:justify-between">
      <div className="flex flex-wrap items-center gap-2.5">
        <span
          className={`inline-flex items-center rounded-full px-2.5 py-1 text-xs font-semibold tabular-nums ${
            hasSelection
              ? "bg-[#EEF2FF] text-[#4F46E5]"
              : "bg-[#F8FAFC] text-[#64748B] border border-[#E2E8F0]"
          }`}
        >
          {selectedCount} selected
        </span>

        {hasSelection && (
          <button
            type="button"
            onClick={onClearSelection}
            className="inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium text-[#64748B] transition-colors hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5]"
          >
            <X className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Clear selection</span>
          </button>
        )}

        {totalFilteredCount > 0 && selectedCount < totalFilteredCount && (
          <button
            type="button"
            onClick={onSelectAllFiltered}
            className="text-xs font-medium text-[#4F46E5] transition-colors hover:text-indigo-700 hover:underline focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] rounded px-1 py-0.5"
          >
            Select all {totalFilteredCount} filtered
          </button>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={onDuplicate}
          disabled={!hasSelection}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#0F172A] transition-colors hover:border-indigo-200 hover:bg-indigo-50 hover:text-[#4F46E5] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-[#E2E8F0] disabled:hover:bg-white disabled:hover:text-[#0F172A]"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Duplicate</span>
        </button>

        <button
          type="button"
          onClick={onSetActive}
          disabled={!hasSelection}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#16A34A] transition-colors hover:border-green-200 hover:bg-green-50 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#16A34A] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-[#E2E8F0] disabled:hover:bg-white"
        >
          <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Set Active</span>
        </button>

        <button
          type="button"
          onClick={onSetInactive}
          disabled={!hasSelection}
          className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-white px-3 py-1.5 text-xs font-medium text-[#64748B] transition-colors hover:border-slate-300 hover:bg-[#F8FAFC] hover:text-[#0F172A] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#4F46E5] disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-[#E2E8F0] disabled:hover:bg-white disabled:hover:text-[#64748B]"
        >
          <PauseCircle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Set Inactive</span>
        </button>

        <button
          type="button"
          onClick={onBulkDelete}
          disabled={!hasSelection}
          className="inline-flex items-center gap-1.5 rounded-lg border border-red-200 bg-red-50/70 px-3 py-1.5 text-xs font-medium text-[#DC2626] transition-colors hover:bg-red-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#DC2626] disabled:cursor-not-allowed disabled:border-[#E2E8F0] disabled:bg-white disabled:opacity-50 disabled:hover:bg-white"
        >
          <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Bulk Delete</span>
        </button>
      </div>
    </div>
  );
}
