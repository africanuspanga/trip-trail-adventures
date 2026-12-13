/**
 * Interim text wordmark. It's set in the site's own UI face, so it costs no
 * image request and stays sharp at every size. Replace the inner markup with
 * the final logo SVG once it's approved.
 */
export function Logo({
  tone = "light",
  size = "md",
  className = "",
}: {
  /** "light" = for dark backgrounds, "dark" = for light backgrounds. */
  tone?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  className?: string;
}) {
  const main = tone === "light" ? "text-sand-50" : "text-olive-700";
  const sub = tone === "light" ? "text-beige-brand" : "text-beige-700";
  const scale = {
    sm: "text-[17px]",
    md: "text-[19px] md:text-[22px]",
    lg: "text-[26px]",
  }[size];

  return (
    <span
      className={`inline-flex flex-col items-start font-sans leading-none ${scale} ${className}`}
    >
      <span className={`font-extrabold uppercase tracking-[0.16em] ${main}`}>
        Trip&nbsp;Trail
      </span>
      {/* Tracking is tuned so ADVENTURES spans the same width as TRIP TRAIL. */}
      <span
        className={`mt-[0.4em] text-[0.46em] font-semibold uppercase tracking-[0.59em] ${sub}`}
      >
        Adventures
      </span>
    </span>
  );
}
