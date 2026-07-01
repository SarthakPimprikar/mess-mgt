"use client";

import { useEffect, useState, use } from "react";
import { useRouter } from "next/navigation";
import { PageHeader, Card, Button, LoadingSpinner, ConfirmDialog } from "@/components/ui";
import { Phone, MapPin, Calendar, FileText, Ban, User, IndianRupee } from "lucide-react";
import { PaymentHistory } from "@/components/owner/payments/PaymentHistory";
import { toast } from "sonner";
import type { IMember } from "@/types";

export default function MemberDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const { id } = use(params);
  
  const [member, setMember] = useState<(IMember & { _id: string }) | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDisabling, setIsDisabling] = useState(false);
  const [isConfirmOpen, setIsConfirmOpen] = useState(false);

  useEffect(() => {
    const fetchMember = async () => {
      try {
        const res = await fetch(`/api/owner/members/${id}`);
        const json = await res.json();
        
        if (json.success) {
          setMember(json.data);
        } else {
          toast.error(json.message || "Member not found");
          router.push("/owner/members");
        }
      } catch (error) {
        toast.error("Network error");
        router.push("/owner/members");
      } finally {
        setIsLoading(false);
      }
    };
    
    fetchMember();
  }, [id, router]);

  const handleDisable = () => {
    setIsConfirmOpen(true);
  };

  const executeDisable = async () => {
    setIsConfirmOpen(false);
    setIsDisabling(true);
    try {
      const res = await fetch(`/api/owner/members/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ isActive: false }),
      });
      
      const json = await res.json();
      if (json.success) {
        toast.success("Member disabled successfully");
        router.push("/owner/members");
      } else {
        toast.error(json.message || "Failed to disable member");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsDisabling(false);
    }
  };

  if (isLoading) {
    return (
      <div className="flex-1 flex flex-col">
        <PageHeader title="Member Details" showBack onBack={() => router.back()} />
        <div className="flex-1 flex items-center justify-center">
          <LoadingSpinner size="lg" />
        </div>
      </div>
    );
  }

  if (!member) return null;

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in relative z-50 min-h-screen pb-20">
      <PageHeader
        title="Member Info"
        showBack
        onBack={() => router.back()}
      />
      
      <div className="px-4 py-6 space-y-6">
        
        {/* Profile Card */}
        <Card className="p-6 flex flex-col items-center text-center">
          <div className="w-20 h-20 bg-primary-100 rounded-full flex items-center justify-center mb-4">
            <User className="h-10 w-10 text-primary-600" />
          </div>
          <h2 className="text-2xl font-bold text-text-primary mb-1">{member.name}</h2>
          <div className="flex items-center text-text-muted gap-2">
            <Phone className="h-4 w-4" />
            <span className="font-medium text-lg">{member.phone}</span>
          </div>
          
          <div className="mt-4 flex flex-wrap gap-2 justify-center">
            <div className="px-3 py-1 bg-surface-secondary text-text-secondary font-semibold rounded-full capitalize">
              {member.mealPackage === "both" ? "Lunch + Dinner" : `${member.mealPackage} Only`}
            </div>
            <div className="px-3 py-1 bg-primary-50 text-primary-700 font-semibold rounded-full capitalize">
              {member.paymentType || member.planType || "Monthly"}
            </div>
          </div>
        </Card>

        {/* Details List */}
        <Card className="divide-y divide-border-light">
          {member.roomNumber && (
            <div className="p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center shrink-0">
                <MapPin className="h-5 w-5 text-text-secondary" />
              </div>
              <div>
                <p className="text-sm text-text-muted">Room</p>
                <p className="font-semibold text-text-primary">{member.roomNumber}</p>
              </div>
            </div>
          )}

          <div className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center shrink-0">
              <Calendar className="h-5 w-5 text-text-secondary" />
            </div>
            <div>
              <p className="text-sm text-text-muted">Joining Date</p>
              <p className="font-semibold text-text-primary">
                {new Date(member.joiningDate).toLocaleDateString('en-IN', {
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </p>
            </div>
          </div>

          <div className="p-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center shrink-0">
              <IndianRupee className="h-5 w-5 text-text-secondary" />
            </div>
            <div>
              <p className="text-sm text-text-muted">Fee Amount</p>
              <p className="font-semibold text-text-primary">₹{member.feeAmount ?? member.monthlyFee ?? 0}</p>
            </div>
          </div>

          {member.notes && (
            <div className="p-4 flex items-start gap-4">
              <div className="w-10 h-10 rounded-full bg-surface-secondary flex items-center justify-center shrink-0">
                <FileText className="h-5 w-5 text-text-secondary" />
              </div>
              <div>
                <p className="text-sm text-text-muted">Notes</p>
                <p className="font-medium text-text-primary whitespace-pre-wrap">{member.notes}</p>
              </div>
            </div>
          )}
        </Card>

        {/* Payment History */}
        <div className="mt-6">
          <PaymentHistory memberId={member._id} />
        </div>

        {/* Actions */}
        <div className="space-y-3 pt-2">
          {/* We will leave Edit Member as a placeholder for now since user only asked for actions without specific edit page route, but we have the PUT API for it. We'll wire it to a toast for now or just disabled */}
          <Button
            variant="outline"
            fullWidth
            size="lg"
            onClick={() => toast.info("Edit feature coming soon!")}
          >
            Edit Member
          </Button>

          <Button
            variant="outline"
            fullWidth
            size="lg"
            leftIcon={<Ban className="h-5 w-5" />}
            className="text-error-600 border-error-200 hover:bg-error-50"
            onClick={handleDisable}
            isLoading={isDisabling}
          >
            Disable Member
          </Button>
        </div>

        <ConfirmDialog
          isOpen={isConfirmOpen}
          title="Disable Member"
          description="Are you sure you want to disable this member? They will no longer appear in daily attendance."
          confirmText="Disable"
          isDestructive={true}
          onConfirm={executeDisable}
          onCancel={() => setIsConfirmOpen(false)}
        />
      </div>
    </div>
  );
}
