"use client";

import { useEffect, useState } from "react";
import { Card, LoadingSpinner } from "@/components/ui";
import { IndianRupee } from "lucide-react";

interface PaymentHistoryProps {
  memberId: string;
}

interface PaymentRecord {
  _id: string;
  amount: number;
  paymentMethod: string;
  paymentDate: string;
  notes?: string;
}

export function PaymentHistory({ memberId }: PaymentHistoryProps) {
  const [payments, setPayments] = useState<PaymentRecord[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchHistory = async () => {
      try {
        const res = await fetch(`/api/owner/payments/member/${memberId}`);
        const json = await res.json();
        if (json.success) {
          setPayments(json.data);
        }
      } catch (error) {
        console.error("Failed to load history", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchHistory();
  }, [memberId]);

  if (isLoading) {
    return (
      <Card className="p-6 flex justify-center">
        <LoadingSpinner size="sm" />
      </Card>
    );
  }

  if (payments.length === 0) {
    return (
      <Card className="p-6 text-center text-text-muted">
        No payment history available.
      </Card>
    );
  }

  return (
    <Card className="divide-y divide-border-light">
      <div className="p-4 bg-surface-secondary/50">
        <h3 className="font-bold text-text-primary">Payment History</h3>
      </div>
      {payments.map((payment) => (
        <div key={payment._id} className="p-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-success-50 flex items-center justify-center shrink-0">
              <IndianRupee className="h-5 w-5 text-success-600" />
            </div>
            <div>
              <p className="font-bold text-text-primary">₹{payment.amount}</p>
              <p className="text-xs text-text-muted">
                {new Date(payment.paymentDate).toLocaleDateString("en-IN", {
                  day: "numeric",
                  month: "short",
                  year: "numeric",
                })}
              </p>
            </div>
          </div>
          <div className="text-right">
            <span className="px-2.5 py-1 bg-surface-secondary text-text-secondary text-xs font-bold rounded-md capitalize inline-block mb-1">
              {payment.paymentMethod}
            </span>
            {payment.notes && (
              <p className="text-xs text-text-muted max-w-[100px] truncate">
                {payment.notes}
              </p>
            )}
          </div>
        </div>
      ))}
    </Card>
  );
}
