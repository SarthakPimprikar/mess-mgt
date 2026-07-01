"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { extraMealSchema, type ExtraMealInput } from "@/validations";
import { Input, Button } from "@/components/ui";
import { IndianRupee, Hash, Calendar, FileText } from "lucide-react";
import { useState, useEffect } from "react";
import { toast } from "sonner";
import { useRouter } from "next/navigation";

export function ExtraMealForm() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(extraMealSchema),
    defaultValues: {
      date: new Date(),
      mealType: "lunch",
      quantity: 1,
      amount: "",
      paymentMethod: "cash",
      notes: "",
    },
  });

  const mealType = watch("mealType");
  const paymentMethod = watch("paymentMethod");
  const dateValue = watch("date");

  const [dateStr, setDateStr] = useState("");
  useEffect(() => {
    if (dateValue) {
      setDateStr(new Date(dateValue).toISOString().split('T')[0]);
    }
  }, [dateValue]);

  const onSubmit = async (data: ExtraMealInput) => {
    setIsSubmitting(true);
    try {
      const res = await fetch("/api/owner/extra-meals", {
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
        toast.error(json.message || "Failed to add extra meal");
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
          label="Date"
          type="date"
          leftIcon={<Calendar className="h-5 w-5" />}
          error={errors.date?.message as string}
          value={dateStr}
          onChange={(e) => setValue("date", new Date(e.target.value))}
        />

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary mb-1">
            Meal
          </label>
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setValue("mealType", "lunch")}
              className={`py-4 rounded-xl border-2 font-bold capitalize transition-all flex items-center justify-center gap-2 ${
                mealType === "lunch" 
                  ? "border-primary-600 bg-primary-50 text-primary-700" 
                  : "border-border-light bg-surface-secondary text-text-secondary"
              }`}
            >
              <span>🍛</span> Lunch
            </button>
            <button
              type="button"
              onClick={() => setValue("mealType", "dinner")}
              className={`py-4 rounded-xl border-2 font-bold capitalize transition-all flex items-center justify-center gap-2 ${
                mealType === "dinner" 
                  ? "border-primary-600 bg-primary-50 text-primary-700" 
                  : "border-border-light bg-surface-secondary text-text-secondary"
              }`}
            >
              <span>🌙</span> Dinner
            </button>
          </div>
        </div>

        <Input
          label="Quantity"
          type="number"
          inputMode="numeric"
          min="1"
          placeholder="Number of meals"
          leftIcon={<Hash className="h-5 w-5" />}
          error={errors.quantity?.message as string}
          {...register("quantity")}
        />

        <Input
          label="Total Amount"
          type="number"
          inputMode="numeric"
          placeholder="Amount in ₹"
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
          placeholder="E.g. Group of 4 people"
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
          Save Extra Meal
        </Button>
      </div>
    </form>
  );
}
