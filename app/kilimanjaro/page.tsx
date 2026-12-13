import type { Metadata } from "next";
import Image from "next/image";
import { Check, Info, Mountain, Snowflake, Trees, Wind } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { RouteCard } from "@/components/cards";
import { CtaSection } from "@/components/cta-section";
import { Reveal, SectionHeading } from "@/components/ui";
import {
  climbInclusions,
  climbNotes,
  packingEssentials,
  routes,
} from "@/lib/kilimanjaro";

export const metadata: Metadata = {
  alternates: { canonical: "/kilimanjaro" },
  title: "Kilimanjaro Trekking",
  description:
    "Climb Kilimanjaro from Arusha on the Lemosho, Machame, Marangu, Rongai (5 or 6 day) or Umbwe route. Day-by-day walking times, altitudes and what is included.",
};

const ZONES = [
  {
    icon: Trees,
    name: "Rainforest",
    band: "1,800 – 2,800 m",
    text: "Dripping, mossy montane forest full of colobus monkey and turaco. Humid, green and often wet underfoot.",
  },
  {
    icon: Wind,
    name: "Alpine moorland",
    band: "2,800 – 4,000 m",
    text: "Heather, everlasting flowers and giant groundsel that look almost prehistoric. Big skies and the first real views of Kibo.",
  },
  {
    icon: Mountain,
    name: "High altitude desert",
    band: "4,000 – 5,000 m",
    text: "A lunar saddle of scree, dust and wind. Almost nothing grows, and temperatures swing wildly between sun and shade.",
  },
  {
    icon: Snowflake,
    name: "Arctic zone",
    band: "5,000 – 5,895 m",
    text: "Ice, rock and half the oxygen of sea level. The glaciers of the crater rim, and Uhuru Peak at the top of Africa.",
  },
] as const;

export default function KilimanjaroPage() {
  return (
    <>
      <PageHero
        eyebrow="Kilimanjaro"
        title={
          <>
            5,895 metres.
            <br />
            Six ways up.
          </>
        }
        intro="The tallest free-standing mountain in the world, and the only one of its size that ordinary people can walk to the top of. You need no ropes or ice axes, only the right route, enough days and a crew that knows what it's doing."
        image="/images/kilimanjaro-aerial-crater.jpg"
        size="tall"
        crumbs={[{ label: "Kilimanjaro" }]}
      />

      {/* Zones */}
      <section className="border-b border-sand-200 bg-sand-100 py-16 md:py-24">
        <div className="shell">
          <SectionHeading
            eyebrow="The ascent"
            title="Five climatic zones, in under a week."
            intro="What surprises people on Kilimanjaro is how fast the climate changes. You walk from equatorial rainforest to arctic ice in a handful of days, passing through worlds that would normally be thousands of kilometres apart."
          />

          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ZONES.map((z, i) => (
              <Reveal key={z.name} as="li" delay={i * 0.08}>
                <div className="h-full rounded-[26px] border border-sand-300/70 bg-white p-7">
                  <span className="grid size-12 place-items-center rounded-2xl bg-olive-900 text-beige-brand">
                    <z.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl text-olive-950">{z.name}</h3>
                  <p className="mt-1 text-[13px] font-bold uppercase tracking-[0.12em] text-beige-700">
                    {z.band}
                  </p>
                  <p className="mt-3.5 text-[15px] leading-relaxed text-bark-700/85">
                    {z.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Routes */}
      <section className="grain relative overflow-hidden bg-olive-950 py-20 md:py-28">
        <div className="pointer-events-none absolute left-1/2 top-0 size-[46rem] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(216,199,163,0.14),transparent_65%)]" />

        <div className="shell relative">
          <SectionHeading
            eyebrow="The routes"
            tone="dark"
            title={
              <>
                Choose your line
                <br />
                <span className="text-beige-brand">to the summit.</span>
              </>
            }
            intro="Routes differ in scenery, gradient, traffic and where you sleep, but the single biggest factor in reaching Uhuru Peak is how many days you give your body to acclimatise. We will always push you towards the longer variant."
          />

          <ul className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {routes.map((r, i) => (
              <Reveal key={r.slug} as="li" delay={(i % 3) * 0.08} className="h-full">
                <RouteCard route={r} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* What's included */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="eyebrow text-bark-600">Every climb includes</p>
                <h2 className="mt-4 text-3xl leading-tight text-olive-950 sm:text-4xl">
                  Everything from the night before to the gate at the end.
                </h2>
              </Reveal>

              <Reveal delay={0.08}>
                <ul className="mt-10 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                  {climbInclusions.map((inc) => (
                    <li
                      key={inc}
                      className="flex gap-3 text-[15px] leading-relaxed text-bark-700"
                    >
                      <Check className="mt-0.5 size-4 shrink-0 text-olive-600" strokeWidth={3} />
                      {inc}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={0.14}>
                <div className="mt-12 rounded-[26px] border border-beige-brand/30 bg-beige-brand/[0.08] p-7">
                  <h3 className="flex items-center gap-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-beige-800">
                    <Info className="size-4" />
                    Good to know
                  </h3>
                  <ul className="mt-5 space-y-3.5">
                    {climbNotes.map((n) => (
                      <li key={n} className="text-[15px] leading-relaxed text-bark-700">
                        {n}
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-5">
              <Reveal delay={0.06}>
                <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
                  <Image
                    src="/images/kilimanjaro-porters-sunrise.jpg"
                    alt="Porters silhouetted against a sunrise high on Kilimanjaro"
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </Reveal>

              <Reveal delay={0.12}>
                <div className="mt-5 rounded-[26px] border border-sand-300/70 bg-white p-7">
                  <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                    Packing essentials
                  </h3>
                  <ul className="mt-5 space-y-3">
                    {packingEssentials.map((p) => (
                      <li
                        key={p}
                        className="flex gap-3 text-[15px] leading-relaxed text-bark-700"
                      >
                        <Check className="mt-0.5 size-4 shrink-0 text-beige-600" strokeWidth={3} />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-5 border-t border-sand-200 pt-5 text-sm leading-relaxed text-bark-600">
                    We lend additional warm clothing and gear free of charge, and run
                    a full equipment check before you set off, so don&apos;t buy
                    what you don&apos;t need.
                  </p>
                </div>
              </Reveal>
            </aside>
          </div>
        </div>
      </section>

      <CtaSection
        eyebrow="The roof of Africa"
        title={
          <>
            Pick a route.
            <br />
            <span className="text-beige-brand">We&apos;ll get you up it.</span>
          </>
        }
        intro="Tell us your dates, your fitness and how many days you can give the mountain. We'll recommend the route with the best chance of putting you on Uhuru Peak."
        cta="Plan my climb"
        href="/book?type=Kilimanjaro+Trek"
        image="/images/kilimanjaro-uhuru-peak.jpg"
      />
    </>
  );
}
