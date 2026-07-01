"use client";

import { Button } from "@/components/ui";

interface StickySaveButtonProps {
  mealType: "lunch" | "dinner";
  onSave: () => void;
  isLoading?: boolean;
  isDisabled?: boolean;
}

export function StickySaveButton({ mealType, onSave, isLoading, isDisabled }: StickySaveButtonProps) {
  return (
    <div className="fixed bottom-[80px] left-0 right-0 z-40 bg-surface/80 backdrop-blur-md border-t border-border-light pb-2 pt-3 px-4">
      <div className="max-w-lg mx-auto">
        <Button
          fullWidth
          size="lg"
          onClick={onSave}
          isLoading={isLoading}
          disabled={isDisabled}
          className="shadow-lg h-14 text-lg"
        >
          Save {mealType === "lunch" ? "Lunch" : "Dinner"} Attendance
        </Button>
      </div>
    </div>
  );
}
