"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, LoadingSpinner, Card } from "@/components/ui";
import { ReceivePaymentForm } from "@/components/owner/payments/ReceivePaymentForm";
import { toast } from "sonner";

import { use } from "react";

export default function ReceivePaymentPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  const [member, setMember] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        // We fetch from the members API but we also need pending amount...
        // For simplicity, we can fetch the payments API to get the mapped member data
        const res = await fetch("/api/owner/payments");
        const json = await res.json();
        
        if (json.success) {
          const found = json.data.find((m: any) => m._id === id);
          if (found) {
            setMember(found);
          } else {
            toast.error("Member not found");
            router.back();
          }
        }
      } catch (error) {
        toast.error("Network error");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMember();
  }, [id, router]);

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in min-h-screen">
      <PageHeader 
        title="Receive Payment" 
        showBack 
        onBack={() => router.back()} 
      />

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {isLoading || !member ? (
          <div className="py-20 flex justify-center">
            <LoadingSpinner size="lg" />
          </div>
        ) : (
          <div className="space-y-6">
            
            <Card className="p-4 bg-primary-600 text-white shadow-lg text-center">
              <h3 className="text-primary-100 text-sm font-medium mb-1">
                Receiving from
              </h3>
              <h2 className="text-2xl font-extrabold mb-3">{member.name}</h2>
              
              <div className="flex justify-center gap-6 pt-3 border-t border-primary-500">
                <div>
                  <p className="text-primary-200 text-xs mb-0.5">Fee Amount</p>
                  <p className="font-bold">₹{member.feeAmount}</p>
                </div>
                <div>
                  <p className="text-primary-200 text-xs mb-0.5">Pending</p>
                  <p className="font-bold text-white">₹{member.pendingAmount}</p>
                </div>
              </div>
            </Card>

            <div className="bg-white rounded-2xl p-4 shadow-sm border border-border-light">
              <ReceivePaymentForm 
                memberId={member._id}
                memberName={member.name}
                pendingAmount={member.pendingAmount}
              />
            </div>
            
          </div>
        )}
      </div>
    </div>
  );
}
