"use client";

interface PaymentFiltersProps {
  activeFilter: "all" | "pending" | "paid";
  onChange: (filter: "all" | "pending" | "paid") => void;
}

export function PaymentFilters({ activeFilter, onChange }: PaymentFiltersProps) {
  const options = [
    { id: "pending", label: "Pending" },
    { id: "paid", label: "Paid" },
    { id: "all", label: "All" },
  ] as const;

  return (
    <div className="flex gap-2 mb-4 overflow-x-auto pb-2 hide-scrollbar">
      {options.map((opt) => (
        <button
          key={opt.id}
          onClick={() => onChange(opt.id)}
          className={`px-6 py-3 rounded-full font-bold whitespace-nowrap transition-colors ${
            activeFilter === opt.id
              ? "bg-text-primary text-white"
              : "bg-surface-secondary text-text-secondary hover:bg-border-light"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
