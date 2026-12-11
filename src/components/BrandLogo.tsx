import { SITE_NAME } from "@/lib/site-config";

interface BrandLogoProps {
  size?: "sm" | "md" | "lg";
  surface?: "dark" | "adaptive";
  className?: string;
}

const sizeClasses: Record<NonNullable<BrandLogoProps["size"]>, string> = {
  sm: "h-6 sm:h-7",
  md: "h-7 sm:h-8",
  lg: "h-9 sm:h-10",
};

export function BrandLogo({
  size = "md",
  className = "",
}: BrandLogoProps) {
  return (
    <img
      src="/logo-header.png"
      alt={SITE_NAME}
      className={`${sizeClasses[size]} w-auto object-contain select-none ${className}`}
    />
  );
}
