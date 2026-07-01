"use client";

import { Input } from "@/components/ui";
import { Search } from "lucide-react";
import { useState, useEffect } from "react";

interface MemberFiltersProps {
  onSearch: (searchTerm: string) => void;
  onFilterPlan: (plan: string) => void;
}

export function MemberFilters({ onSearch, onFilterPlan }: MemberFiltersProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [activePlan, setActivePlan] = useState("all");

  const plans = [
    { id: "all", label: "All" },
    { id: "monthly", label: "Monthly" },
    { id: "weekly", label: "Weekly" },
    { id: "daily", label: "Daily" },
    { id: "oneTime", label: "One Time" },
  ];

  // Debounce search
  useEffect(() => {
    const timer = setTimeout(() => {
      onSearch(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm, onSearch]);

  const handlePlanClick = (planId: string) => {
    setActivePlan(planId);
    onFilterPlan(planId);
  };

  return (
    <div className="space-y-4 mb-4">
      <Input
        placeholder="Search by name..."
        leftIcon={<Search className="h-5 w-5" />}
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      
      <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-hide">
        {plans.map((plan) => (
          <button
            key={plan.id}
            onClick={() => handlePlanClick(plan.id)}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-semibold transition-colors ${
              activePlan === plan.id
                ? "bg-primary-600 text-white"
                : "bg-surface-secondary text-text-secondary border border-border-light hover:bg-border-light"
            }`}
          >
            {plan.label}
          </button>
        ))}
      </div>
    </div>
  );
}
