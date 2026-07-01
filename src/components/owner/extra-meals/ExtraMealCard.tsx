"use client";

import { Card } from "@/components/ui";
import { IndianRupee, Hash } from "lucide-react";

interface ExtraMeal {
  _id: string;
  date: string;
  mealType: "lunch" | "dinner";
  quantity: number;
  amount: number;
  paymentMethod: string;
}

interface ExtraMealCardProps {
  meal: ExtraMeal;
}

export function ExtraMealCard({ meal }: ExtraMealCardProps) {
  return (
    <Card className="p-4 flex flex-col gap-3 border border-border-light">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-text-primary capitalize mb-1">
            {meal.mealType}
          </h3>
          <p className="text-xs text-text-muted">
            {new Date(meal.date).toLocaleDateString("en-IN", {
              day: "numeric",
              month: "long",
              year: "numeric",
            })}
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1 bg-surface-secondary rounded-lg">
          <Hash className="w-4 h-4 text-text-secondary" />
          <span className="font-bold text-text-secondary">Qty: {meal.quantity}</span>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border-light mt-1">
        <span className="px-3 py-1 bg-primary-50 text-primary-700 text-xs font-bold rounded-md capitalize">
          {meal.paymentMethod}
        </span>
        
        <div className="flex items-center gap-1 text-success-600">
          <IndianRupee className="w-5 h-5" />
          <span className="text-lg font-extrabold">{meal.amount}</span>
        </div>
      </div>
    </Card>
  );
}
