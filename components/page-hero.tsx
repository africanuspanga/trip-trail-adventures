import Image from "next/image";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { site } from "@/lib/site";

export function PageHero({
  eyebrow,
  title,
  intro,
  image,
  crumbs,
  align = "left",
  size = "default",
  children,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  image: string;
  crumbs?: { label: string; href?: string }[];
  align?: "left" | "center";
  size?: "default" | "tall";
  children?: React.ReactNode;
}) {
  return (
    <section
      className={`relative isolate flex items-end overflow-hidden bg-olive-950 ${
        size === "tall"
          ? "min-h-[72svh] pt-36 md:min-h-[80svh] md:pt-40"
          : "min-h-[54svh] pt-32 md:min-h-[60svh] md:pt-36"
      }`}
    >
      <Image
        src={image}
        alt=""
        fill
        priority
        sizes="100vw"
        className="-z-10 object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-olive-950 via-olive-950/72 to-olive-950/55" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-olive-950/80 to-transparent" />
      <div className="grain absolute inset-0 -z-10" />

      <div className="shell w-full pb-14 md:pb-20">
        {crumbs && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@type": "BreadcrumbList",
                itemListElement: [{ label: "Home", href: "/" }, ...crumbs].map(
                  (c, i) => ({
                    "@type": "ListItem",
                    position: i + 1,
                    name: c.label,
                    // The current page is the last crumb and has no href;
                    // Google takes its URL from the page itself.
                    ...(c.href ? { item: `${site.url}${c.href === "/" ? "" : c.href}` } : {}),
                  }),
                ),
              }).replace(/</g, "\\u003c"),
            }}
          />
        )}
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-[13px] text-sand-100/60">
              <li>
                <Link href="/" className="transition-colors hover:text-beige-brand">
                  Home
                </Link>
              </li>
              {crumbs.map((c) => (
                <li key={c.label} className="flex items-center gap-1.5">
                  <ChevronRight className="size-3 opacity-50" />
                  {c.href ? (
                    <Link
                      href={c.href}
                      className="transition-colors hover:text-beige-brand"
                    >
                      {c.label}
                    </Link>
                  ) : (
                    <span className="text-sand-100/90">{c.label}</span>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        <div className={align === "center" ? "mx-auto max-w-3xl text-center" : "max-w-3xl"}>
          <p className={`eyebrow text-beige-brand ${align === "center" ? "justify-center" : ""}`}>
            {eyebrow}
          </p>
          <h1 className="mt-5 text-[2.6rem] leading-[1.03] text-sand-50 sm:text-5xl lg:text-6xl">
            {title}
          </h1>
          {intro && (
            <p className="mt-6 text-[17px] leading-relaxed text-sand-100/78 md:text-lg">
              {intro}
            </p>
          )}
          {children}
        </div>
      </div>
    </section>
  );
}
