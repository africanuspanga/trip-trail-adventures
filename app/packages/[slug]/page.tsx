import { metaDescription } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, BedDouble, Check, UtensilsCrossed, X } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { ButtonLink, Reveal } from "@/components/ui";
import { getPackage, packages } from "@/lib/packages";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return packages.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = getPackage(slug);
  if (!p) return {};
  return {
    title: `${p.title}, ${p.subtitle.split(" / ")[0]}`,
    alternates: { canonical: `/packages/${p.slug}` },
    description: metaDescription(p.summary),
    openGraph: {
      title: `${p.title} · ${p.subtitle}`,
      description: metaDescription(p.summary),
      images: [{ url: p.image }],
    },
  };
}

export default async function PackagePage({ params }: Params) {
  const { slug } = await params;
  const pkg = getPackage(slug);
  if (!pkg) notFound();

  const related = packages
    .filter((p) => p.circuit === pkg.circuit && p.slug !== pkg.slug)
    .slice(0, 3);

  const bookHref = `/book?tour=${encodeURIComponent(
    `${pkg.title} (${pkg.subtitle})`,
  )}&type=${encodeURIComponent(
    pkg.circuit === "Northern Circuit"
      ? "Northern Circuit Safari"
      : "Southern Circuit Safari",
  )}`;

  return (
    <>
      <PageHero
        eyebrow={`${pkg.circuit} · ${pkg.subtitle}`}
        title={pkg.title}
        intro={pkg.summary}
        image={pkg.image}
        size="tall"
        crumbs={[{ label: "Packages", href: "/packages" }, { label: pkg.title }]}
      >
        <div className="mt-8 flex flex-wrap gap-2.5">
          {pkg.parks.map((park) => (
            <span
              key={park}
              className="rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[13px] font-semibold text-sand-100 backdrop-blur-sm"
            >
              {park}
            </span>
          ))}
        </div>
      </PageHero>

      {/* Quick facts */}
      <section className="border-b border-sand-200 bg-sand-100">
        <div className="shell">
          <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
            <dl className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-4">
              <Fact label="Duration" value={`${pkg.days} days`} />
              <Fact label="Nights" value={`${pkg.nights} nights`} />
              <Fact label="Circuit" value={pkg.circuit.replace(" Circuit", "")} />
              <Fact label="Parks" value={String(pkg.parks.length)} />
            </dl>
            <ButtonLink href={bookHref} variant="solid" className="shrink-0">
              Book this tour
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Itinerary */}
            <div className="lg:col-span-7 xl:col-span-8">
              <Reveal>
                <p className="eyebrow text-bark-600">Day by day</p>
                <h2 className="mt-4 text-3xl leading-tight text-olive-950 sm:text-4xl">
                  The itinerary
                </h2>
              </Reveal>

              <ol className="mt-12 space-y-5">
                {pkg.itinerary.map((day, i) => (
                  <Reveal key={day.day} as="li" delay={Math.min(i, 5) * 0.05}>
                    <div className="relative rounded-[26px] border border-sand-300/70 bg-white p-6 md:p-8">
                      {/* Connector line */}
                      {i < pkg.itinerary.length - 1 && (
                        <span
                          aria-hidden
                          className="absolute left-[calc(1.5rem+1.375rem)] top-[calc(1.5rem+2.75rem)] hidden h-[calc(100%-1rem)] w-px bg-sand-300 md:left-[calc(2rem+1.375rem)] md:top-[calc(2rem+2.75rem)] md:block"
                        />
                      )}

                      <div className="flex flex-col gap-4 md:flex-row md:gap-6">
                        <span className="relative z-10 grid size-11 shrink-0 place-items-center rounded-full bg-olive-900 font-sans text-[13px] font-bold text-beige-brand">
                          {i + 1}
                        </span>

                        <div className="flex-1">
                          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-bark-500">
                            {day.day}
                          </p>
                          <h3 className="mt-1.5 text-xl leading-snug text-olive-950">
                            {day.title}
                          </h3>

                          <ul className="mt-5 space-y-3.5">
                            {day.items.map((item) => (
                              <li key={item.label} className="text-[15px] leading-relaxed">
                                <span className="font-bold text-olive-900">
                                  {item.label}:
                                </span>{" "}
                                <span className="text-bark-700/90">{item.text}</span>
                              </li>
                            ))}
                          </ul>

                          {(day.accommodation || day.meals) && (
                            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5 border-t border-sand-200 pt-5 text-[13px]">
                              {day.accommodation && (
                                <span className="inline-flex items-center gap-2 text-bark-600">
                                  <BedDouble className="size-3.5 text-olive-600" />
                                  <span className="font-semibold text-olive-900">
                                    {day.accommodation}
                                  </span>
                                </span>
                              )}
                              {day.meals && (
                                <span className="inline-flex items-center gap-2 text-bark-600">
                                  <UtensilsCrossed className="size-3.5 text-olive-600" />
                                  {day.meals}
                                </span>
                              )}
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </ol>

              <Reveal>
                <p className="mt-8 text-center font-display text-sm uppercase tracking-[0.24em] text-bark-500">
                  End of tour
                </p>
              </Reveal>

              {/* Inclusions */}
              <Reveal>
                <div className="mt-14 grid gap-5 sm:grid-cols-2">
                  <div className="rounded-[26px] border border-olive-600/20 bg-olive-600/[0.06] p-7">
                    <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-olive-700">
                      What&apos;s included
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {pkg.inclusions.map((inc) => (
                        <li key={inc} className="flex gap-3 text-[15px] leading-relaxed text-bark-700">
                          <Check className="mt-0.5 size-4 shrink-0 text-olive-600" strokeWidth={3} />
                          {inc}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="rounded-[26px] border border-sand-300/70 bg-white p-7">
                    <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                      Not included
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {pkg.exclusions.map((exc) => (
                        <li key={exc} className="flex gap-3 text-[15px] leading-relaxed text-bark-700/80">
                          <X className="mt-0.5 size-4 shrink-0 text-bark-400" strokeWidth={3} />
                          {exc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-28">
                <Reveal>
                  <div className="overflow-hidden rounded-[28px] bg-olive-950">
                    <div className="relative aspect-[4/3]">
                      <Image
                        src={pkg.gallery[1] ?? pkg.image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-olive-950 to-transparent" />
                    </div>
                    <div className="p-7">
                      <h3 className="text-2xl leading-snug text-sand-50">
                        Ready to travel?
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-sand-100/70">
                        Send us your dates and group size. We&apos;ll confirm
                        availability and tailor this itinerary to you within 24
                        hours.
                      </p>
                      <ButtonLink href={bookHref} className="mt-6 w-full">
                        Book now
                      </ButtonLink>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.06}>
                  <div className="mt-5 rounded-[26px] border border-sand-300/70 bg-white p-7">
                    <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                      Trip highlights
                    </h3>
                    <ul className="mt-5 space-y-3.5">
                      {pkg.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-bark-700">
                          <Check className="mt-1 size-4 shrink-0 text-beige-600" strokeWidth={3} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related */}
      {related.length > 0 && (
        <section className="border-t border-sand-200 bg-sand-100 py-16 md:py-24">
          <div className="shell">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <h2 className="text-3xl leading-tight text-olive-950 sm:text-4xl">
                  Other {pkg.circuit.replace(" Circuit", "")} itineraries
                </h2>
                <Link
                  href="/packages"
                  className="inline-flex items-center gap-1.5 text-sm font-bold text-olive-800 underline underline-offset-4 hover:text-beige-700"
                >
                  All packages
                  <ArrowUpRight className="size-4" />
                </Link>
              </div>
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} as="li" delay={i * 0.08} className="h-full">
                  <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-sand-300/60 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-beige-brand/40">
                    <div className="relative aspect-[16/10] overflow-hidden">
                      <Image
                        src={p.image}
                        alt=""
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <span className="absolute left-4 top-4 rounded-full bg-beige-brand px-3 py-1 text-[11px] font-bold uppercase tracking-[0.12em] text-olive-950">
                        {p.days} days
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h3 className="text-lg leading-snug text-olive-950">
                        <Link href={`/packages/${p.slug}`}>
                          {p.title}
                          <span className="absolute inset-0" aria-hidden />
                        </Link>
                      </h3>
                      <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-bark-700/80">
                        {p.summary}
                      </p>
                      <span className="mt-5 text-sm font-bold text-olive-800 transition-colors group-hover:text-beige-700">
                        Read more →
                      </span>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaSection image={pkg.gallery[2] ?? pkg.image} />
    </>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-bark-500">
        {label}
      </dt>
      <dd className="mt-1.5 font-display text-xl text-olive-950">{value}</dd>
    </div>
  );
}
