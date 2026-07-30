import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface BadgeProps {
  children: ReactNode;
  variant?: "blue" | "white" | "dark" | "outline";
  className?: string;
  icon?: ReactNode;
}

export default function Badge({
  children,
  variant = "blue",
  className,
  icon,
}: BadgeProps) {
  const variantStyles = {
    blue: "bg-[#EAF3FF] text-[#1A73E8] border border-[#1A73E8]/20",
    white: "bg-white text-gray-800 shadow-md border border-gray-100",
    dark: "bg-gray-900 text-white",
    outline: "bg-transparent text-[#1A73E8] border border-[#1A73E8]",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 p-8 rounded-full h-[48px]  w-[96px] text-[24px] sm:text-[24px] font-semibold transition-all duration-200",
        variantStyles[variant],
        className
      )}
    >
      {icon && <span className="inline-block shrink-0">{icon}</span>}
      <span>{children}</span>
    </span>
  );
}
