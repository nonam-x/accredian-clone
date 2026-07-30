import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface CardProps {
  children: ReactNode;
  className?: string;
  hoverEffect?: boolean;
  padding?: "none" | "sm" | "md" | "lg";
}

export default function Card({
  children,
  className,
  hoverEffect = true,
  padding = "md",
}: CardProps) {
  const paddingClasses = {
    none: "p-0",
    sm: "p-5",
    md: "p-6 sm:p-8",
    lg: "p-8 sm:p-10",
  };

  return (
    <div
      className={cn(
        " overflow-hidden transition-all duration-300 ",
        hoverEffect && "hover:-translate-y-1.5  border-r-2 border-gray-200",
        paddingClasses[padding],
        className
      )}
    >
      {children}
    </div>
  );
}
