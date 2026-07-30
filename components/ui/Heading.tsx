import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface HeadingProps {
  children: string | ReactNode;
  subtitle?: string;
  badge?: string;
  align?: "left" | "center" | "right";
  level?: "h1" | "h2" | "h3" | "h4";
  className?: string;
  subtitleClassName?: string;
}

export default function Heading({
  children,
  subtitle,
  badge,
  align = "center",
  level = "h2",
  className,
  subtitleClassName,
}: HeadingProps) {
  const alignClasses = {
    left: "text-left items-start",
    center: "text-center items-center mx-auto",
    right: "text-right items-end ml-auto",
  };

  const levelClasses = {
    h1: "text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight leading-tight",
    h2: "text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight leading-snug",
    h3: "text-2xl sm:text-3xl lg:text-[32px] font-semibold leading-snug",
    h4: "text-xl sm:text-2xl font-semibold leading-normal",
  };

  const renderTitleContent = (text: string) => {
    const parts = text.split(/(\*\*.*?\*\*)/g);
    return parts.map((part, index) => {
      if (part.startsWith("**") && part.endsWith("**")) {
        return (
          <span key={index} className="text-[#1A73E8] font-bold">
            {part.slice(2, -2)}
          </span>
        );
      }
      return part;
    });
  };

  const Component = level;

  return (
    <div className={cn("flex flex-col max-w-3xl mb-12 md:mb-16", alignClasses[align], className)}>
      {badge && (
        <span className="inline-block px-3.5 py-1 mb-3 text-xs sm:text-sm font-semibold tracking-wide text-[#1A73E8] bg-[#EAF3FF] rounded-full border border-[#1A73E8]/20 shadow-sm">
          {badge}
        </span>
      )}
      <Component className={cn("text-gray-900", levelClasses[level])}>
        {typeof children === "string" ? renderTitleContent(children) : children}
      </Component>
      {subtitle && (
        <p className={cn("mt-4 text-base sm:text-lg text-gray-600 font-normal leading-relaxed", subtitleClassName)}>
          {typeof subtitle === "string" ? renderTitleContent(subtitle) : subtitle}
        </p>
      )}
    </div>
  );
}
