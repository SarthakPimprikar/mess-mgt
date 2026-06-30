"use client";

import { useAuth } from "@/features/auth";
import { LoadingSpinner } from "@/components/ui";

export default function SuperadminLayout({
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

  if (!user || user.role !== "superadmin") {
    return null; // Middleware will handle redirect
  }

  return <>{children}</>;
}
