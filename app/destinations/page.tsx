import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { DestinationCard } from "@/components/cards";
import { CtaSection } from "@/components/cta-section";
import { Reveal } from "@/components/ui";
import { destinations, type Circuit } from "@/lib/destinations";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations" },
  title: "Tanzania Safari Destinations",
  description:
    "Thirteen Tanzanian destinations: Serengeti, Ngorongoro, Tarangire, Lake Manyara, Kilimanjaro, Nyerere, Ruaha, Mikumi, Udzungwa, Saadani, Katavi, Gombe and Zanzibar.",
};

const ORDER: Circuit[] = [
  "Northern Circuit",
  "Southern Circuit",
  "Western Circuit",
  "Coast & Islands",
];

const BLURBS: Record<Circuit, string> = {
  "Northern Circuit":
    "The Tanzania most people picture: the Serengeti plains, the Ngorongoro Crater, Tarangire's baobabs and the roof of Africa. All within a few hours of Arusha.",
  "Southern Circuit":
    "Bigger, wilder and far quieter. Boat safaris on the Rufiji, walking safaris with an armed ranger, and days where you see no other vehicle.",
  "Western Circuit":
    "The remote west, reached by air and boat: chimpanzees in Jane Goodall's forest and floodplains where buffalo move a thousand at a time.",
  "Coast & Islands":
    "Where a Tanzanian journey usually ends: coral sand, dhows, spice farms and a thousand years of Indian Ocean trade.",
};

export default function DestinationsPage() {
  return (
    <>
      <PageHero
        eyebrow="Destinations"
        title={
          <>
            Every park worth
            <br />
            crossing a continent for.
          </>
        }
        intro="Thirteen destinations across four regions of Tanzania. Read about each one, what lives there, when to go and how we travel it, then tell us which ones you want."
        image="/images/serengeti.jpg"
        crumbs={[{ label: "Destinations" }]}
      />

      <div className="bg-sand-50 py-20 md:py-28">
        <div className="shell space-y-20 md:space-y-28">
          {ORDER.map((circuit) => {
            const list = destinations.filter((d) => d.circuit === circuit);
            if (list.length === 0) return null;

            return (
              <section key={circuit}>
                <Reveal>
                  <div className="max-w-2xl">
                    <p className="eyebrow text-bark-600">{circuit}</p>
                    <h2 className="mt-4 text-3xl leading-tight text-olive-950 sm:text-4xl">
                      {circuit === "Coast & Islands"
                        ? "Coast & Islands"
                        : `The ${circuit.replace(" Circuit", "")} Circuit`}
                    </h2>
                    <p className="mt-4 text-[17px] leading-relaxed text-bark-700/85">
                      {BLURBS[circuit]}
                    </p>
                  </div>
                </Reveal>

                <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                  {list.map((d, i) => (
                    <Reveal key={d.slug} as="li" delay={(i % 3) * 0.08}>
                      <DestinationCard destination={d} />
                    </Reveal>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </div>

      <CtaSection
        eyebrow="Not sure where to start?"
        title={
          <>
            Tell us what you want
            <br />
            <span className="text-beige-brand">to see. We&apos;ll do the rest.</span>
          </>
        }
        intro="Migration crossings, chimpanzees, a summit, or simply a week of quiet under canvas. Send us the shape of it and we'll build the route."
        image="/images/wildlife-cheetahs-log.jpg"
      />
    </>
  );
}
