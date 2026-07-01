"use client";

import { useEffect, useState } from "react";
import { PageHeader, LoadingSpinner, Skeleton } from "@/components/ui";
import { toast } from "sonner";
import { PaymentCard, type PaymentMember } from "@/components/owner/payments/PaymentCard";
import { PaymentSummary } from "@/components/owner/payments/PaymentSummary";
import { PaymentFilters } from "@/components/owner/payments/PaymentFilters";

export default function PaymentsPage() {
  const [members, setMembers] = useState<PaymentMember[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<"all" | "pending" | "paid">("pending");

  useEffect(() => {
    const fetchPayments = async () => {
      try {
        const res = await fetch("/api/owner/payments");
        const json = await res.json();
        
        if (json.success) {
          setMembers(json.data);
        } else {
          toast.error(json.message || "Failed to load payments");
        }
      } catch (error) {
        toast.error("Network error");
      } finally {
        setIsLoading(false);
      }
    };

    fetchPayments();
  }, []);

  const totalReceived = members.reduce((sum, m) => sum + m.paidAmount, 0);
  const totalPending = members.reduce((sum, m) => sum + m.pendingAmount, 0);
  const membersPending = members.filter(m => m.pendingAmount > 0).length;

  const filteredMembers = members.filter(m => {
    if (filter === "pending") return m.status === "pending" || m.status === "partially_paid";
    if (filter === "paid") return m.status === "paid";
    return true;
  });

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in relative min-h-screen pb-24">
      <PageHeader title="Payments" />

      <div className="px-4 py-4">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full rounded-2xl" />
            <div className="flex gap-2">
              <Skeleton className="h-10 flex-1 rounded-full" />
              <Skeleton className="h-10 flex-1 rounded-full" />
            </div>
            <div className="space-y-3 pt-4">
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-24 w-full rounded-xl" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <PaymentSummary 
              totalReceived={totalReceived} 
              totalPending={totalPending} 
              membersPending={membersPending} 
            />

            <PaymentFilters activeFilter={filter} onChange={setFilter} />

            <div className="space-y-3">
              {filteredMembers.length === 0 ? (
                <div className="py-10 text-center text-text-muted">
                  No members found in this category.
                </div>
              ) : (
                filteredMembers.map((member) => (
                  <PaymentCard key={member._id} member={member} />
                ))
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
