import { ReactNode } from "react";
import { cn } from "@/lib/utils";
import Container from "./Container";

export type SectionVariant = "white" | "lightBlue" | "secondary" | "darkBlue";

interface SectionProps {
  id?: string;
  children: ReactNode;
  variant?: SectionVariant;
  className?: string;
  containerClassName?: string;
}

export default function Section({
  id,
  children,
  variant = "white",
  className,
  containerClassName,
}: SectionProps) {
  const variantClasses: Record<SectionVariant, string> = {
    white: "bg-white text-gray-900",
    lightBlue: "bg-[#EAF3FF] text-gray-900",
    secondary: "bg-[#F8FAFC] text-gray-900",
    darkBlue: "bg-[#1A73E8] text-white",
  };

  return (
    <section
      id={id}
      className={cn("w-full py-16 md:py-24 transition-colors duration-200", variantClasses[variant], className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
