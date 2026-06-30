"use client";

import { useAuth } from "@/features/auth";
import { LoadingSpinner } from "@/components/ui";
import { BottomNav } from "@/components/owner/BottomNav";

export default function OwnerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center">
        <LoadingSpinner size="lg" label="Loading..." />
      </div>
    );
  }

  if (!user || user.role !== "owner") {
    return null; // Middleware will handle redirect
  }

  return (
    <div className="flex-1 flex flex-col pb-16">
      {children}
      <BottomNav />
    </div>
  );
}
