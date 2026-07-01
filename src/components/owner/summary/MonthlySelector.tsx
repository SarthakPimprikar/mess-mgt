"use client";

import { ChevronDown } from "lucide-react";

interface MonthlySelectorProps {
  selectedMonth: number;
  selectedYear: number;
  onChange: (month: number, year: number) => void;
}

export function MonthlySelector({ selectedMonth, selectedYear, onChange }: MonthlySelectorProps) {
  const months = [
    "January", "February", "March", "April", "May", "June",
    "July", "August", "September", "October", "November", "December"
  ];

  const currentYear = new Date().getFullYear();
  const years = [currentYear - 1, currentYear, currentYear + 1];

  return (
    <div className="flex gap-3">
      <div className="relative flex-1">
        <select
          value={selectedMonth}
          onChange={(e) => onChange(Number(e.target.value), selectedYear)}
          className="w-full appearance-none bg-surface-secondary border border-border-light text-text-primary rounded-xl px-4 py-3 font-bold focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
        >
          {months.map((m, i) => (
            <option key={i} value={i + 1}>{m}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
      </div>

      <div className="relative w-32">
        <select
          value={selectedYear}
          onChange={(e) => onChange(selectedMonth, Number(e.target.value))}
          className="w-full appearance-none bg-surface-secondary border border-border-light text-text-primary rounded-xl px-4 py-3 font-bold focus:outline-none focus:ring-2 focus:ring-primary-500 transition-all"
        >
          {years.map(y => (
            <option key={y} value={y}>{y}</option>
          ))}
        </select>
        <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-text-muted pointer-events-none" />
      </div>
    </div>
  );
}
