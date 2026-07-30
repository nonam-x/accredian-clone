import { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export default function Container({ children, className }: ContainerProps) {
  return (
    <div className={cn("mx-auto w-full max-w-[1360px] px-4 sm:px-6 md:px-12 lg:px-16", className)}>
      {children}
    </div>
  );
}
