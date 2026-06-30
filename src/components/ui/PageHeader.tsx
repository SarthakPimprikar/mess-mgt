"use client";

import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

interface PageHeaderProps {
  title: string;
  subtitle?: string;
  showBack?: boolean;
  onBack?: () => void;
  rightAction?: React.ReactNode;
}

export default function PageHeader({
  title,
  subtitle,
  showBack = false,
  onBack,
  rightAction,
}: PageHeaderProps) {
  const router = useRouter();

  const handleBack = () => {
    if (onBack) {
      onBack();
    } else {
      router.back();
    }
  };

  return (
    <header className="sticky top-0 z-30 bg-surface/80 backdrop-blur-lg border-b border-border-light safe-top">
      <div className="flex items-center justify-between px-4 h-16 max-w-lg mx-auto">
        {/* Left: Back button or spacer */}
        <div className="w-12 flex-shrink-0">
          {showBack && (
            <button
              onClick={handleBack}
              className="
                flex items-center justify-center
                w-10 h-10
                rounded-full
                text-text-primary
                hover:bg-surface-secondary
                active:bg-border-light
                transition-colors duration-150
              "
              aria-label="Go back"
            >
              <ArrowLeft className="h-5 w-5" />
            </button>
          )}
        </div>

        {/* Center: Title */}
        <div className="flex-1 text-center min-w-0">
          <h1 className="text-lg font-bold text-text-primary truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-xs text-text-muted truncate">{subtitle}</p>
          )}
        </div>

        {/* Right: Action or spacer */}
        <div className="w-12 flex-shrink-0 flex justify-end">
          {rightAction}
        </div>
      </div>
    </header>
  );
}
