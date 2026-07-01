"use client";

interface MealSelectorProps {
  selected: "lunch" | "dinner";
  onSelect: (meal: "lunch" | "dinner") => void;
}

export function MealSelector({ selected, onSelect }: MealSelectorProps) {
  return (
    <div className="flex gap-3 px-4 mb-4">
      <button
        onClick={() => onSelect("lunch")}
        className={`flex-1 flex flex-col items-center justify-center py-4 rounded-2xl border-2 transition-all min-h-[80px] ${
          selected === "lunch"
            ? "border-primary-600 bg-primary-50 text-primary-700 shadow-sm"
            : "border-border-light bg-surface-secondary text-text-secondary hover:bg-border-light"
        }`}
      >
        <span className="text-2xl mb-1">🍛</span>
        <span className="font-bold">Lunch</span>
      </button>

      <button
        onClick={() => onSelect("dinner")}
        className={`flex-1 flex flex-col items-center justify-center py-4 rounded-2xl border-2 transition-all min-h-[80px] ${
          selected === "dinner"
            ? "border-primary-600 bg-primary-50 text-primary-700 shadow-sm"
            : "border-border-light bg-surface-secondary text-text-secondary hover:bg-border-light"
        }`}
      >
        <span className="text-2xl mb-1">🌙</span>
        <span className="font-bold">Dinner</span>
      </button>
    </div>
  );
}
