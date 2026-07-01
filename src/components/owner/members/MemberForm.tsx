"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { memberSchemaZod, type MemberInput } from "@/validations";
import { Input, Button } from "@/components/ui";
import { User, Phone, MapPin, IndianRupee, Calendar, FileText } from "lucide-react";
import { useState, useEffect } from "react";

interface MemberFormProps {
  initialData?: Partial<MemberInput>;
  onSubmit: (data: MemberInput) => Promise<void>;
  isSubmitting?: boolean;
}

export function MemberForm({ initialData, onSubmit, isSubmitting }: MemberFormProps) {
  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(memberSchemaZod),
    defaultValues: {
      name: initialData?.name || "",
      phone: initialData?.phone || "",
      roomNumber: initialData?.roomNumber || "",
      paymentType: initialData?.paymentType || "monthly",
      mealPackage: initialData?.mealPackage || "both",
      feeAmount: initialData?.feeAmount || "",
      joiningDate: initialData?.joiningDate ? new Date(initialData.joiningDate) : new Date(),
      notes: initialData?.notes || "",
      isActive: initialData?.isActive ?? true,
    },
  });

  const paymentType = watch("paymentType");
  const mealPackage = watch("mealPackage");
  const joiningDateValue = watch("joiningDate");

  const [dateStr, setDateStr] = useState("");

  useEffect(() => {
    if (joiningDateValue) {
      setDateStr(new Date(joiningDateValue).toISOString().split('T')[0]);
    }
  }, [joiningDateValue]);

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setValue("joiningDate", new Date(e.target.value));
  };

  const paymentOptions = [
    { id: "monthly", label: "Monthly" },
    { id: "weekly", label: "Weekly" },
    { id: "daily", label: "Daily" },
    { id: "oneTime", label: "One Time" },
  ];

  const mealOptions = [
    { id: "lunch", label: "Lunch Only" },
    { id: "dinner", label: "Dinner Only" },
    { id: "both", label: "Lunch + Dinner" },
  ];

  return (
    <form onSubmit={handleSubmit(onSubmit as any)} className="space-y-6 pb-6">
      
      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
          Basic Info
        </h3>
        
        <Input
          label="Name"
          placeholder="Full name"
          leftIcon={<User className="h-5 w-5" />}
          error={errors.name?.message as string}
          {...register("name")}
        />
        
        <Input
          label="Phone Number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="10-digit number"
          leftIcon={<Phone className="h-5 w-5" />}
          error={errors.phone?.message as string}
          {...register("phone")}
        />
        
        <Input
          label="Room Number (Optional)"
          placeholder="e.g. 101"
          leftIcon={<MapPin className="h-5 w-5" />}
          error={errors.roomNumber?.message as string}
          {...register("roomNumber")}
        />
      </div>

      <div className="h-px bg-border-light my-2" />

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
          Plan Details
        </h3>

        <div className="space-y-2">
          <label className="block text-sm font-medium text-text-primary mb-1">
            Payment Type
          </label>
          <div className="grid grid-cols-2 gap-2">
            {paymentOptions.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setValue("paymentType", type.id)}
                className={`py-4 rounded-xl border-2 font-semibold capitalize transition-all ${
                  paymentType === type.id 
                    ? "border-primary-600 bg-primary-50 text-primary-700" 
                    : "border-border-light bg-surface-secondary text-text-secondary"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-2 pt-2">
          <label className="block text-sm font-medium text-text-primary mb-1">
            Meal Package
          </label>
          <div className="flex flex-col gap-2">
            {mealOptions.map((type) => (
              <button
                key={type.id}
                type="button"
                onClick={() => setValue("mealPackage", type.id)}
                className={`py-4 rounded-xl border-2 font-semibold transition-all ${
                  mealPackage === type.id 
                    ? "border-primary-600 bg-primary-50 text-primary-700" 
                    : "border-border-light bg-surface-secondary text-text-secondary"
                }`}
              >
                {type.label}
              </button>
            ))}
          </div>
        </div>

        <div className="pt-2">
          <Input
            label="Fee Amount"
            type="number"
            inputMode="numeric"
            placeholder="Amount in ₹"
            leftIcon={<IndianRupee className="h-5 w-5" />}
            error={errors.feeAmount?.message as string}
            {...register("feeAmount")}
          />
        </div>
        
        <div className="pt-2">
          <Input
            label="Joining Date"
            type="date"
            leftIcon={<Calendar className="h-5 w-5" />}
            error={errors.joiningDate?.message as string}
            value={dateStr}
            onChange={handleDateChange}
          />
        </div>
      </div>

      <div className="h-px bg-border-light my-2" />

      <div className="space-y-4">
        <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
          Additional Info
        </h3>
        
        <Input
          label="Notes (Optional)"
          placeholder="Any special instructions..."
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
          {initialData ? "Save Changes" : "Save Member"}
        </Button>
      </div>
    </form>
  );
}
