"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, LoadingSpinner, Skeleton } from "@/components/ui";
import { Plus } from "lucide-react";
import { toast } from "sonner";
import type { IMember } from "@/types";

import { MemberCard } from "@/components/owner/members/MemberCard";
import { MemberEmptyState } from "@/components/owner/members/MemberEmptyState";
import { MemberFilters } from "@/components/owner/members/MemberFilters";

export default function MembersListingPage() {
  const router = useRouter();
  const [members, setMembers] = useState<(IMember & { _id: string })[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [planFilter, setPlanFilter] = useState("all");

  const fetchMembers = async (search = "", plan = "all") => {
    setIsLoading(true);
    try {
      const url = new URL("/api/owner/members", window.location.origin);
      if (search) url.searchParams.append("search", search);
      if (plan && plan !== "all") url.searchParams.append("paymentType", plan);

      const res = await fetch(url.toString());
      const json = await res.json();
      
      if (json.success) {
        setMembers(json.data);
      } else {
        toast.error(json.message || "Failed to load members");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers(searchTerm, planFilter);
  }, [searchTerm, planFilter]);

  const hasNoMembersEver = members.length === 0 && !searchTerm && planFilter === "all";

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in relative min-h-screen">
      <PageHeader title="Members" />

      <div className="flex-1 px-4 py-4 flex flex-col">
        {!isLoading && hasNoMembersEver ? (
          <MemberEmptyState />
        ) : (
          <>
            <MemberFilters 
              onSearch={setSearchTerm} 
              onFilterPlan={setPlanFilter} 
            />

            {isLoading ? (
              <div className="space-y-3 pb-24">
                {[1, 2, 3, 4].map((i) => (
                  <div key={i} className="bg-surface rounded-xl border border-border-light p-4 shadow-card">
                    <div className="flex justify-between items-start mb-3">
                      <div className="flex flex-col gap-2 w-1/2">
                        <Skeleton className="h-5 w-3/4" />
                        <Skeleton className="h-4 w-1/2" />
                      </div>
                      <Skeleton className="h-6 w-16 rounded-full" />
                    </div>
                    <div className="flex gap-2">
                      <Skeleton className="h-6 w-20 rounded-full" />
                      <Skeleton className="h-6 w-20 rounded-full" />
                    </div>
                  </div>
                ))}
              </div>
            ) : members.length === 0 ? (
              <div className="py-20 text-center text-text-muted">
                No members found matching your search.
              </div>
            ) : (
              <div className="space-y-3 pb-24">
                {members.map((member) => (
                  <MemberCard key={member._id} member={member} />
                ))}
              </div>
            )}
          </>
        )}
      </div>

      {/* Floating Action Button */}
      {(!hasNoMembersEver || isLoading) && (
        <div className="fixed bottom-[84px] right-4 left-4 max-w-lg mx-auto flex justify-end pointer-events-none z-40">
          <button
            onClick={() => router.push("/owner/members/new")}
            className="flex items-center justify-center w-14 h-14 bg-primary-600 text-white rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.12)] pointer-events-auto hover:bg-primary-700 active:scale-95 transition-all"
            aria-label="Add Member"
          >
            <Plus className="h-7 w-7" />
          </button>
        </div>
      )}
    </div>
  );
}
