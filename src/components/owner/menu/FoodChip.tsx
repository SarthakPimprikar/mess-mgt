"use client";

import { X } from "lucide-react";

interface FoodChipProps {
  label: string;
  onRemove?: () => void;
}

export function FoodChip({ label, onRemove }: FoodChipProps) {
  return (
    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-surface-secondary text-text-primary rounded-xl font-medium shadow-sm border border-border-light">
      <span>{label}</span>
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className="p-0.5 rounded-full hover:bg-border-light active:scale-95 transition-all text-text-secondary hover:text-error-600"
          aria-label={`Remove ${label}`}
        >
          <X className="w-3.5 h-3.5" />
        </button>
      )}
    </div>
  );
}
