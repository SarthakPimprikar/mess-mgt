"use client";

import { Card } from "@/components/ui";

interface SummaryCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  variant?: "default" | "primary" | "success" | "warning" | "error";
}

export function SummaryCard({ title, value, subtitle, icon, variant = "default" }: SummaryCardProps) {
  const getVariantStyles = () => {
    switch (variant) {
      case "primary": return "bg-primary-600 text-white border-primary-600";
      case "success": return "bg-success-50 text-success-800 border-success-100";
      case "warning": return "bg-warning-50 text-warning-800 border-warning-100";
      case "error": return "bg-error-50 text-error-800 border-error-100";
      default: return "bg-white text-text-primary border-border-light";
    }
  };

  const getTitleStyles = () => {
    switch (variant) {
      case "primary": return "text-primary-100";
      case "success": return "text-success-600";
      case "warning": return "text-warning-600";
      case "error": return "text-error-600";
      default: return "text-text-secondary";
    }
  };

  return (
    <Card className={`p-4 border shadow-sm ${getVariantStyles()}`}>
      <div className="flex items-center gap-2 mb-2">
        {icon && <span className={getTitleStyles()}>{icon}</span>}
        <p className={`text-xs font-semibold uppercase tracking-wider ${getTitleStyles()}`}>
          {title}
        </p>
      </div>
      <h3 className="text-2xl font-extrabold">{value}</h3>
      {subtitle && <p className="text-xs opacity-80 mt-1 font-medium">{subtitle}</p>}
    </Card>
  );
}
