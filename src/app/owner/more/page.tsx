"use client";

import { useAuth } from "@/features/auth";
import { PageHeader, Card, Button } from "@/components/ui";
import { LogOut, User, Building2 } from "lucide-react";
import { useRouter } from "next/navigation";

export default function MorePlaceholder() {
  const { logout, user } = useAuth();
  const router = useRouter();

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in">
      <PageHeader title="More Settings" />
      
      <div className="flex-1 px-4 py-6 space-y-6">
        <Card className="p-4 flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-primary-100 flex items-center justify-center">
            <User className="h-6 w-6 text-primary-600" />
          </div>
          <div>
            <h3 className="font-bold text-text-primary">{user?.name}</h3>
            <p className="text-sm text-text-muted">{user?.phone}</p>
          </div>
        </Card>

        <div className="space-y-3">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide px-1">
            Preferences
          </h3>
          <Card 
            hoverable 
            className="p-4 flex items-center gap-4 cursor-pointer mb-3"
            onClick={() => router.push("/owner/more/summary")}
          >
            <div className="w-10 h-10 rounded-full bg-success-50 flex items-center justify-center">
              <span className="text-lg">📊</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-text-primary">Monthly Summary</p>
              <p className="text-xs text-text-muted">Earnings, attendance, and more</p>
            </div>
          </Card>
          <Card 
            hoverable 
            className="p-4 flex items-center gap-4 cursor-pointer mb-3"
            onClick={() => router.push("/owner/more/menu")}
          >
            <div className="w-10 h-10 rounded-full bg-primary-50 flex items-center justify-center">
              <span className="text-lg">🍽️</span>
            </div>
            <div className="flex-1">
              <p className="font-semibold text-text-primary">Today's Menu</p>
              <p className="text-xs text-text-muted">Manage what's cooking today</p>
            </div>
          </Card>

          <Card hoverable className="p-4 flex items-center gap-4 cursor-pointer">
            <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center">
              <Building2 className="h-5 w-5 text-text-secondary" />
            </div>
            <div className="flex-1">
              <p className="font-semibold text-text-primary">Mess Details</p>
              <p className="text-xs text-text-muted">View your mess information</p>
            </div>
          </Card>
        </div>

        <div className="pt-6">
          <Button
            variant="outline"
            fullWidth
            onClick={logout}
            leftIcon={<LogOut className="h-5 w-5" />}
            className="text-error-600 border-error-200 hover:bg-error-50"
          >
            Log Out
          </Button>
        </div>
      </div>
    </div>
  );
}
