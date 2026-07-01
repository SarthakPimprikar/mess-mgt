"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, LoadingSpinner, Skeleton } from "@/components/ui";
import { toast } from "sonner";
import { ExtraMealCard } from "@/components/owner/extra-meals/ExtraMealCard";
import { ExtraMealSummary } from "@/components/owner/extra-meals/ExtraMealSummary";
import { Plus } from "lucide-react";

export default function ExtraMealsPage() {
  const router = useRouter();
  const [meals, setMeals] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchExtraMeals = async () => {
      try {
        const res = await fetch("/api/owner/extra-meals");
        const json = await res.json();
        
        if (json.success) {
          setMeals(json.data);
        } else {
          toast.error(json.message || "Failed to load extra meals");
        }
      } catch (error) {
        toast.error("Network error");
      } finally {
        setIsLoading(false);
      }
    };

    fetchExtraMeals();
  }, []);

  // Calculate stats for current month
  const currentMonth = new Date().getMonth();
  const currentYear = new Date().getFullYear();
  
  const thisMonthMeals = meals.filter((m) => {
    const d = new Date(m.date);
    return d.getMonth() === currentMonth && d.getFullYear() === currentYear;
  });

  const totalMeals = thisMonthMeals.reduce((sum, m) => sum + m.quantity, 0);
  const totalEarnings = thisMonthMeals.reduce((sum, m) => sum + m.amount, 0);

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in relative min-h-screen pb-24">
      <PageHeader title="Extra Meals" />

      <div className="px-4 py-4">
        {isLoading ? (
          <div className="space-y-4">
            <Skeleton className="h-24 w-full rounded-2xl" />
            <div className="space-y-3 pt-4">
              <Skeleton className="h-6 w-32" />
              {[1, 2, 3].map(i => (
                <Skeleton key={i} className="h-20 w-full rounded-xl" />
              ))}
            </div>
          </div>
        ) : (
          <>
            <ExtraMealSummary totalMeals={totalMeals} totalEarnings={totalEarnings} />

            <div className="space-y-3">
              <h3 className="text-sm font-semibold text-text-secondary uppercase tracking-wide px-1 mb-2">
                Recent Entries
              </h3>
              
              {meals.length === 0 ? (
                <div className="py-10 text-center text-text-muted">
                  No extra meals recorded yet.
                </div>
              ) : (
                meals.map((meal) => (
                  <ExtraMealCard key={meal._id} meal={meal} />
                ))
              )}
            </div>
          </>
        )}
      </div>

      {/* Floating Action Button */}
      {!isLoading && (
        <div className="fixed bottom-[84px] right-4 left-4 max-w-lg mx-auto flex justify-end pointer-events-none z-40">
          <button
            onClick={() => router.push("/owner/extra-meals/new")}
            className="flex items-center justify-center w-14 h-14 bg-primary-600 text-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] pointer-events-auto hover:bg-primary-700 active:scale-95 transition-all"
            aria-label="Add Extra Meal"
          >
            <Plus className="h-7 w-7" />
          </button>
        </div>
      )}
    </div>
  );
}
