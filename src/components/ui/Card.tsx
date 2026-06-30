import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  className?: string;
  padding?: "none" | "sm" | "md" | "lg";
  onClick?: () => void;
  hoverable?: boolean;
}

const paddingClasses = {
  none: "",
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export default function Card({
  children,
  className = "",
  padding = "md",
  onClick,
  hoverable = false,
}: CardProps) {
  const Component = onClick ? "button" : "div";

  return (
    <Component
      onClick={onClick}
      className={`
        bg-surface
        rounded-xl
        border border-border-light
        shadow-card
        ${paddingClasses[padding]}
        ${hoverable || onClick ? "transition-all duration-200 hover:shadow-card-hover hover:-translate-y-0.5 active:translate-y-0 cursor-pointer" : ""}
        ${onClick ? "w-full text-left" : ""}
        ${className}
      `}
    >
      {children}
    </Component>
  );
}
