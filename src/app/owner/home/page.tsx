"use client";

import { useAuth } from "@/features/auth";
import { PageHeader, Card, LoadingSpinner } from "@/components/ui";
import { ChefHat, Users, CheckCircle, IndianRupee, Plus, Clock, List } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function OwnerHomePage() {
  const { user } = useAuth();
  const router = useRouter();
  
  const [stats, setStats] = useState({
    todaysPresent: 0,
    currentMembers: 0,
    moneyCollected: 0,
    moneyToCollect: 0,
  });
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const res = await fetch("/api/owner/dashboard");
        const json = await res.json();
        if (json.success) {
          setStats(json.data);
        }
      } catch (error) {
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchStats();
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in pb-24 min-h-screen">
      <PageHeader title="My Mess" />

      <div className="flex-1 px-4 py-6 space-y-6">
        {/* Greeting */}
        <div className="flex items-center gap-4 pb-2">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary-100">
            <ChefHat className="h-7 w-7 text-primary-600" />
          </div>
          <div>
            <h2 className="text-xl font-bold text-text-primary">
              Hello, {user?.name?.split(" ")[0]} 👋
            </h2>
            <p className="text-sm text-text-muted">Mess Dashboard</p>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => router.push("/owner/attendance")}
            className="flex flex-col items-center justify-center gap-2 bg-primary-600 text-white rounded-2xl p-4 shadow-sm hover:bg-primary-700 active:scale-95 transition-all"
          >
            <CheckCircle className="h-8 w-8" />
            <span className="font-semibold">Mark Attendance</span>
          </button>
          
          <button 
            onClick={() => router.push("/owner/members")}
            className="flex flex-col items-center justify-center gap-2 bg-surface-secondary text-primary-700 rounded-2xl p-4 border border-border-light hover:bg-primary-50 active:scale-95 transition-all"
          >
            <Plus className="h-8 w-8" />
            <span className="font-semibold">Add Member</span>
          </button>
        </div>

        <div className="flex gap-3">
          <button 
            onClick={() => router.push("/owner/extra-meals/new")}
            className="flex-1 flex items-center justify-center gap-2 bg-surface-secondary text-text-secondary rounded-2xl p-4 border border-border-light hover:bg-border-light active:scale-95 transition-all"
          >
            <Plus className="h-5 w-5" />
            <span className="font-semibold">Add Extra Meal</span>
          </button>
          <button 
            onClick={() => router.push("/owner/extra-meals")}
            className="flex items-center justify-center gap-2 bg-surface-secondary text-text-secondary rounded-2xl p-4 border border-border-light hover:bg-border-light active:scale-95 transition-all w-16 shrink-0"
            aria-label="View Extra Meals"
          >
            <List className="h-5 w-5" />
          </button>
        </div>

        {/* Stats Grid */}
        <div className="pt-2">
          <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide px-1 mb-3">
            This Month's Overview
          </h3>
          
          {isLoading ? (
            <div className="py-10 flex justify-center"><LoadingSpinner /></div>
          ) : (
            <div className="grid grid-cols-2 gap-3">
              <Card className="p-4 flex flex-col">
                <div className="flex items-center gap-2 text-text-muted mb-2">
                  <CheckCircle className="h-4 w-4 text-success-600" />
                  <span className="text-xs font-semibold">Today's Present</span>
                </div>
                <p className="text-2xl font-bold text-text-primary">{stats.todaysPresent}</p>
              </Card>

              <Card className="p-4 flex flex-col">
                <div className="flex items-center gap-2 text-text-muted mb-2">
                  <Users className="h-4 w-4 text-primary-600" />
                  <span className="text-xs font-semibold">Current Members</span>
                </div>
                <p className="text-2xl font-bold text-text-primary">{stats.currentMembers}</p>
              </Card>

              <Card className="p-4 flex flex-col">
                <div className="flex items-center gap-2 text-text-muted mb-2">
                  <IndianRupee className="h-4 w-4 text-success-600" />
                  <span className="text-xs font-semibold">Money Collected</span>
                </div>
                <p className="text-2xl font-bold text-success-600">₹{stats.moneyCollected.toLocaleString()}</p>
              </Card>

              <Card className="p-4 flex flex-col">
                <div className="flex items-center gap-2 text-text-muted mb-2">
                  <Clock className="h-4 w-4 text-warning-600" />
                  <span className="text-xs font-semibold">Money to Collect</span>
                </div>
                <p className="text-2xl font-bold text-error-600">₹{stats.moneyToCollect.toLocaleString()}</p>
              </Card>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
