"use client";

import { Card } from "@/components/ui";
import { Check, X } from "lucide-react";

export interface AttendanceMember {
  _id: string;
  name: string;
  roomNumber?: string;
  paymentType: string;
  mealPackage: string;
  present: boolean | null;
}

interface AttendanceCardProps {
  member: AttendanceMember;
  onToggle: (id: string, currentStatus: boolean | null) => void;
}

export function AttendanceCard({ member, onToggle }: AttendanceCardProps) {
  const isPresent = member.present === true;
  const isAbsent = member.present === false;
  const isUnmarked = member.present === null;

  return (
    <Card 
      hoverable 
      className={`p-4 flex items-center justify-between cursor-pointer transition-colors min-h-[80px] ${
        isPresent ? "bg-success-50 border-success-200" : 
        isAbsent ? "bg-error-50 border-error-200" : 
        "bg-white"
      }`}
      onClick={() => onToggle(member._id, member.present)}
    >
      <div className="flex-1 flex items-center gap-4">
        {/* Checkbox Icon Indicator */}
        <div className={`w-8 h-8 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${
          isPresent ? "bg-success-500 border-success-500 text-white" :
          isAbsent ? "bg-error-500 border-error-500 text-white" :
          "border-border-light bg-surface-secondary text-transparent"
        }`}>
          {isPresent && <Check className="w-5 h-5" />}
          {isAbsent && <X className="w-5 h-5" />}
        </div>

        <div>
          <h3 className={`text-lg font-bold mb-0.5 ${
            isPresent ? "text-success-800" :
            isAbsent ? "text-error-800" :
            "text-text-primary"
          }`}>
            {member.name}
          </h3>
          
          <div className="flex flex-wrap gap-2 text-xs font-semibold">
            {member.roomNumber && (
              <span className="px-2 py-0.5 rounded-md bg-black/5 text-text-secondary">
                Room {member.roomNumber}
              </span>
            )}
            <span className="px-2 py-0.5 rounded-md bg-black/5 text-text-secondary capitalize">
              {member.paymentType}
            </span>
            <span className="px-2 py-0.5 rounded-md bg-black/5 text-text-secondary capitalize">
              {member.mealPackage === "both" ? "Lunch + Dinner" : `${member.mealPackage} Only`}
            </span>
          </div>
        </div>
      </div>
    </Card>
  );
}
