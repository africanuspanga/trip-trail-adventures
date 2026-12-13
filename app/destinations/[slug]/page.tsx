import { metaDescription } from "@/lib/site";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarClock, Check, Plane } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { CtaSection } from "@/components/cta-section";
import { DestinationCard } from "@/components/cards";
import { ButtonLink, Reveal } from "@/components/ui";
import { destinations, getDestination } from "@/lib/destinations";
import { packages } from "@/lib/packages";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return destinations.map((d) => ({ slug: d.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const d = getDestination(slug);
  if (!d) return {};
  return {
    title: d.name,
    alternates: { canonical: `/destinations/${d.slug}` },
    description: metaDescription(d.summary),
    openGraph: {
      title: `${d.name} · Trip Trail Adventures`,
      description: metaDescription(d.summary),
      images: [{ url: d.image }],
    },
  };
}

export default async function DestinationPage({ params }: Params) {
  const { slug } = await params;
  const destination = getDestination(slug);
  if (!destination) notFound();

  // Itineraries that actually visit this destination.
  const related = packages
    .filter((p) =>
      p.parks.some((park) => {
        const key = destination.name
          .replace(" National Park", "")
          .replace("Mount ", "")
          .split(" (")[0]
          .toLowerCase();
        return park.toLowerCase().includes(key);
      }),
    )
    .slice(0, 3);

  const more = destinations
    .filter((d) => d.slug !== destination.slug && d.circuit === destination.circuit)
    .slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={destination.circuit}
        title={destination.name}
        intro={destination.tagline}
        image={destination.image}
        size="tall"
        crumbs={[
          { label: "Destinations", href: "/destinations" },
          { label: destination.name },
        ]}
      />

      {/* Stats strip */}
      <section className="border-b border-sand-200 bg-sand-100">
        <div className="shell">
          <dl className="grid grid-cols-2 divide-sand-300/70 sm:grid-cols-4 sm:divide-x">
            {destination.stats.map((s) => (
              <div key={s.label} className="px-1 py-7 sm:px-6">
                <dt className="text-[10px] font-bold uppercase tracking-[0.18em] text-bark-500">
                  {s.label}
                </dt>
                <dd className="mt-2 font-display text-2xl text-olive-950 md:text-3xl">
                  {s.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Body */}
      <section className="bg-sand-50 py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-16">
            <article className="lg:col-span-7 xl:col-span-8">
              {destination.body.map((block, i) => (
                <Reveal key={block.heading} delay={i * 0.04}>
                  <div className="mb-11 last:mb-0">
                    <h2 className="text-2xl leading-snug text-olive-950 md:text-[2rem]">
                      {block.heading}
                    </h2>
                    <p className="mt-4 text-[17px] leading-[1.75] text-bark-700/90">
                      {block.text}
                    </p>
                  </div>
                </Reveal>
              ))}

              {/* Gallery */}
              <Reveal>
                <div className="mt-14 grid grid-cols-2 gap-3 sm:gap-4">
                  {destination.gallery.map((src, i) => (
                    <div
                      key={src + i}
                      className={`relative overflow-hidden rounded-2xl ${
                        i === 0 ? "col-span-2 aspect-[16/9]" : "aspect-[4/3]"
                      }`}
                    >
                      <Image
                        src={src}
                        alt={`${destination.name}, image ${i + 1}`}
                        fill
                        sizes="(max-width: 768px) 100vw, 55vw"
                        className="object-cover transition-transform duration-700 hover:scale-105"
                      />
                    </div>
                  ))}
                </div>
              </Reveal>
            </article>

            {/* Sidebar */}
            <aside className="lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-28 lg:space-y-5">
                <Reveal>
                  <div className="rounded-[26px] border border-sand-300/70 bg-white p-7">
                    <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                      Highlights
                    </h3>
                    <ul className="mt-5 space-y-3.5">
                      {destination.highlights.map((h) => (
                        <li key={h} className="flex gap-3 text-[15px] leading-relaxed text-bark-700">
                          <Check className="mt-1 size-4 shrink-0 text-beige-600" strokeWidth={3} />
                          {h}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>

                <Reveal delay={0.06}>
                  <div className="mt-5 space-y-5 lg:mt-0">
                    <InfoCard icon={CalendarClock} title="Best time to visit">
                      {destination.bestTime}
                    </InfoCard>
                    <InfoCard icon={Plane} title="Getting there">
                      {destination.gettingThere}
                    </InfoCard>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="mt-5 rounded-[26px] bg-olive-950 p-7 lg:mt-0">
                    <h3 className="text-xl text-sand-50">
                      Add {destination.name.replace(" National Park", "")} to your trip
                    </h3>
                    <p className="mt-2.5 text-[15px] leading-relaxed text-sand-100/70">
                      Tell us your dates and we&apos;ll build an itinerary around it.
                    </p>
                    <ButtonLink
                      href={`/book?tour=${encodeURIComponent(destination.name)}`}
                      className="mt-6 w-full"
                    >
                      Book now
                    </ButtonLink>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Related packages */}
      {related.length > 0 && (
        <section className="border-t border-sand-200 bg-sand-100 py-16 md:py-24">
          <div className="shell">
            <Reveal>
              <div className="flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="eyebrow text-bark-600">Itineraries</p>
                  <h2 className="mt-4 text-3xl leading-tight text-olive-950 sm:text-4xl">
                    Tours that visit {destination.name.replace(" National Park", "")}
                  </h2>
                </div>
                <Link
                  href="/packages"
                  className="text-sm font-bold text-olive-800 underline underline-offset-4 hover:text-beige-700"
                >
                  All packages →
                </Link>
              </div>
            </Reveal>

            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((p, i) => (
                <Reveal key={p.slug} as="li" delay={i * 0.08} className="h-full">
                  <RelatedPackage
                    href={`/packages/${p.slug}`}
                    image={p.image}
                    title={p.title}
                    meta={p.subtitle}
                    text={p.summary}
                  />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* More destinations */}
      {more.length > 0 && (
        <section className="bg-sand-50 py-16 md:py-24">
          <div className="shell">
            <Reveal>
              <h2 className="text-3xl leading-tight text-olive-950 sm:text-4xl">
                More in the {destination.circuit.replace(" Circuit", "")}
              </h2>
            </Reveal>
            <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {more.map((d, i) => (
                <Reveal key={d.slug} as="li" delay={i * 0.08}>
                  <DestinationCard destination={d} />
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      <CtaSection image={destination.gallery[1] ?? destination.image} />
    </>
  );
}

function InfoCard({
  icon: Icon,
  title,
  children,
}: {
  icon: React.ComponentType<{ className?: string }>;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="rounded-[26px] border border-sand-300/70 bg-white p-7">
      <h3 className="flex items-center gap-2.5 font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
        <Icon className="size-4 text-olive-600" />
        {title}
      </h3>
      <p className="mt-4 text-[15px] leading-relaxed text-bark-700">{children}</p>
    </div>
  );
}

function RelatedPackage({
  href,
  image,
  title,
  meta,
  text,
}: {
  href: string;
  image: string;
  title: string;
  meta: string;
  text: string;
}) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-sand-300/60 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-beige-brand/40 hover:shadow-[0_28px_60px_-24px_rgba(42,48,23,0.3)]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={image}
          alt=""
          fill
          sizes="(max-width: 768px) 100vw, 33vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-bark-500">
          {meta}
        </p>
        <h3 className="mt-2 text-lg leading-snug text-olive-950">
          <Link href={href}>
            {title}
            <span className="absolute inset-0" aria-hidden />
          </Link>
        </h3>
        <p className="mt-2.5 flex-1 text-[15px] leading-relaxed text-bark-700/80">
          {text}
        </p>
        <span className="mt-5 text-sm font-bold text-olive-800 transition-colors group-hover:text-beige-700">
          Read more →
        </span>
      </div>
    </article>
  );
}
