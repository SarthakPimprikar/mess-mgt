"use client";

import { Card } from "@/components/ui";
import { Phone, CheckCircle, Clock, CalendarDays, IndianRupee } from "lucide-react";
import type { IMember } from "@/types";
import { useRouter } from "next/navigation";

interface MemberCardProps {
  member: IMember & { _id: string };
}

export function MemberCard({ member }: MemberCardProps) {
  const router = useRouter();

  const getPaymentLabel = (type?: string) => {
    switch (type) {
      case "monthly": return "Monthly";
      case "weekly": return "Weekly";
      case "daily": return "Daily";
      case "oneTime": return "One Time";
      default: return "Monthly";
    }
  };

  const getMealLabel = (pkg?: string) => {
    switch (pkg) {
      case "lunch": return "Lunch Only";
      case "dinner": return "Dinner Only";
      case "both": return "Lunch + Dinner";
      default: return "Lunch + Dinner";
    }
  };

  const paymentTypeLabel = getPaymentLabel(member.paymentType || member.planType);
  const mealPackageLabel = getMealLabel(member.mealPackage);
  const fee = member.feeAmount ?? member.monthlyFee ?? 0;

  return (
    <Card 
      hoverable 
      className="p-4 flex flex-col gap-3 cursor-pointer"
      onClick={() => router.push(`/owner/members/${member._id}`)}
    >
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-text-primary mb-1">{member.name}</h3>
          <div className="flex items-center text-sm text-text-muted gap-1.5">
            <Phone className="h-4 w-4" />
            <span>{member.phone}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between pt-3 border-t border-border-light mb-3">
        <div className="flex flex-col gap-1 text-sm font-semibold text-text-secondary">
          <span>{mealPackageLabel}</span>
          <span className="text-xs text-text-muted">{paymentTypeLabel}</span>
        </div>
        
        <div className="flex items-center gap-1 text-text-primary font-bold text-lg">
          <IndianRupee className="h-5 w-5" />
          <span>{fee}</span>
        </div>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-2 pt-2 border-t border-border-light">
        <button 
          onClick={(e) => {
            e.stopPropagation();
            router.push(`/owner/members/${member._id}`);
          }}
          className="flex-1 py-2 text-center text-sm font-bold text-primary-600 bg-primary-50 rounded-lg hover:bg-primary-100 transition-colors"
        >
          View
        </button>
        <button 
          onClick={(e) => {
            e.stopPropagation();
            alert("Edit feature coming soon!");
          }}
          className="flex-1 py-2 text-center text-sm font-bold text-text-secondary bg-surface-secondary rounded-lg hover:bg-border-light transition-colors"
        >
          Edit
        </button>
      </div>
    </Card>
  );
}

