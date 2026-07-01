"use client";

import { Card } from "@/components/ui";
import { IndianRupee } from "lucide-react";
import { useRouter } from "next/navigation";

export interface PaymentMember {
  _id: string;
  name: string;
  phone: string;
  mealPackage: string;
  paymentType: string;
  feeAmount: number;
  paidAmount: number;
  pendingAmount: number;
  status: "paid" | "pending" | "partially_paid";
}

interface PaymentCardProps {
  member: PaymentMember;
}

export function PaymentCard({ member }: PaymentCardProps) {
  const router = useRouter();

  const getStatusColor = () => {
    if (member.status === "paid") return "bg-success-100 text-success-700";
    if (member.status === "partially_paid") return "bg-warning-100 text-warning-700";
    return "bg-error-100 text-error-700";
  };

  const getStatusText = () => {
    if (member.status === "paid") return "Paid";
    if (member.status === "partially_paid") return "Partially Paid";
    return "Pending";
  };

  return (
    <Card className="p-4 flex flex-col gap-3">
      <div className="flex items-start justify-between">
        <div>
          <h3 className="text-lg font-bold text-text-primary mb-1">{member.name}</h3>
          <div className="flex gap-2 text-xs font-semibold">
            <span className="px-2 py-0.5 rounded-md bg-surface-secondary text-text-secondary capitalize">
              {member.mealPackage === "both" ? "Lunch + Dinner" : `${member.mealPackage} Only`}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-surface-secondary text-text-secondary capitalize">
              {member.paymentType}
            </span>
          </div>
        </div>
        <span className={`px-2.5 py-1 text-xs font-bold rounded-lg ${getStatusColor()}`}>
          {getStatusText()}
        </span>
      </div>

      <div className="grid grid-cols-3 gap-2 py-3 border-y border-border-light my-1 text-center">
        <div>
          <p className="text-xs text-text-muted mb-0.5">Fee</p>
          <p className="text-sm font-bold text-text-primary">₹{member.feeAmount}</p>
        </div>
        <div>
          <p className="text-xs text-text-muted mb-0.5">Paid</p>
          <p className="text-sm font-bold text-success-600">₹{member.paidAmount}</p>
        </div>
        <div>
          <p className="text-xs text-text-muted mb-0.5">Pending</p>
          <p className="text-sm font-bold text-error-600">₹{member.pendingAmount}</p>
        </div>
      </div>

      <button
        onClick={() => router.push(`/owner/payments/receive/${member._id}`)}
        className="w-full py-3 mt-1 bg-primary-50 text-primary-700 font-bold rounded-xl hover:bg-primary-100 transition-colors flex items-center justify-center gap-2"
      >
        <IndianRupee className="w-4 h-4" />
        Receive Payment
      </button>
    </Card>
  );
}
