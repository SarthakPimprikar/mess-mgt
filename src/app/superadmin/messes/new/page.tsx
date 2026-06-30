"use client";

import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { createMessSchema, type CreateMessInput } from "@/validations";
import { PageHeader, Button, Input } from "@/components/ui";
import { Building2, User, Phone, Lock, MapPin } from "lucide-react";

export default function AddMessPage() {
  const router = useRouter();
  
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<CreateMessInput>({
    resolver: zodResolver(createMessSchema),
    defaultValues: {
      messName: "",
      address: "",
      ownerName: "",
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (data: CreateMessInput) => {
    try {
      const res = await fetch("/api/superadmin/messes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      
      const json = await res.json();
      
      if (json.success) {
        toast.success("Mess and Owner created successfully!");
        router.push("/superadmin/messes");
        router.refresh();
      } else {
        toast.error(json.message || "Failed to create mess");
      }
    } catch (error) {
      toast.error("Network error");
    }
  };

  return (
    <div className="flex-1 flex flex-col bg-surface-background animate-fade-in">
      <PageHeader
        title="Add New Mess"
        showBack
        onBack={() => router.back()}
      />

      <div className="flex-1 overflow-y-auto px-4 py-6">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6 pb-6">
          
          {/* Mess Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
              Mess Details
            </h3>
            
            <Input
              label="Mess Name"
              placeholder="Enter mess name"
              leftIcon={<Building2 className="h-5 w-5" />}
              error={errors.messName?.message}
              {...register("messName")}
            />
            
            <Input
              label="Address (Optional)"
              placeholder="e.g. 123 Main St"
              leftIcon={<MapPin className="h-5 w-5" />}
              error={errors.address?.message}
              {...register("address")}
            />
          </div>

          <div className="h-px bg-border-light my-6" />

          {/* Owner Section */}
          <div className="space-y-4">
            <h3 className="text-sm font-semibold text-primary-600 uppercase tracking-wide">
              Owner Details
            </h3>
            
            <Input
              label="Owner Name"
              placeholder="Full name"
              leftIcon={<User className="h-5 w-5" />}
              error={errors.ownerName?.message}
              {...register("ownerName")}
            />
            
            <Input
              label="Phone Number"
              type="tel"
              inputMode="numeric"
              maxLength={10}
              placeholder="10-digit number"
              leftIcon={<Phone className="h-5 w-5" />}
              error={errors.phone?.message}
              {...register("phone")}
            />
            
            <Input
              label="Temporary Password"
              type="text"
              placeholder="For owner login"
              leftIcon={<Lock className="h-5 w-5" />}
              error={errors.password?.message}
              {...register("password")}
            />
          </div>

          <div className="pt-6">
            <Button
              type="submit"
              fullWidth
              size="lg"
              isLoading={isSubmitting}
            >
              Create Mess & Owner
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
