import type { Metadata } from "next";
import Image from "next/image";
import {
  Compass,
  HeartHandshake,
  Leaf,
  Mountain,
  ShieldCheck,
  Truck,
  Users,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { RecommendedBy } from "@/components/recommended-by";
import { CtaSection } from "@/components/cta-section";
import { Reveal, SectionHeading } from "@/components/ui";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Green Mile Safari is a Tanzanian tour operator running Northern and Southern Circuit safaris, Kilimanjaro treks and Zanzibar escapes with our own guides and our own vehicles.",
};

const VALUES = [
  {
    icon: Compass,
    title: "Guides who grew up here",
    text: "Every driver-guide on our team is Tanzanian, licensed and English-speaking. They read the bush the way you read a street, which is why our clients see things other vehicles drive past.",
  },
  {
    icon: Truck,
    title: "Our own fleet",
    text: "4WD pop-up roof Land Cruisers, maintained in-house and checked before every departure. No subcontracted vehicles, no surprises on a dirt road four hours from anywhere.",
  },
  {
    icon: Mountain,
    title: "Serious about the mountain",
    text: "Six Kilimanjaro routes, longer acclimatisation profiles as standard, emergency oxygen on every climb, a pre-climb gear check and a full safety briefing before you set off.",
  },
  {
    icon: HeartHandshake,
    title: "Fair to our crews",
    text: "We follow KPAP guidelines on porter loads, pay and welfare, and we advise every climber on tipping so the people who carry your kit are properly looked after.",
  },
  {
    icon: Leaf,
    title: "Light on the ground",
    text: "Park fees, concession fees and conservation levies are built into every itinerary. That money goes directly to TANAPA and the communities living alongside these parks.",
  },
  {
    icon: Users,
    title: "Private, not packaged",
    text: "Nothing we sell is a fixed departure with strangers. Your vehicle is yours, your guide is yours, and the itinerary bends around what your group actually wants.",
  },
] as const;

const NUMBERS = [
  { value: "20+", label: "Itineraries across Tanzania" },
  { value: "13", label: "Parks and destinations" },
  { value: "6", label: "Kilimanjaro routes" },
  { value: "24h", label: "Enquiry response time" },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Green Mile"
        title={
          <>
            A Tanzanian company,
            <br />
            showing you Tanzania.
          </>
        }
        intro="We run safaris across the Northern, Southern and Western Circuits, treks on all six Kilimanjaro routes and beach extensions to Zanzibar, with our own guides, our own vehicles and itineraries built one at a time."
        image="/images/wildlife-lions-pair.jpg"
        crumbs={[{ label: "About" }]}
      />

      {/* Story */}
      <section className="bg-sand-50 py-20 md:py-28">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-20">
            <div className="lg:col-span-6">
              <Reveal>
                <p className="eyebrow text-bark-600">Who we are</p>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 className="mt-4 text-3xl leading-[1.08] text-forest-950 sm:text-4xl lg:text-[2.9rem]">
                  Two circuits, one mountain, and a country most operators only
                  show you half of.
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <div className="mt-7 space-y-4 text-[17px] leading-relaxed text-bark-700/88">
                  <p>
                    Most Tanzania itineraries stop at the Serengeti and the
                    Ngorongoro Crater. They are extraordinary, and we run them,
                    but they are one part of a country that also contains Africa&apos;s
                    largest national park, the world&apos;s longest-studied
                    chimpanzee population, an unbroken forest holding primates found
                    nowhere else, and floodplains in the far west where buffalo
                    still move a thousand at a time.
                  </p>
                  <p>
                    Green Mile Safari works across all of it. We operate out of
                    Arusha for the Northern Circuit and Kilimanjaro, and out of Dar
                    es Salaam and Kigoma for the Southern and Western Circuits. That
                    dual base is unusual, and it is deliberate: it lets us build
                    trips that cross the country rather than circling one corner of
                    it.
                  </p>
                  <p>
                    Everything we sell is private and tailor-made. There are no
                    fixed departures and no shared vehicles. You tell us how long
                    you have, what you want to see and how you like to travel, and
                    we build the route around that, then adjust it on the ground
                    when the wildlife does something more interesting than the plan.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={0.18}>
                <dl className="mt-12 grid grid-cols-2 gap-8 border-t border-sand-300 pt-9 sm:grid-cols-4">
                  {NUMBERS.map((n) => (
                    <div key={n.label}>
                      <dt className="font-display text-4xl leading-none text-amber-600">
                        {n.value}
                      </dt>
                      <dd className="mt-2.5 text-[13px] font-semibold leading-snug text-bark-600">
                        {n.label}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            </div>

            <div className="lg:col-span-6">
              <Reveal delay={0.08}>
                <div className="grid grid-cols-2 gap-4">
                  <div className="relative col-span-2 aspect-[16/10] overflow-hidden rounded-[28px]">
                    <Image
                      src="/images/wildlife-cheetahs-log.jpg"
                      alt="Three cheetahs on a fallen tree in the Serengeti"
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-[24px]">
                    <Image
                      src="/images/kilimanjaro-porters-sunrise.jpg"
                      alt="Porters on Kilimanjaro at sunrise"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="relative aspect-square overflow-hidden rounded-[24px]">
                    <Image
                      src="/images/wildlife-leopard-tree.jpg"
                      alt="A leopard resting in an acacia tree"
                      fill
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                </div>
              </Reveal>

              <Reveal delay={0.16}>
                <div className="mt-6 flex items-start gap-4 rounded-[24px] border border-sand-300/70 bg-white p-6">
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-forest-900 text-amber-brand">
                    <ShieldCheck className="size-5" />
                  </span>
                  <p className="text-[15px] leading-relaxed text-bark-700">
                    <span className="font-bold text-forest-950">
                      Licensed and registered.
                    </span>{" "}
                    We are a licensed Tanzanian tour operator working under TANAPA
                    and Tanzania Tourist Board regulation, with all park entrance,
                    concession and government fees included in every quoted
                    itinerary.
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="grain relative overflow-hidden bg-forest-950 py-20 md:py-28">
        <div className="pointer-events-none absolute -right-40 top-0 size-[40rem] rounded-full bg-[radial-gradient(circle,rgba(246,186,50,0.13),transparent_65%)]" />

        <div className="shell relative">
          <SectionHeading
            eyebrow="How we work"
            tone="dark"
            align="center"
            title={
              <>
                Six things we don&apos;t
                <br />
                <span className="text-amber-brand">compromise on.</span>
              </>
            }
          />

          <ul className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} as="li" delay={(i % 3) * 0.08}>
                <div className="h-full rounded-[26px] border border-white/10 bg-white/[0.04] p-7 transition-colors duration-500 hover:border-amber-brand/30 hover:bg-white/[0.07]">
                  <span className="grid size-12 place-items-center rounded-2xl bg-amber-brand text-forest-950">
                    <v.icon className="size-5" />
                  </span>
                  <h3 className="mt-5 text-xl text-sand-50">{v.title}</h3>
                  <p className="mt-3 text-[15px] leading-relaxed text-sand-100/70">
                    {v.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <RecommendedBy />

      <CtaSection
        eyebrow="Let's talk"
        title={
          <>
            Start with a conversation,
            <br />
            <span className="text-amber-brand">not a booking form.</span>
          </>
        }
        intro="Send us a rough idea and we'll come back with a real itinerary: dates, parks, lodges, driving times, the lot. If it isn't right, we'll change it until it is."
        image="/images/balloon-safari.jpg"
      />
    </>
  );
}
