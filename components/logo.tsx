import Image from "next/image";
import { site } from "@/lib/site";

/**
 * Trip Trail Adventures logo: the Africa/giraffe mark with the wordmark.
 * "dark" (green mark, dark text) sits on light backgrounds, "light" is its
 * beige twin for dark ones.
 *
 * "horizontal" puts the mark beside the wordmark (1059×240) and is what the
 * header uses, so it reads at bar height without a backing tile. "stacked" is
 * the original 800×605 lockup, kept for roomy places like the footer.
 */
const SOURCES = {
  horizontal: {
    dark: "/brand/logo-horizontal.png",
    light: "/brand/logo-horizontal-beige.png",
    width: 1059,
    height: 240,
  },
  stacked: {
    dark: "/brand/logo-primary.png",
    light: "/brand/logo-beige.png",
    width: 800,
    height: 605,
  },
} as const;

export function Logo({
  tone = "dark",
  layout = "horizontal",
  className = "h-10",
  priority = false,
}: {
  tone?: "dark" | "light";
  layout?: "horizontal" | "stacked";
  /** Height classes; width follows the aspect ratio. */
  className?: string;
  priority?: boolean;
}) {
  const s = SOURCES[layout];
  return (
    <Image
      src={s[tone]}
      alt={site.name}
      width={s.width}
      height={s.height}
      priority={priority}
      sizes={layout === "horizontal" ? "240px" : "160px"}
      className={`w-auto ${className}`}
    />
  );
}
