"use client";

import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, LoadingSpinner, Skeleton } from "@/components/ui";
import { SummaryCard } from "@/components/owner/summary/SummaryCard";
import { MonthlySelector } from "@/components/owner/summary/MonthlySelector";
import { AttendanceChart } from "@/components/owner/summary/AttendanceChart";
import { toast } from "sonner";
import { IndianRupee, Users, Clock, Plus, TrendingUp } from "lucide-react";

export default function MonthlySummaryPage() {
  const router = useRouter();

  const [month, setMonth] = useState(new Date().getMonth() + 1);
  const [year, setYear] = useState(new Date().getFullYear());
  const [isLoading, setIsLoading] = useState(true);
  const [stats, setStats] = useState<any>(null);

  const fetchSummary = useCallback(async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/owner/summary/monthly?month=${month}&year=${year}`);
      const json = await res.json();
      if (json.success) {
        setStats(json.data);
      } else {
        toast.error(json.message || "Failed to load summary");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsLoading(false);
    }
  }, [month, year]);

  useEffect(() => {
    fetchSummary();
  }, [fetchSummary]);

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in min-h-screen">
      <PageHeader 
        title="Monthly Summary" 
        showBack 
        onBack={() => router.back()} 
      />

      <div className="flex-1 overflow-y-auto px-4 py-6 space-y-8">
        
        <MonthlySelector 
          selectedMonth={month}
          selectedYear={year}
          onChange={(m, y) => {
            setMonth(m);
            setYear(y);
          }}
        />

        {isLoading ? (
          <div className="space-y-8">
            <div className="grid grid-cols-2 gap-3">
              {[1, 2].map(i => (
                <Skeleton key={i} className="h-28 w-full rounded-xl" />
              ))}
            </div>
            <Skeleton className="h-40 w-full rounded-xl" />
            <div className="grid grid-cols-2 gap-3">
              {[1, 2, 3, 4].map(i => (
                <Skeleton key={i} className="h-24 w-full rounded-xl" />
              ))}
            </div>
          </div>
        ) : !stats ? (
          <div className="py-10 text-center text-text-muted">No data available.</div>
        ) : (
          <div className="space-y-8 animate-fade-in">

            {/* TOP CARDS */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wide px-1">
                Overview
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <SummaryCard
                  title="Total Earnings"
                  value={`₹${stats.totalEarnings.toLocaleString()}`}
                  variant="primary"
                  icon={<TrendingUp className="w-4 h-4" />}
                  subtitle="From all sources"
                />
                <SummaryCard
                  title="Members"
                  value={stats.currentMembers}
                  variant="default"
                  icon={<Users className="w-4 h-4" />}
                  subtitle="Active this month"
                />
              </div>
            </section>

            {/* CHART */}
            <AttendanceChart 
              lunchCount={stats.attendance.totalLunch} 
              dinnerCount={stats.attendance.totalDinner} 
            />

            {/* ATTENDANCE SECTION */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wide px-1">
                Attendance Details
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <SummaryCard
                  title="Total Lunch"
                  value={stats.attendance.totalLunch}
                  variant="default"
                />
                <SummaryCard
                  title="Total Dinner"
                  value={stats.attendance.totalDinner}
                  variant="default"
                />
                <SummaryCard
                  title="Avg Members"
                  value={stats.attendance.avgMembersPerMeal}
                  subtitle="per meal"
                  variant="default"
                />
              </div>
            </section>

            {/* PAYMENTS SECTION */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wide px-1">
                Member Payments
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <SummaryCard
                  title="Money Received"
                  value={`₹${stats.payments.moneyReceived.toLocaleString()}`}
                  variant="success"
                  icon={<IndianRupee className="w-4 h-4" />}
                />
                <SummaryCard
                  title="Money Pending"
                  value={`₹${stats.payments.moneyPending.toLocaleString()}`}
                  variant="error"
                  icon={<Clock className="w-4 h-4" />}
                />
                <SummaryCard
                  title="Members Pending"
                  value={stats.payments.membersPending}
                  variant="warning"
                />
              </div>
            </section>

            {/* EXTRA MEALS SECTION */}
            <section className="space-y-3">
              <h2 className="text-sm font-bold text-text-secondary uppercase tracking-wide px-1">
                Extra Meals
              </h2>
              <div className="grid grid-cols-2 gap-3">
                <SummaryCard
                  title="Total Extra"
                  value={stats.extraMeals.totalExtraMeals}
                  variant="default"
                  icon={<Plus className="w-4 h-4" />}
                />
                <SummaryCard
                  title="Extra Earnings"
                  value={`₹${stats.extraMeals.extraMealsEarnings.toLocaleString()}`}
                  variant="success"
                  icon={<IndianRupee className="w-4 h-4" />}
                />
              </div>
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
