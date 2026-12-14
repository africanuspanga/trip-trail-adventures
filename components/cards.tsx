import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { TourPackage } from "@/lib/packages";
import type { Destination } from "@/lib/destinations";
import type { KilimanjaroRoute } from "@/lib/kilimanjaro";

/* ── Package card ──────────────────────────────────────────────────────── */
export function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-olive-950/10 bg-white transition-colors duration-300 hover:border-olive-950/20">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand-200">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[13px] tabular-nums text-bark-500">
          {pkg.days} days, {pkg.nights} {pkg.nights === 1 ? "night" : "nights"}
        </p>
        <h3 className="mt-3 text-[21px] leading-snug text-olive-950">
          {pkg.title}
        </h3>
        <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-bark-600">
          {pkg.summary}
        </p>

        <Link
          href={`/packages/${pkg.slug}`}
          className="mt-6 flex items-center justify-between border-t border-olive-950/10 pt-4 text-sm font-medium text-olive-800 transition-colors group-hover:text-olive-950"
        >
          View itinerary
          <ArrowUpRight className="size-5" />
          <span className="absolute inset-0" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

/* ── Destination card ──────────────────────────────────────────────────── */
export function DestinationCard({
  destination,
  size = "default",
}: {
  destination: Destination;
  size?: "default" | "tall";
}) {
  return (
    <article
      className={`group relative overflow-hidden rounded-2xl bg-olive-950 ${
        size === "tall" ? "aspect-[3/4] lg:aspect-auto lg:h-full" : "aspect-[4/5]"
      }`}
    >
      <Image
        src={destination.image}
        alt={destination.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-olive-950/90 via-olive-950/30 to-transparent" />

      <div className="relative flex h-full flex-col justify-end p-6">
        <p className="text-[13px] text-sand-100/70">{destination.circuit}</p>
        <h3 className="mt-1 flex items-center justify-between gap-4 text-2xl leading-tight text-sand-50">
          {destination.name}
          <ArrowUpRight
            className="size-5 shrink-0 text-sand-100/70 transition-colors group-hover:text-sand-50"
            strokeWidth={1.5}
          />
        </h3>
        <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-sand-100/75">
          {destination.summary}
        </p>
        <Link
          href={`/destinations/${destination.slug}`}
          className="absolute inset-0"
          aria-label={`Read about ${destination.name}`}
        />
      </div>
    </article>
  );
}

/* ── Kilimanjaro route card ────────────────────────────────────────────── */
export function RouteCard({ route }: { route: KilimanjaroRoute }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-olive-900 transition-colors duration-300 hover:border-white/20">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={route.image}
          alt={route.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
        />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[13px] tabular-nums text-sand-100/55">
          {route.length}
        </p>
        <h3 className="mt-2 text-[22px] leading-snug text-sand-50">{route.name}</h3>
        <p className="mt-1 text-sm text-beige-brand">{route.nickname}</p>
        <p className="mt-3 line-clamp-3 flex-1 text-[15px] leading-relaxed text-sand-100/70">
          {route.summary}
        </p>

        <dl className="mt-6 grid grid-cols-[1fr_1fr_auto] items-end gap-4 border-t border-white/10 pt-4 text-sm">
          <div>
            <dt className="text-[13px] text-sand-100/50">Type</dt>
            <dd className="mt-1 text-sand-100">{route.type}</dd>
          </div>
          <div>
            <dt className="text-[13px] text-sand-100/50">Difficulty</dt>
            <dd className="mt-1 text-sand-100">{route.difficulty}</dd>
          </div>
          <Link
            href={`/kilimanjaro/${route.slug}`}
            aria-label={`Route details: ${route.name}`}
            className="text-sand-100/70 transition-colors group-hover:text-sand-50"
          >
            <ArrowUpRight className="size-5" strokeWidth={1.5} />
            <span className="absolute inset-0" aria-hidden />
          </Link>
        </dl>
      </div>
    </article>
  );
}

/* ── Compact meta row used on detail pages ─────────────────────────────── */
export function MetaRow({
  items,
}: {
  /** icon is accepted for older call sites but no longer drawn. */
  items: { label: string; value: string; icon?: "days" | "place" | "peak" }[];
}) {
  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-olive-950/10 bg-olive-950/10 sm:grid-cols-4">
      {items.map((item) => {
        return (
          <div key={item.label} className="bg-sand-50 px-5 py-5">
            <dt className="text-[13px] text-bark-500">{item.label}</dt>
            <dd className="mt-1 font-display text-lg text-olive-950">
              {item.value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
