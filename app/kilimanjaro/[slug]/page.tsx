import { metaDescription } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, Clock, Info, Mountain, TrendingUp } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { RouteCard } from "@/components/cards";
import { ButtonLink, Reveal } from "@/components/ui";
import { climbInclusions, climbNotes, getRoute, routes } from "@/lib/kilimanjaro";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return routes.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const r = getRoute(slug);
  if (!r) return {};
  return {
    title: `${r.name}, Kilimanjaro`,
    alternates: { canonical: `/kilimanjaro/${r.slug}` },
    description: metaDescription(r.summary),
    openGraph: {
      title: `${r.name} · Kilimanjaro · Trip Trail Adventures`,
      description: metaDescription(r.summary),
      images: [{ url: r.image }],
    },
  };
}

export default async function RoutePage({ params }: Params) {
  const { slug } = await params;
  const route = getRoute(slug);
  if (!route) notFound();

  const others = routes.filter((r) => r.slug !== route.slug).slice(0, 3);
  const main = route.stages.filter((s) => !s.optional);
  const optional = route.stages.filter((s) => s.optional);

  const bookHref = `/book?tour=${encodeURIComponent(
    `${route.name} (${route.length})`,
  )}&type=${encodeURIComponent("Kilimanjaro Trek")}`;

  return (
    <>
      <PageHero
        eyebrow={`Kilimanjaro · ${route.length}`}
        title={route.name}
        intro={route.summary}
        image={route.image}
        size="tall"
        crumbs={[
          { label: "Kilimanjaro", href: "/kilimanjaro" },
          { label: route.name },
        ]}
      />

      {/* Route summary */}
      <section className="border-b border-sand-200 bg-sand-100">
        <div className="shell">
          <div className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
            <dl className="grid flex-1 grid-cols-2 gap-6 sm:grid-cols-4">
              <Fact label="Length" value={route.length} />
              <Fact label="Type" value={route.type} />
              <Fact label="Difficulty" value={route.difficulty} />
              <Fact label="Summit" value="5,895 m" />
            </dl>
            <ButtonLink href={bookHref} variant="solid" className="shrink-0">
              Book this climb
            </ButtonLink>
          </div>
        </div>
      </section>

      <section className="bg-sand-50 py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            {/* Stages */}
            <div className="lg:col-span-7 xl:col-span-8">
              <Reveal>
                <p className="eyebrow text-bark-600">Day by day</p>
                <h2 className="mt-4 text-3xl leading-tight text-olive-950 sm:text-4xl">
                  The {route.name.replace(" Route", "")} route, stage by stage
                </h2>
                <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-bark-700/85">
                  Trekking times are averages at a steady <em>pole pole</em> pace.
                  Your guide will adjust to the group and to the weather on the day.
                </p>
              </Reveal>

              <ol className="mt-12 space-y-5">
                {main.map((stage, i) => (
                  <Reveal key={stage.day + stage.title} as="li" delay={Math.min(i, 5) * 0.05}>
                    <StageCard stage={stage} index={i + 1} />
                  </Reveal>
                ))}
              </ol>

              {optional.length > 0 && (
                <Reveal>
                  <div className="mt-12 rounded-[26px] border border-beige-brand/30 bg-beige-brand/[0.08] p-6 md:p-8">
                    <h3 className="flex items-center gap-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-beige-800">
                      <Info className="size-4" />
                      The longer variant, strongly recommended
                    </h3>
                    <p className="mt-4 text-[15px] leading-relaxed text-bark-700">
                      {route.slug === "marangu"
                        ? "Adding a day at Horombo Hut gives your body an extra night to adapt before the summit push, and materially improves your chance of reaching Uhuru Peak."
                        : route.slug === "rongai-6-7-day"
                          ? "A rest day at Mawenzi Tarn adds an extra night of acclimatisation at 4,320 metres, at one of the finest campsites on the mountain and one of the most useful."
                          : "Splitting the long approach day in two adds an extra night of acclimatisation before the summit push. Success rates climb steeply with each additional day."}
                    </p>
                    <ol className="mt-6 space-y-5">
                      {optional.map((stage, i) => (
                        <li key={stage.day + stage.title}>
                          <StageCard stage={stage} index={i + 1} variant="optional" />
                        </li>
                      ))}
                    </ol>
                  </div>
                </Reveal>
              )}

              {/* Inclusions */}
              <Reveal>
                <div className="mt-14 rounded-[26px] border border-olive-600/20 bg-olive-600/[0.06] p-7 md:p-8">
                  <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-olive-700">
                    The climb package consists of
                  </h3>
                  <ul className="mt-6 grid gap-x-8 gap-y-3.5 sm:grid-cols-2">
                    {climbInclusions.map((inc) => (
                      <li key={inc} className="flex gap-3 text-[15px] leading-relaxed text-bark-700">
                        <Check className="mt-0.5 size-4 shrink-0 text-olive-600" strokeWidth={3} />
                        {inc}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-8 border-t border-olive-600/20 pt-6">
                    <h4 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                      Please note
                    </h4>
                    <ul className="mt-4 space-y-3">
                      {climbNotes.map((n) => (
                        <li key={n} className="text-[14px] leading-relaxed text-bark-700/85">
                          {n}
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
                        src={route.gallery[1] ?? route.image}
                        alt=""
                        fill
                        sizes="(max-width: 1024px) 100vw, 33vw"
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-olive-950 to-transparent" />
                    </div>
                    <div className="p-7">
                      <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-beige-brand">
                        {route.successProfile}
                      </p>
                      <h3 className="mt-2.5 text-2xl leading-snug text-sand-50">
                        Climb the {route.name.replace(" Route", "")}
                      </h3>
                      <p className="mt-2.5 text-[15px] leading-relaxed text-sand-100/70">
                        Send us your dates and we&apos;ll confirm park permits,
                        crew and pre- and post-climb accommodation.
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
                      Route highlights
                    </h3>
                    <ul className="mt-5 space-y-3.5">
                      {route.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-bark-700">
                          <Check className="mt-1 size-4 shrink-0 text-beige-600" strokeWidth={3} />
                          {h}
                        </li>
                      ))}
                    </ul>

                    <h3 className="mt-8 border-t border-sand-200 pt-6 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                      Best for
                    </h3>
                    <ul className="mt-5 space-y-3.5">
                      {route.bestFor.map((b) => (
                        <li key={b} className="flex gap-3 text-[15px] leading-relaxed text-bark-700">
                          <Mountain className="mt-0.5 size-4 shrink-0 text-olive-600" />
                          {b}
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

      {/* Other routes */}
      <section className="grain relative overflow-hidden border-t border-white/5 bg-olive-950 py-16 md:py-24">
        <div className="shell relative">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="text-3xl leading-tight text-sand-50 sm:text-4xl">
                Other routes up Kilimanjaro
              </h2>
              <Link
                href="/kilimanjaro"
                className="text-sm font-bold text-beige-brand underline underline-offset-4"
              >
                Compare all six →
              </Link>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((r, i) => (
              <Reveal key={r.slug} as="li" delay={i * 0.08} className="h-full">
                <RouteCard route={r} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <CtaSection
        eyebrow="Ready to climb?"
        title={
          <>
            The mountain is patient.
            <br />
            <span className="text-beige-brand">Your dates aren&apos;t.</span>
          </>
        }
        intro="Permits and camps on Kilimanjaro book out in the dry seasons. Send us your window and we'll tell you straight away what's available."
        cta="Plan my climb"
        href={bookHref}
        image={route.gallery[2] ?? route.image}
      />
    </>
  );
}

function StageCard({
  stage,
  index,
  variant = "default",
}: {
  stage: {
    day: string;
    title: string;
    trekkingTime?: string;
    zone?: string;
    altitudeGained?: string;
    text: string;
    note?: string;
  };
  index: number;
  variant?: "default" | "optional";
}) {
  return (
    <div
      className={`rounded-[24px] border p-6 md:p-8 ${
        variant === "optional"
          ? "border-beige-brand/25 bg-white/70"
          : "border-sand-300/70 bg-white"
      }`}
    >
      <div className="flex flex-col gap-4 md:flex-row md:gap-6">
        <span className="grid size-11 shrink-0 place-items-center rounded-full bg-olive-900 font-sans text-[13px] font-bold text-beige-brand">
          {index}
        </span>

        <div className="flex-1">
          <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-bark-500">
            {stage.day}
          </p>
          <h3 className="mt-1.5 text-xl leading-snug text-olive-950">
            {stage.title}
          </h3>

          <dl className="mt-5 flex flex-wrap gap-x-7 gap-y-3">
            {stage.trekkingTime && (
              <Metric icon={Clock} label="Trekking time" value={stage.trekkingTime} />
            )}
            {stage.zone && <Metric icon={Mountain} label="Climatic zone" value={stage.zone} />}
            {stage.altitudeGained && (
              <Metric icon={TrendingUp} label="Altitude gained" value={stage.altitudeGained} />
            )}
          </dl>

          <p className="mt-5 text-[15px] leading-[1.75] text-bark-700/90">{stage.text}</p>

          {stage.note && (
            <p className="mt-4 rounded-xl bg-beige-brand/12 px-4 py-3 text-[14px] font-semibold text-beige-800">
              {stage.note}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

function Metric({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
}) {
  return (
    <div>
      <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-bark-500">
        <Icon className="size-3" />
        {label}
      </dt>
      <dd className="mt-1 text-[15px] font-semibold text-olive-900">{value}</dd>
    </div>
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
