"use client";

import { useRouter } from "next/navigation";
import { PageHeader } from "@/components/ui";
import { MemberForm } from "@/components/owner/members/MemberForm";
import type { MemberInput } from "@/validations";
import { toast } from "sonner";
import { useState } from "react";

export default function AddMemberPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (data: MemberInput) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/owner/members", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      const json = await res.json();
      
      if (json.success) {
        toast.success("Member saved successfully!");
        router.push("/owner/members");
      } else {
        toast.error(json.message || "Failed to save member");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in relative z-50">
      <PageHeader
        title="Add Member"
        showBack
        onBack={() => router.back()}
      />
      
      <div className="flex-1 overflow-y-auto px-4 py-6">
        <MemberForm 
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
        />
      </div>
    </div>
  );
}
