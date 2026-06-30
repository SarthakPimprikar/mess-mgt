interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg";
  className?: string;
  label?: string;
}

const sizeClasses = {
  sm: "h-5 w-5 border-2",
  md: "h-8 w-8 border-[3px]",
  lg: "h-12 w-12 border-4",
};

export default function LoadingSpinner({
  size = "md",
  className = "",
  label = "Loading...",
}: LoadingSpinnerProps) {
  return (
    <div
      className={`flex flex-col items-center justify-center gap-3 ${className}`}
      role="status"
      aria-label={label}
    >
      <div
        className={`
          rounded-full
          border-primary-200
          border-t-primary-500
          animate-spin
          ${sizeClasses[size]}
        `}
      />
      {label && (
        <p className="text-sm text-text-muted animate-pulse-soft">{label}</p>
      )}
    </div>
  );
}
