"use client";

import { Card } from "@/components/ui";

interface ExtraMealSummaryProps {
  totalMeals: number;
  totalEarnings: number;
}

export function ExtraMealSummary({ totalMeals, totalEarnings }: ExtraMealSummaryProps) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <Card className="p-4 bg-primary-600 text-white col-span-2 shadow-lg">
        <p className="text-primary-100 text-sm font-medium mb-1">Money From Extra Meals</p>
        <h2 className="text-3xl font-extrabold">₹{totalEarnings.toLocaleString()}</h2>
      </Card>
      
      <Card className="p-4 bg-surface-secondary border-border-light col-span-2 flex justify-between items-center">
        <p className="text-text-secondary font-semibold">Extra Meals This Month</p>
        <h3 className="text-xl font-bold text-text-primary">{totalMeals}</h3>
      </Card>
    </div>
  );
}
