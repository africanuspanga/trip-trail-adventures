import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Compass,
  Leaf,
  Mountain,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { Hero } from "@/components/hero";
import { RecommendedBy } from "@/components/recommended-by";
import { CtaSection } from "@/components/cta-section";
import { DestinationCard, PackageCard, RouteCard } from "@/components/cards";
import { ArrowLink, ButtonLink, Reveal, SectionHeading } from "@/components/ui";
import { destinations } from "@/lib/destinations";
import { featuredPackages } from "@/lib/packages";
import { routes } from "@/lib/kilimanjaro";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const NORTH = featuredPackages("Northern Circuit", 3);
const SOUTH = featuredPackages("Southern Circuit", 3);
const KILI_ROUTES = routes.filter((r) => r.featured).slice(0, 3);

const HOME_DESTINATIONS = [
  "serengeti",
  "ngorongoro-crater",
  "mount-kilimanjaro",
  "nyerere-selous",
  "ruaha",
  "zanzibar",
].map((slug) => destinations.find((d) => d.slug === slug)!);

const PILLARS = [
  {
    icon: Compass,
    title: "Local guides, not agents",
    text: "Every driver-guide is Tanzanian, professionally licensed and English-speaking. People who grew up reading this country's bush.",
  },
  {
    icon: Truck,
    title: "Our own 4WD fleet",
    text: "Pop-up roof Land Cruisers maintained in-house, so a breakdown never turns into a lost game drive.",
  },
  {
    icon: Mountain,
    title: "Kilimanjaro done properly",
    text: "Six routes, longer acclimatisation profiles, emergency oxygen on every climb and KPAP-aligned porter welfare.",
  },
  {
    icon: Leaf,
    title: "Built around you",
    text: "Nothing here is a fixed departure. Every itinerary is adjusted to your dates, your pace and what you actually want to see.",
  },
] as const;

const KILI_FACTS = [
  {
    label: "Summit",
    value: "5,895 m",
    note: "Uhuru Peak, the highest point in Africa.",
  },
  {
    label: "Routes",
    value: "Six",
    note: "Lemosho, Machame, Marangu, Rongai and Umbwe.",
  },
  {
    label: "On the mountain",
    value: "5 – 8 days",
    note: "Longer profiles, better acclimatisation, higher summit rates.",
  },
  {
    label: "Every climb",
    value: "Oxygen",
    note: "An emergency cylinder and a pre-climb gear check, always.",
  },
] as const;

const KILI_INCLUDED = [
  "Park fees, permits and all trailhead transfers",
  "Guides, porters and cooks, paid to KPAP standards",
  "Two half-board hotel nights, one either side of the climb",
  "Camping gear, all meals and emergency oxygen",
] as const;

export default function HomePage() {
  return (
    <>
      <Hero />
      <AboutSection />
      <PackagesSection />
      <DestinationsSection />
      <KilimanjaroSection />
      <RecommendedBy />
      <CtaSection />
    </>
  );
}

/* ══════════════════════════════ ABOUT ═══════════════════════════════════ */
function AboutSection() {
  return (
    <section className="relative overflow-hidden bg-sand-50 py-20 md:py-28 lg:py-32">
      <div className="pointer-events-none absolute -left-40 top-24 size-[30rem] rounded-full bg-[radial-gradient(circle,rgba(216,199,163,0.1),transparent_65%)]" />

      <div className="shell relative">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Image collage */}
          <Reveal>
            <div className="relative">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px] sm:aspect-[5/6]">
                <Image
                  src="/images/wildlife-elephant-tarangire.jpg"
                  alt="An elephant crossing the dry grass in Tarangire National Park"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-8 -right-4 hidden aspect-square w-44 overflow-hidden rounded-[26px] border-[6px] border-sand-50 sm:block lg:-right-10 lg:w-56">
                <Image
                  src="/images/wildlife-cheetahs-log.jpg"
                  alt="Three cheetahs on a fallen tree in the Serengeti"
                  fill
                  sizes="224px"
                  className="object-cover"
                />
              </div>

              <div className="absolute -left-4 top-8 hidden rounded-2xl bg-olive-950 px-5 py-4 shadow-2xl lg:block xl:-left-10">
                <p className="font-display text-4xl leading-none text-beige-brand">
                  20+
                </p>
                <p className="mt-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-sand-100/70">
                  Itineraries
                  <br />
                  across Tanzania
                </p>
              </div>
            </div>
          </Reveal>

          {/* Copy */}
          <div>
            <Reveal>
              <p className="eyebrow text-bark-600">About Trip Trail</p>
            </Reveal>
            <Reveal delay={0.06}>
              <h2 className="mt-4 text-4xl leading-[1.05] text-olive-950 sm:text-5xl lg:text-[3.4rem]">
                Tanzania, shown to you by the people who live here.
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <div className="mt-6 space-y-4 text-[17px] leading-relaxed text-bark-700/85">
                <p>
                  Trip Trail Adventures is an Arusha-based tour operator working across
                  the whole country: the famous Northern Circuit parks around
                  Arusha, the wild and quiet Southern and Western Circuit, the six
                  routes up Kilimanjaro, and the beaches of Zanzibar.
                </p>
                <p>
                  We run our own vehicles and employ our own guides, which means
                  the person who meets you at the airport works for us, not for a
                  chain of subcontractors. It also means we can change plans on the
                  ground when the wildlife does something more interesting than the
                  schedule.
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18}>
              <ul className="mt-10 grid gap-6 sm:grid-cols-2">
                {PILLARS.map((p) => (
                  <li key={p.title}>
                    <span className="grid size-11 place-items-center rounded-xl bg-olive-900 text-beige-brand">
                      <p.icon className="size-5" />
                    </span>
                    <h3 className="mt-4 font-sans text-[15px] font-bold text-olive-950">
                      {p.title}
                    </h3>
                    <p className="mt-1.5 text-[15px] leading-relaxed text-bark-700/80">
                      {p.text}
                    </p>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.24}>
              <div className="mt-11 flex flex-wrap items-center gap-4">
                <ButtonLink href="/about" variant="dark">
                  More about us
                </ButtonLink>
                <span className="inline-flex items-center gap-2 text-sm font-semibold text-bark-600">
                  <ShieldCheck className="size-4 text-olive-600" />
                  Licensed &amp; TANAPA-registered operator
                </span>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ════════════════════════════ PACKAGES ══════════════════════════════════ */
function PackagesSection() {
  return (
    <section className="grain relative overflow-hidden bg-olive-950 py-20 md:py-28 lg:py-32">
      <div className="pointer-events-none absolute right-0 top-0 size-[42rem] translate-x-1/3 -translate-y-1/3 rounded-full bg-[radial-gradient(circle,rgba(110,122,64,0.3),transparent_65%)]" />

      <div className="shell relative">
        <SectionHeading
          eyebrow="Safari packages"
          tone="dark"
          title={
            <>
              Two circuits.
              <br />
              <span className="text-beige-brand">Two different Tanzanias.</span>
            </>
          }
          intro="The north is the Tanzania of the postcards: the Serengeti, the crater, the migration. The south is bigger, wilder and almost empty, with boat safaris and walking safaris the north can't offer. We run both."
          action={{ href: "/packages", label: "All packages" }}
        />

        <div className="mt-16 space-y-16 md:mt-20 md:space-y-20">
          <CircuitBlock
            label="Northern Circuit"
            blurb="Serengeti · Ngorongoro · Tarangire · Lake Manyara"
            packages={NORTH}
            href="/packages?circuit=northern"
          />
          <CircuitBlock
            label="Southern Circuit"
            blurb="Nyerere · Ruaha · Mikumi · Udzungwa · Katavi · Gombe"
            packages={SOUTH}
            href="/packages?circuit=southern"
          />
        </div>
      </div>
    </section>
  );
}

function CircuitBlock({
  label,
  blurb,
  packages: pkgs,
  href,
}: {
  label: string;
  blurb: string;
  packages: typeof NORTH;
  href: string;
}) {
  return (
    <div>
      <Reveal>
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-5">
          <div>
            <h3 className="text-2xl text-sand-50 md:text-3xl">{label}</h3>
            <p className="mt-1.5 text-sm text-sand-100/55">{blurb}</p>
          </div>
          <ArrowLink href={href} tone="dark">
            View all
          </ArrowLink>
        </div>
      </Reveal>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {pkgs.map((p, i) => (
          <Reveal key={p.slug} as="li" delay={i * 0.08} className="h-full">
            <PackageCard pkg={p} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}

/* ══════════════════════════ DESTINATIONS ════════════════════════════════ */
function DestinationsSection() {
  return (
    <section className="bg-sand-50 py-20 md:py-28 lg:py-32">
      <div className="shell">
        <SectionHeading
          eyebrow="Destinations"
          title={
            <>
              Where you&apos;ll actually <em className="not-italic text-beige-600">go</em>.
            </>
          }
          intro="Thirteen national parks, one collapsed volcano, Africa's highest mountain and an island of spice. Read about each one before you choose."
          action={{ href: "/destinations", label: "All destinations" }}
        />

        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {HOME_DESTINATIONS.map((d, i) => (
            <Reveal key={d.slug} as="li" delay={(i % 3) * 0.08}>
              <DestinationCard destination={d} />
            </Reveal>
          ))}
        </ul>

      </div>
    </section>
  );
}

/* ═══════════════════════════ KILIMANJARO ════════════════════════════════ */
function KilimanjaroSection() {
  return (
    <section className="grain relative isolate overflow-hidden bg-olive-950 py-20 md:py-28 lg:py-32">
      {/* Summit photograph, held far back so the copy stays readable */}
      <Image
        src="/images/kilimanjaro-aerial-crater.jpg"
        alt=""
        fill
        sizes="100vw"
        className="-z-10 object-cover opacity-30"
      />
      <div className="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-olive-950 via-olive-950/85 to-olive-950" />
      <div className="pointer-events-none absolute left-0 top-1/4 -z-10 size-[38rem] -translate-x-1/3 rounded-full bg-[radial-gradient(circle,rgba(216,199,163,0.14),transparent_65%)]" />

      <div className="shell relative">
        <SectionHeading
          eyebrow="Kilimanjaro trekking"
          tone="dark"
          title={
            <>
              5,895 metres.
              <br />
              <span className="text-beige-brand">Six ways to the top.</span>
            </>
          }
          intro="The tallest free-standing mountain on earth, and the only peak of its size an ordinary walker can reach the summit of. You need no ropes or ice axes, only the right route, enough days on the hill and a crew that knows the mountain."
          action={{ href: "/kilimanjaro", label: "All six routes" }}
        />

        {/* Facts strip */}
        <Reveal delay={0.1}>
          <dl className="mt-14 grid grid-cols-2 gap-px overflow-hidden rounded-[26px] border border-white/12 bg-white/12 lg:grid-cols-4">
            {KILI_FACTS.map((f) => (
              <div key={f.label} className="bg-olive-950/90 px-6 py-7">
                <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-sand-100/45">
                  {f.label}
                </dt>
                <dd className="mt-2.5 font-display text-3xl leading-none text-beige-brand">
                  {f.value}
                </dd>
                <p className="mt-2.5 text-[13px] leading-relaxed text-sand-100/60">
                  {f.note}
                </p>
              </div>
            ))}
          </dl>
        </Reveal>

        {/* Featured routes */}
        <div className="mt-16 md:mt-20">
          <Reveal>
            <div className="flex flex-wrap items-end justify-between gap-4 border-b border-white/12 pb-5">
              <div>
                <h3 className="text-2xl text-sand-50 md:text-3xl">
                  The routes people climb most
                </h3>
                <p className="mt-1.5 text-sm text-sand-100/55">
                  Lemosho · Machame · Marangu · Rongai · Umbwe
                </p>
              </div>
              <ArrowLink href="/kilimanjaro" tone="dark">
                View all
              </ArrowLink>
            </div>
          </Reveal>

          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {KILI_ROUTES.map((r, i) => (
              <Reveal key={r.slug} as="li" delay={i * 0.08} className="h-full">
                <RouteCard route={r} />
              </Reveal>
            ))}
          </ul>
        </div>

        {/* What every climb includes */}
        <Reveal delay={0.1}>
          <div className="mt-14 flex flex-col gap-8 rounded-[28px] border border-white/12 bg-white/[0.04] p-8 md:flex-row md:items-center md:justify-between md:p-10">
            <ul className="grid gap-3.5 sm:grid-cols-2 md:flex-1">
              {KILI_INCLUDED.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-[15px] leading-relaxed text-sand-100/80"
                >
                  <Check
                    className="mt-1 size-4 shrink-0 text-beige-brand"
                    strokeWidth={3}
                  />
                  {item}
                </li>
              ))}
            </ul>
            <Link
              href="/kilimanjaro"
              className="inline-flex shrink-0 items-center justify-center gap-2.5 rounded-full bg-beige-brand px-7 py-3.5 text-[15px] font-bold text-olive-950 transition-all hover:-translate-y-0.5 hover:bg-beige-300"
            >
              <Mountain className="size-4" />
              Plan your climb
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
