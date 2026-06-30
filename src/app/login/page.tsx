"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone, Lock, Eye, EyeOff, UtensilsCrossed } from "lucide-react";
import { toast } from "sonner";
import { loginSchema, type LoginInput } from "@/validations";
import { useAuth } from "@/features/auth";
import { Button, Input } from "@/components/ui";

export default function LoginPage() {
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: {
      phone: "",
      password: "",
    },
  });

  const onSubmit = async (data: LoginInput) => {
    const result = await login(data.phone, data.password);

    if (result.success) {
      toast.success("Welcome back! 🎉");
    } else {
      toast.error(result.message);
    }
  };

  return (
    <div className="flex-1 flex flex-col justify-center px-6 py-10 animate-fade-in">
      {/* Brand */}
      <div className="flex flex-col items-center mb-10">
        <div className="flex items-center justify-center w-18 h-18 rounded-2xl bg-primary-500 shadow-lg mb-5">
          <UtensilsCrossed className="h-9 w-9 text-white" />
        </div>
        <h1 className="text-2xl font-bold text-text-primary">
          {process.env.NEXT_PUBLIC_APP_NAME || "MessBuddy"}
        </h1>
        <p className="text-sm text-text-muted mt-1">Log in to your account</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
        <Input
          label="Phone Number"
          type="tel"
          inputMode="numeric"
          maxLength={10}
          placeholder="Enter 10-digit number"
          leftIcon={<Phone className="h-5 w-5" />}
          error={errors.phone?.message}
          autoComplete="tel"
          {...register("phone")}
        />

        <Input
          label="Password"
          type={showPassword ? "text" : "password"}
          placeholder="Enter your password"
          leftIcon={<Lock className="h-5 w-5" />}
          rightIcon={
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="p-1 -m-1 text-text-muted hover:text-text-secondary transition-colors"
              tabIndex={-1}
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? (
                <EyeOff className="h-5 w-5" />
              ) : (
                <Eye className="h-5 w-5" />
              )}
            </button>
          }
          error={errors.password?.message}
          autoComplete="current-password"
          {...register("password")}
        />

        <div className="pt-2">
          <Button
            type="submit"
            fullWidth
            size="lg"
            isLoading={isSubmitting}
          >
            Log In
          </Button>
        </div>
      </form>

      {/* Footer */}
      <p className="text-center text-xs text-text-muted mt-8">
        Contact your admin if you need an account
      </p>
    </div>
  );
}
