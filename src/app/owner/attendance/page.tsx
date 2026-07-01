"use client";

import { useState, useEffect, useMemo } from "react";
import { PageHeader, Skeleton } from "@/components/ui";
import { toast } from "sonner";
import { MealSelector } from "@/components/owner/attendance/MealSelector";
import { AttendanceCard, type AttendanceMember } from "@/components/owner/attendance/AttendanceCard";
import { AttendanceEmptyState } from "@/components/owner/attendance/AttendanceEmptyState";
import { StickySaveButton } from "@/components/owner/attendance/StickySaveButton";

export default function AttendancePage() {
  const [mealType, setMealType] = useState<"lunch" | "dinner">("lunch");
  const [date, setDate] = useState(() => new Date().toISOString().split("T")[0]);
  const [members, setMembers] = useState<AttendanceMember[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const fetchAttendance = async (selectedDate: string, selectedMeal: "lunch" | "dinner") => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/owner/attendance?date=${selectedDate}&mealType=${selectedMeal}`);
      const json = await res.json();
      
      if (json.success) {
        setMembers(json.data);
      } else {
        toast.error(json.message || "Failed to load attendance");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAttendance(date, mealType);
  }, [date, mealType]);

  const handleToggle = (id: string, currentStatus: boolean | null) => {
    setMembers((prev) => 
      prev.map((m) => {
        if (m._id !== id) return m;
        // Toggle logic: null -> true -> false -> true
        const nextStatus = currentStatus === null ? true : !currentStatus;
        return { ...m, present: nextStatus };
      })
    );
  };

  const handleSave = async () => {
    // Only save members that have been explicitly marked (not null)
    const recordsToSave = members
      .filter((m) => m.present !== null)
      .map((m) => ({ memberId: m._id, present: m.present }));

    if (recordsToSave.length === 0) {
      toast.info("No attendance marked to save");
      return;
    }

    setIsSaving(true);
    try {
      const res = await fetch("/api/owner/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          date,
          mealType,
          records: recordsToSave,
        }),
      });

      const json = await res.json();
      if (json.success) {
        toast.success(json.message);
      } else {
        toast.error(json.message || "Failed to save attendance");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsSaving(false);
    }
  };

  const todayStr = useMemo(() => {
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric"
    });
  }, [date]);

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in relative min-h-screen pb-40">
      <PageHeader title="Attendance" />

      <div className="px-4 py-4">
        <div className="flex flex-col items-center justify-center mb-6">
          <span className="text-sm font-semibold text-text-muted uppercase tracking-wider mb-1">
            Today
          </span>
          <h2 className="text-2xl font-extrabold text-text-primary">
            {todayStr}
          </h2>
        </div>

        <MealSelector selected={mealType} onSelect={setMealType} />

        {isLoading ? (
          <div className="space-y-3">
            {[1, 2, 3, 4, 5].map((i) => (
              <div key={i} className="bg-surface rounded-xl border border-border-light p-4 shadow-card flex items-center justify-between">
                <div className="flex gap-4 items-center">
                  <Skeleton className="w-10 h-10 rounded-full" />
                  <div className="space-y-2">
                    <Skeleton className="h-5 w-32" />
                    <Skeleton className="h-4 w-20" />
                  </div>
                </div>
                <Skeleton className="w-8 h-8 rounded-full" />
              </div>
            ))}
          </div>
        ) : members.length === 0 ? (
          <AttendanceEmptyState mealType={mealType} />
        ) : (
          <div className="space-y-3">
            <p className="text-sm font-semibold text-text-secondary mb-2 px-1">
              Tap a card to mark present/absent
            </p>
            {members.map((member) => (
              <AttendanceCard 
                key={member._id} 
                member={member} 
                onToggle={handleToggle}
              />
            ))}
          </div>
        )}
      </div>

      {members.length > 0 && !isLoading && (
        <StickySaveButton 
          mealType={mealType}
          onSave={handleSave}
          isLoading={isSaving}
          isDisabled={members.filter(m => m.present !== null).length === 0}
        />
      )}
    </div>
  );
}
