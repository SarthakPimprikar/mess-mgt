"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { receivePaymentSchema, type ReceivePaymentInput } from "@/validations";
import { Input, Button } from "@/components/ui";
import { IndianRupee, FileText } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

interface ReceivePaymentFormProps {
  memberId: string;
  memberName: string;
  pendingAmount: number;
}

export function ReceivePaymentForm({ memberId, memberName, pendingAmount }: ReceivePaymentFormProps) {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(receivePaymentSchema),
    defaultValues: {
      memberId,
      amount: pendingAmount > 0 ? pendingAmount : "",
      paymentMethod: "cash",
      notes: "",
    },
  });

  const paymentMethod = watch("paymentMethod");

  const onSubmit = async (data: ReceivePaymentInput) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/owner/payments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const json = await res.json();
      if (json.success) {
        toast.success(json.message);
        router.back();
        router.refresh();
      } else {
        toast.error(json.message || "Failed to record payment");
      }
    } catch (error) {
      toast.error("Network error");
    } finally {
      setIsSubmitting(false);
    }
  };

  const methods = [
    { id: "cash", label: "Cash" },
    { id: "upi", label: "UPI" },
    { id: "bank", label: "Bank" },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-6">
      <div className="space-y-4">
        <Input
          label="Amount"
          type="number"
          inputMode="numeric"
          placeholder="₹ Amount received"
          leftIcon={<IndianRupee className="h-5 w-5" />}
          error={errors.amount?.message as string}
          {...register("amount")}
        />
        
        <div className="space-y-2 pt-2">
          <label className="block text-sm font-medium text-text-primary mb-1">
            Payment Method
          </label>
          <div className="grid grid-cols-3 gap-2">
            {methods.map((method) => (
              <button
                key={method.id}
                type="button"
                onClick={() => setValue("paymentMethod", method.id)}
                className={`py-4 rounded-xl border-2 font-bold capitalize transition-all ${
                  paymentMethod === method.id 
                    ? "border-primary-600 bg-primary-50 text-primary-700" 
                    : "border-border-light bg-surface-secondary text-text-secondary"
                }`}
              >
                {method.label}
              </button>
            ))}
          </div>
        </div>

        <Input
          label="Notes (Optional)"
          placeholder="E.g. Paid for August"
          leftIcon={<FileText className="h-5 w-5" />}
          error={errors.notes?.message as string}
          {...register("notes")}
        />
      </div>

      <div className="pt-4">
        <Button
          type="submit"
          fullWidth
          size="lg"
          isLoading={isSubmitting}
        >
          Save Payment
        </Button>
      </div>
    </form>
  );
}
