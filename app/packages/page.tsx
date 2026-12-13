import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { PackageCard } from "@/components/cards";
import { CtaSection } from "@/components/cta-section";
import { Reveal } from "@/components/ui";
import { packagesByCircuit } from "@/lib/packages";
import { CircuitTabs } from "./circuit-tabs";

export const metadata: Metadata = {
  alternates: { canonical: "/packages" },
  title: "Tanzania Safari Packages & Itineraries",
  description:
    "Twenty Northern and Southern Circuit safari itineraries across Tanzania, from a two-day escape to a fourteen-day western journey. Every trip tailored to your dates.",
};

const NORTH = packagesByCircuit("Northern Circuit");
const SOUTH = packagesByCircuit("Southern Circuit");

export default function PackagesPage() {
  return (
    <>
      <PageHero
        eyebrow="Safari packages"
        title={
          <>
            Twenty itineraries.
            <br />
            None of them fixed.
          </>
        }
        intro="Use these as a starting point. Every one can be lengthened, shortened, combined or rebuilt around the dates you have and the animals you want to see."
        image="/images/safari-4-days.jpg"
        crumbs={[{ label: "Packages" }]}
      />

      <CircuitTabs
        northCount={NORTH.length}
        southCount={SOUTH.length}
        north={
          <PackageGrid
            title="Northern Circuit"
            blurb="Arusha-based journeys through the Serengeti, Ngorongoro Crater, Tarangire and Lake Manyara. This is the Tanzania of the Great Migration and the Big Five."
            list={NORTH}
          />
        }
        south={
          <PackageGrid
            title="Southern & Western Circuit"
            blurb="Departing Dar es Salaam or Kigoma for Nyerere, Ruaha, Mikumi, Udzungwa, Saadani, Katavi and Gombe. Boat safaris, walking safaris and genuine solitude."
            list={SOUTH}
          />
        }
      />

      <CtaSection
        eyebrow="Nothing quite right?"
        title={
          <>
            Every itinerary here
            <br />
            <span className="text-beige-brand">started as a custom one.</span>
          </>
        }
        intro="Send us your dates, your group and roughly what you want out of the trip. We'll come back with a day-by-day route built around your dates."
        image="/images/wildlife-lions-pair.jpg"
      />
    </>
  );
}

function PackageGrid({
  title,
  blurb,
  list,
}: {
  title: string;
  blurb: string;
  list: typeof NORTH;
}) {
  return (
    <div>
      <Reveal>
        <div className="max-w-2xl">
          <h2 className="text-3xl leading-tight text-olive-950 sm:text-4xl">
            {title}
          </h2>
          <p className="mt-4 text-[17px] leading-relaxed text-bark-700/85">{blurb}</p>
        </div>
      </Reveal>

      <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((p, i) => (
          <Reveal key={p.slug} as="li" delay={(i % 3) * 0.08} className="h-full">
            <PackageCard pkg={p} />
          </Reveal>
        ))}
      </ul>
    </div>
  );
}
