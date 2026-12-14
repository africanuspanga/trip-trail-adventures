import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Trip Trail Adventures logo: Africa/giraffe mark over the wordmark.
 * "dark" is the primary logo (green mark, dark text) for light backgrounds;
 * "light" is its beige twin for dark ones. Sources are 800×605 transparent
 * PNGs in public/brand.
 */
export function Logo({
  tone = "dark",
  className = "h-16",
  priority = false,
}: {
  tone?: "dark" | "light";
  /** Height classes; width follows the aspect ratio. */
  className?: string;
  priority?: boolean;
}) {
  return (
    <Image
      src={tone === "dark" ? "/brand/logo-primary.png" : "/brand/logo-beige.png"}
      alt={site.name}
      width={800}
      height={605}
      priority={priority}
      sizes="160px"
      className={`w-auto transition-all duration-500 ${className}`}
    />
  );
}
