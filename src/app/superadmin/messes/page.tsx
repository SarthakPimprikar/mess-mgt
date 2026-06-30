"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, Card, LoadingSpinner, Button } from "@/components/ui";
import { Building2, Phone, User, Plus, ShieldBan } from "lucide-react";
import { toast } from "sonner";

interface MessWithOwner {
  _id: string;
  name: string;
  address: string;
  isActive: boolean;
  ownerId: {
    _id: string;
    name: string;
    phone: string;
  };
}

export default function ManageMessesPage() {
  const router = useRouter();
  const [messes, setMesses] = useState<MessWithOwner[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const fetchMesses = async () => {
      try {
        const res = await fetch("/api/superadmin/messes");
        const json = await res.json();
        if (json.success) {
          setMesses(json.data);
        } else {
          toast.error(json.message || "Failed to load messes");
        }
      } catch (error) {
        toast.error("Network error");
      } finally {
        setIsLoading(false);
      }
    };
    fetchMesses();
  }, []);

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in">
      <PageHeader
        title="All Messes"
        showBack
        onBack={() => router.push("/superadmin/home")}
      />

      <div className="flex-1 px-4 py-6 space-y-4">
        {isLoading ? (
          <div className="py-20 flex justify-center">
            <LoadingSpinner />
          </div>
        ) : messes.length === 0 ? (
          <div className="text-center py-20">
            <Building2 className="h-16 w-16 text-border-dark mx-auto mb-4" />
            <p className="text-text-secondary text-lg font-medium">No messes found</p>
            <p className="text-text-muted text-sm mt-1 mb-6">Create the first mess to get started</p>
            <Button onClick={() => router.push("/superadmin/messes/new")}>
              Add New Mess
            </Button>
          </div>
        ) : (
          <div className="space-y-4 pb-20">
            {messes.map((mess) => (
              <Card key={mess._id} className="p-4 flex flex-col gap-4">
                {/* Header */}
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h3 className="text-lg font-bold text-text-primary mb-1">{mess.name}</h3>
                    <div className="flex items-center text-sm text-text-muted gap-1">
                      <User className="h-4 w-4" />
                      <span>{mess.ownerId?.name || "No Owner"}</span>
                    </div>
                    <div className="flex items-center text-sm text-text-muted gap-1 mt-1">
                      <Phone className="h-4 w-4" />
                      <span>{mess.ownerId?.phone || "N/A"}</span>
                    </div>
                  </div>
                  <div className={`px-2 py-1 rounded-md text-xs font-semibold ${mess.isActive ? 'bg-success-50 text-success-700' : 'bg-error-50 text-error-700'}`}>
                    {mess.isActive ? "Active" : "Disabled"}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2 border-t border-border-light">
                  <Button variant="outline" fullWidth className="h-10">
                    View
                  </Button>
                  <Button 
                    variant="outline" 
                    fullWidth 
                    className="h-10 text-error-600 border-error-200 hover:bg-error-50"
                  >
                    Disable
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {/* Floating Action Button */}
      {!isLoading && messes.length > 0 && (
        <div className="fixed bottom-6 right-4 left-4 max-w-lg mx-auto flex justify-end pointer-events-none">
          <button
            onClick={() => router.push("/superadmin/messes/new")}
            className="flex items-center justify-center w-14 h-14 bg-primary-600 text-white rounded-2xl shadow-lg pointer-events-auto hover:bg-primary-700 active:scale-95 transition-all"
            aria-label="Add Mess"
          >
            <Plus className="h-7 w-7" />
          </button>
        </div>
      )}
    </div>
  );
}
