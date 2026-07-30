import { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { ButtonVariant, ButtonSize } from "@/types";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  href?: string;
  className?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  fullWidth?: boolean;
}

export default function Button({
  children,
  variant = "primary",
  href,
  className,
  icon,
  iconPosition = "right",
  fullWidth = false,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#1A73E8] focus-visible:ring-offset-2 disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]";

  const variantStyles: Record<ButtonVariant, string> = {
    primary:
      "w-[80%] sm:w-[170px] p-[7px] text-md font-normal text-white bg-universal rounded-lg shadow-md hover:bg-[#1669D9]",
    secondary:
      "px-5 py-2 text-sm font-medium bg-white border-2 border-[#1A73E8] text-[#1A73E8] hover:bg-[#EAF3FF] rounded-lg shadow-sm",
    outline:
      "px-5 py-2 text-sm font-medium bg-transparent border border-gray-300 text-gray-700 hover:bg-gray-50 rounded-lg",
    white:
      "px-6 py-2.5 text-md font-bold bg-white text-[#1A73E8] hover:bg-gray-100 shadow-md rounded-lg",
    ghost:
      "px-4 py-2 text-sm font-medium bg-transparent text-gray-600 hover:text-[#1A73E8] hover:bg-[#EAF3FF] rounded-lg",
  };

  const combinedClasses = cn(
    baseStyles,
    variantStyles[variant],
    fullWidth && "w-full",
    className
  );

  const content = (
    <>
      {icon && iconPosition === "left" && <span className="inline-block">{icon}</span>}
      <span>{children}</span>
      {icon && iconPosition === "right" && <span className="inline-block">{icon}</span>}
    </>
  );

  if (href) {
    return (
      <Link href={href} className={combinedClasses}>
        {content}
      </Link>
    );
  }

  return (
    <button className={combinedClasses} {...props}>
      {content}
    </button>
  );
}
