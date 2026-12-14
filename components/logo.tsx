import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Trip Trail Adventures logo: green Africa/giraffe mark over the dark wordmark.
 * It is drawn for light backgrounds, so it always sits on a cream badge, which
 * keeps it readable on the dark header, drawer and footer. Source is an
 * 800×605 transparent PNG in public/brand.
 */
export function Logo({
  size = "md",
  compact = false,
  className = "",
  priority = false,
}: {
  size?: "sm" | "md" | "lg";
  /** Smaller variant, used once the header turns solid on scroll. */
  compact?: boolean;
  className?: string;
  priority?: boolean;
}) {
  const height = compact
    ? "h-12 md:h-14"
    : { sm: "h-14", md: "h-16 md:h-[84px]", lg: "h-24" }[size];
  return (
    <span
      className={`inline-flex bg-sand-50 shadow-lg shadow-black/25 transition-all duration-500 ${
        compact ? "px-2.5 pb-2 pt-2.5" : "px-3 pb-3 pt-3.5"
      } ${className}`}
    >
      <Image
        src="/brand/logo-primary.png"
        alt={site.name}
        width={800}
        height={605}
        priority={priority}
        sizes="160px"
        className={`w-auto transition-all duration-500 ${height}`}
      />
    </span>
  );
}
