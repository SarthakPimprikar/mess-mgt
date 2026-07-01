"use client";

import { useRouter } from "next/navigation";
import { PageHeader, Card } from "@/components/ui";
import { ExtraMealForm } from "@/components/owner/extra-meals/ExtraMealForm";

export default function AddExtraMealPage() {
  const router = useRouter();

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in min-h-screen">
      <PageHeader 
        title="Add Extra Meal" 
        showBack 
        onBack={() => router.back()} 
      />

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <Card className="p-4 bg-white shadow-sm border border-border-light">
          <ExtraMealForm />
        </Card>
      </div>
    </div>
  );
}
