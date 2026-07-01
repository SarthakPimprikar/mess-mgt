"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, LoadingSpinner, Button, Skeleton } from "@/components/ui";
import { MenuCard } from "@/components/owner/menu/MenuCard";
import { MenuEditor } from "@/components/owner/menu/MenuEditor";
import { toast } from "sonner";
import { Check } from "lucide-react";

export default function MenuPage() {
  const router = useRouter();
  
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  const [lunchItems, setLunchItems] = useState<string[]>([]);
  const [dinnerItems, setDinnerItems] = useState<string[]>([]);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const res = await fetch("/api/owner/menu/today");
        const json = await res.json();
        if (json.success && json.data) {
          setLunchItems(json.data.lunchItems || []);
          setDinnerItems(json.data.dinnerItems || []);
        }
      } catch (error) {
        toast.error("Failed to load today's menu");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMenu();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    try {
      const res = await fetch("/api/owner/menu/today", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ lunchItems, dinnerItems }),
      });
      const json = await res.json();
      
      if (json.success) {
        toast.success("Menu updated successfully!");
        setIsEditing(false);
      } else {
        toast.error(json.message || "Failed to update menu");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in min-h-screen">
      <PageHeader 
        title="Today's Menu" 
        showBack 
        onBack={() => router.back()} 
      />

      <div className="flex-1 overflow-y-auto px-4 py-6">
        {isLoading ? (
          <div className="space-y-6">
            {[1, 2].map(i => (
              <div key={i} className="bg-surface rounded-xl border border-border-light p-5 shadow-card">
                <Skeleton className="h-6 w-32 mb-4" />
                <div className="flex gap-2 flex-wrap">
                  {[1, 2, 3].map(j => (
                    <Skeleton key={j} className="h-8 w-24 rounded-full" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-6">
            {!isEditing ? (
              <>
                <MenuCard
                  title="Lunch"
                  icon="🍛"
                  items={lunchItems}
                  onEdit={() => setIsEditing(true)}
                />
                <MenuCard
                  title="Dinner"
                  icon="🌙"
                  items={dinnerItems}
                  onEdit={() => setIsEditing(true)}
                />
              </>
            ) : (
              <div className="bg-white rounded-2xl p-5 shadow-sm border border-border-light space-y-8 animate-fade-in">
                <MenuEditor
                  title="Lunch"
                  icon="🍛"
                  items={lunchItems}
                  onChange={setLunchItems}
                />
                <div className="h-px bg-border-light" />
                <MenuEditor
                  title="Dinner"
                  icon="🌙"
                  items={dinnerItems}
                  onChange={setDinnerItems}
                />
                
                <div className="pt-2">
                  <Button
                    onClick={handleSave}
                    fullWidth
                    size="lg"
                    isLoading={isSaving}
                    leftIcon={<Check className="w-5 h-5" />}
                  >
                    Save Today's Menu
                  </Button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
