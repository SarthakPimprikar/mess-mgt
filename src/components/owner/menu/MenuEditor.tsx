"use client";

import { useState } from "react";
import { Input } from "@/components/ui";
import { FoodChip } from "./FoodChip";
import { Plus } from "lucide-react";

interface MenuEditorProps {
  title: string;
  icon: string;
  items: string[];
  onChange: (newItems: string[]) => void;
}

export function MenuEditor({ title, icon, items, onChange }: MenuEditorProps) {
  const [inputValue, setInputValue] = useState("");

  const handleAdd = () => {
    const val = inputValue.trim();
    if (!val) return;
    
    // Check if it already exists to avoid exact duplicates (case-insensitive)
    if (items.some((i) => i.toLowerCase() === val.toLowerCase())) {
      setInputValue("");
      return;
    }

    onChange([...items, val]);
    setInputValue("");
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAdd();
    }
  };

  const handleRemove = (itemToRemove: string) => {
    onChange(items.filter((item) => item !== itemToRemove));
  };

  return (
    <div className="space-y-4">
      <h3 className="text-lg font-bold text-text-primary flex items-center gap-2">
        <span>{icon}</span> {title}
      </h3>

      <div className="flex gap-2">
        <div className="flex-1">
          <Input
            placeholder="e.g. Dal Makhani"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyDown={handleKeyDown}
          />
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className="bg-text-primary text-white px-4 rounded-xl flex items-center justify-center hover:bg-text-secondary active:scale-95 transition-all"
        >
          <Plus className="w-6 h-6" />
        </button>
      </div>

      <div className="bg-surface-secondary/50 rounded-xl p-4 min-h-[100px] border border-border-light border-dashed">
        {items.length === 0 ? (
          <div className="h-full flex items-center justify-center text-text-muted text-sm italic">
            Add items to populate the menu
          </div>
        ) : (
          <div className="flex flex-wrap gap-2">
            {items.map((item, idx) => (
              <FoodChip
                key={idx}
                label={item}
                onRemove={() => handleRemove(item)}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
