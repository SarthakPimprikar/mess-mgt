"use client";

import { Card } from "@/components/ui";

interface PaymentSummaryProps {
  totalReceived: number;
  totalPending: number;
  membersPending: number;
}

export function PaymentSummary({ totalReceived, totalPending, membersPending }: PaymentSummaryProps) {
  return (
    <div className="grid grid-cols-2 gap-3 mb-6">
      <Card className="p-4 bg-primary-600 text-white col-span-2 shadow-lg">
        <p className="text-primary-100 text-sm font-medium mb-1">Money Received This Month</p>
        <h2 className="text-3xl font-extrabold">₹{totalReceived.toLocaleString()}</h2>
      </Card>
      
      <Card className="p-4 bg-error-50 border-error-100">
        <p className="text-error-600 text-xs font-semibold mb-1">Money Pending</p>
        <h3 className="text-xl font-bold text-error-800">₹{totalPending.toLocaleString()}</h3>
      </Card>
      
      <Card className="p-4 bg-warning-50 border-warning-100">
        <p className="text-warning-600 text-xs font-semibold mb-1">Members Pending</p>
        <h3 className="text-xl font-bold text-warning-800">{membersPending}</h3>
      </Card>
    </div>
  );
}
