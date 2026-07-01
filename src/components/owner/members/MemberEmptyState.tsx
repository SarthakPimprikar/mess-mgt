"use client";

import { Users } from "lucide-react";
import { Button } from "@/components/ui";
import { useRouter } from "next/navigation";

export function MemberEmptyState() {
  const router = useRouter();

  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mb-5">
        <Users className="h-10 w-10 text-primary-500" />
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">
        No members added yet
      </h3>
      <p className="text-sm text-text-muted mb-8 max-w-[250px]">
        Start adding members to track their attendance and payments easily.
      </p>
      <Button 
        onClick={() => router.push("/owner/members/new")}
        size="lg"
      >
        Add First Member
      </Button>
    </div>
  );
}
