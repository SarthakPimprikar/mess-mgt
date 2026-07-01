"use client";

import { CalendarX } from "lucide-react";

export function AttendanceEmptyState({ mealType }: { mealType: string }) {
  return (
    <div className="flex flex-col items-center justify-center py-20 text-center px-4">
      <div className="w-20 h-20 rounded-full bg-primary-50 flex items-center justify-center mb-5">
        <CalendarX className="h-10 w-10 text-primary-500" />
      </div>
      <h3 className="text-xl font-bold text-text-primary mb-2">
        No members available
      </h3>
      <p className="text-sm text-text-muted max-w-[250px]">
        You do not have any members subscribed to {mealType} right now.
      </p>
    </div>
  );
}
