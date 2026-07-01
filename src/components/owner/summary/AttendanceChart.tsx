"use client";

import { Card } from "@/components/ui";

interface AttendanceChartProps {
  lunchCount: number;
  dinnerCount: number;
}

export function AttendanceChart({ lunchCount, dinnerCount }: AttendanceChartProps) {
  const total = lunchCount + dinnerCount;
  
  // Prevent division by zero
  const lunchPct = total === 0 ? 0 : Math.round((lunchCount / total) * 100);
  const dinnerPct = total === 0 ? 0 : Math.round((dinnerCount / total) * 100);

  return (
    <Card className="p-5 border border-border-light shadow-sm">
      <h3 className="text-sm font-bold text-text-secondary mb-4 uppercase tracking-wide">
        Lunch vs Dinner Attendance
      </h3>

      {total === 0 ? (
        <div className="py-6 text-center text-text-muted text-sm font-medium">
          No attendance data for this month.
        </div>
      ) : (
        <div className="space-y-4">
          <div>
            <div className="flex justify-between text-sm font-bold mb-1">
              <span className="text-text-primary">🍛 Lunch</span>
              <span className="text-primary-600">{lunchCount} ({lunchPct}%)</span>
            </div>
            <div className="w-full bg-surface-secondary rounded-full h-3 overflow-hidden">
              <div 
                className="bg-primary-500 h-full rounded-full transition-all duration-1000" 
                style={{ width: `${lunchPct}%` }}
              />
            </div>
          </div>

          <div>
            <div className="flex justify-between text-sm font-bold mb-1">
              <span className="text-text-primary">🌙 Dinner</span>
              <span className="text-purple-600">{dinnerCount} ({dinnerPct}%)</span>
            </div>
            <div className="w-full bg-surface-secondary rounded-full h-3 overflow-hidden">
              <div 
                className="bg-purple-500 h-full rounded-full transition-all duration-1000" 
                style={{ width: `${dinnerPct}%` }}
              />
            </div>
          </div>
        </div>
      )}
    </Card>
  );
}
