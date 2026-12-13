import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Trip Trail Adventures wordmark. Beige for dark backgrounds, green for light
 * ones. Source files are 1000×176 transparent PNGs in public/brand.
 */
export function Logo({
  tone = "light",
  size = "md",
  className = "",
  priority = false,
}: {
  /** "light" = beige, for dark backgrounds. "dark" = green, for light ones. */
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
  priority?: boolean;
}) {
  const height = { sm: "h-7", md: "h-9 md:h-11", lg: "h-11" }[size];
  return (
    <Image
      src={tone === "light" ? "/brand/logo-beige.png" : "/brand/logo-green.png"}
      alt={site.name}
      width={1000}
      height={176}
      priority={priority}
      sizes="220px"
      className={`w-auto ${height} ${className}`}
    />
  );
}
