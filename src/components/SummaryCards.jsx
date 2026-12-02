import { AlertTriangle, CheckCircle2, Package } from "lucide-react";

export default function SummaryCards({ summary }) {
  const cards = [
    {
      title: "Total Products",
      value: summary.total,
      subtitle: "All catalog items",
      icon: Package,
      iconBg: "bg-indigo-50",
      iconColor: "text-[#4F46E5]",
    },
    {
      title: "Active Products",
      value: summary.active,
      subtitle: "Available for sale",
      icon: CheckCircle2,
      iconBg: "bg-green-50",
      iconColor: "text-[#16A34A]",
    },
    {
      title: "Out of Stock",
      value: summary.outOfStock,
      subtitle: "Zero units remaining",
      icon: AlertTriangle,
      iconBg: "bg-red-50",
      iconColor: "text-[#DC2626]",
    },
  ];

  return (
    <section
      aria-label="Dashboard summary"
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    >
      {cards.map((card) => {
        const Icon = card.icon;
        return (
          <div
            key={card.title}
            className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-white p-5 shadow-xs transition-shadow hover:shadow-sm"
          >
            <div>
              <p className="text-sm font-medium text-[#64748B]">{card.title}</p>
              <p className="mt-1.5 text-2xl font-semibold tracking-tight text-[#0F172A] tabular-nums">
                {card.value}
              </p>
              <p className="mt-1 text-xs text-[#64748B]">{card.subtitle}</p>
            </div>
            <div
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${card.iconBg}`}
            >
              <Icon
                className={`h-5 w-5 ${card.iconColor}`}
                aria-hidden="true"
              />
            </div>
          </div>
        );
      })}
    </section>
  );
}
