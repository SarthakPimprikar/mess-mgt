"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/features/auth";
import { PageHeader, Button, Card, LoadingSpinner } from "@/components/ui";
import { Shield, LogOut, Users, Building2, Plus, UserSquare2 } from "lucide-react";
import { toast } from "sonner";

interface DashboardData {
  totalMesses: number;
  totalOwners: number;
  totalMembers: number;
}

export default function SuperadminHomePage() {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [data, setData] = useState<DashboardData | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await fetch("/api/superadmin/dashboard");
        const json = await res.json();
        if (json.success) {
          setData(json.data);
        } else {
          toast.error(json.message || "Failed to load dashboard");
        }
      } catch (error) {
        toast.error("Network error");
      } finally {
        setIsLoading(false);
      }
    };
    fetchDashboard();
  }, []);

  return (
    <div className="flex-1 flex flex-col animate-fade-in">
      <PageHeader
        title="Admin Panel"
        rightAction={
          <button
            onClick={logout}
            className="flex items-center justify-center w-10 h-10 rounded-full text-text-secondary hover:bg-surface-secondary active:bg-border-light transition-colors"
            aria-label="Log out"
          >
            <LogOut className="h-5 w-5" />
          </button>
        }
      />

      <div className="flex-1 px-4 py-6 space-y-6">
        {/* Greeting */}
        <div className="text-center pb-2">
          <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-primary-100 mb-3">
            <Shield className="h-7 w-7 text-primary-600" />
          </div>
          <h2 className="text-xl font-bold text-text-primary">
            Hello, {user?.name?.split(" ")[0]} 👋
          </h2>
          <p className="text-sm text-text-muted mt-1">Super Admin Dashboard</p>
        </div>

        {/* Stats */}
        {isLoading ? (
          <div className="py-10 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            <Card className="col-span-2 flex items-center p-5 bg-gradient-to-r from-primary-500 to-primary-600 border-transparent text-white">
              <div className="flex-1">
                <p className="text-white/80 text-sm font-medium">Total Messes</p>
                <h3 className="text-3xl font-bold mt-1">{data?.totalMesses || 0}</h3>
              </div>
              <Building2 className="h-10 w-10 text-white/30" />
            </Card>
            
            <Card className="p-4 flex flex-col items-center justify-center text-center">
              <UserSquare2 className="h-6 w-6 text-primary-500 mb-2" />
              <h3 className="text-2xl font-bold text-text-primary">{data?.totalOwners || 0}</h3>
              <p className="text-xs text-text-muted mt-1">Owners</p>
            </Card>

            <Card className="p-4 flex flex-col items-center justify-center text-center">
              <Users className="h-6 w-6 text-primary-500 mb-2" />
              <h3 className="text-2xl font-bold text-text-primary">{data?.totalMembers || 0}</h3>
              <p className="text-xs text-text-muted mt-1">Members</p>
            </Card>
          </div>
        )}

        {/* Primary Action */}
        <div className="pt-2">
          <Button
            fullWidth
            size="lg"
            leftIcon={<Plus className="h-6 w-6" />}
            onClick={() => router.push("/superadmin/messes/new")}
          >
            Add New Mess
          </Button>
        </div>

        {/* Secondary Actions */}
        <div className="space-y-3 pt-4">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide px-1">
            Manage
          </h3>
          <Card 
            hoverable 
            className="flex items-center gap-4 cursor-pointer"
            onClick={() => router.push("/superadmin/messes")}
          >
            <div className="flex items-center justify-center w-12 h-12 rounded-xl bg-surface-secondary">
              <Building2 className="h-6 w-6 text-text-secondary" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-base font-semibold text-text-primary">View All Messes</p>
              <p className="text-sm text-text-muted">Manage registered messes and owners</p>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}
