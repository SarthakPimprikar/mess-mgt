"use client";

import { PageHeader } from "@/components/ui";

export default function PaymentsPlaceholder() {
  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in">
      <PageHeader title="Payments" />
      <div className="flex-1 flex flex-col items-center justify-center p-6 text-center">
        <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mb-4">
          <span className="text-3xl text-primary-600">💰</span>
        </div>
        <h2 className="text-xl font-bold text-text-primary mb-2">Payments Module</h2>
        <p className="text-sm text-text-muted">
          This module is coming soon. You will be able to manage monthly fees, track dues, and record payments here.
        </p>
      </div>
    </div>
  );
}
