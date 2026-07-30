import Link from "next/link";
import Image from "next/image";
import { cn } from "@/lib/utils";

interface LogoProps {
  className?: string;
  showBadge?: boolean;
}

export default function Logo({ className, showBadge = true }: LogoProps) {
  return (
    <Link href="/" className={cn("inline-flex items-center gap-2 group", className)}>
      <div className="relative h-8 w-36 sm:h-9 sm:w-40 transition-transform duration-200 group-hover:scale-105">
        <Image
          src="/images/accredian-logo.webp"
          alt="Accredian Logo"
          fill
          priority
          className="object-contain object-left"
        />
      </div>
      {showBadge && (
        <span className="hidden sm:inline-block text-xs font-semibold tracking-wider text-[#1A73E8] bg-[#EAF3FF] px-2 py-0.5 rounded-md border border-[#1A73E8]/20">
          ENTERPRISE
        </span>
      )}
    </Link>
  );
}
