"use client";

import { Card } from "@/components/ui";
import { FoodChip } from "./FoodChip";
import { Edit2 } from "lucide-react";

interface MenuCardProps {
  title: string;
  items: string[];
  icon: string;
  onEdit: () => void;
}

export function MenuCard({ title, items, icon, onEdit }: MenuCardProps) {
  return (
    <Card className="p-4 flex flex-col gap-4 border border-border-light shadow-sm relative overflow-hidden">
      <div className="absolute top-0 right-0 w-24 h-24 bg-primary-50 rounded-bl-full -z-10 opacity-50" />
      
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-text-primary flex items-center gap-2">
          <span>{icon}</span> {title}
        </h3>
        <button
          onClick={onEdit}
          className="flex items-center gap-1 text-sm font-bold text-primary-600 bg-primary-50 px-3 py-1.5 rounded-lg hover:bg-primary-100 active:scale-95 transition-all"
        >
          <Edit2 className="w-4 h-4" />
          Edit
        </button>
      </div>

      <div className="min-h-[60px]">
        {items.length === 0 ? (
          <p className="text-text-muted italic text-sm">No items added yet.</p>
        ) : (
          <div className="flex flex-wrap gap-2">
            {items.map((item, idx) => (
              <FoodChip key={idx} label={item} />
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
