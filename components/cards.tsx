import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, CalendarDays, MapPin, Mountain } from "lucide-react";
import type { TourPackage } from "@/lib/packages";
import type { Destination } from "@/lib/destinations";
import type { KilimanjaroRoute } from "@/lib/kilimanjaro";

/* ── Package card ──────────────────────────────────────────────────────── */
export function PackageCard({ pkg }: { pkg: TourPackage }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-sand-300/60 bg-white transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-brand/40 hover:shadow-[0_28px_60px_-24px_rgba(13,36,23,0.35)]">
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image
          src={pkg.image}
          alt={pkg.title}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950/70 via-forest-950/5 to-transparent" />

        <span className="absolute left-4 top-4 rounded-full bg-amber-brand px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-forest-950">
          {pkg.days} Days
        </span>

        <div className="absolute inset-x-4 bottom-4 flex flex-wrap gap-1.5">
          {pkg.parks.slice(0, 2).map((p) => (
            <span
              key={p}
              className="rounded-full bg-forest-950/55 px-2.5 py-1 text-[11px] font-semibold text-sand-100 backdrop-blur-sm"
            >
              {p}
            </span>
          ))}
          {pkg.parks.length > 2 && (
            <span className="rounded-full bg-forest-950/55 px-2.5 py-1 text-[11px] font-semibold text-sand-100 backdrop-blur-sm">
              +{pkg.parks.length - 2}
            </span>
          )}
        </div>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-bark-500">
          {pkg.subtitle}
        </p>
        <h3 className="mt-2.5 text-[21px] leading-snug text-forest-950">
          {pkg.title}
        </h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-bark-700/80">
          {pkg.summary}
        </p>

        <div className="mt-6 flex items-center justify-between border-t border-sand-200 pt-5">
          <span className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-bark-600">
            <MapPin className="size-3.5" />
            {pkg.circuit.replace(" Circuit", "")}
          </span>
          <Link
            href={`/packages/${pkg.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-bold text-forest-800 transition-colors group-hover:text-amber-700"
          >
            Read more
            <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            <span className="absolute inset-0" aria-hidden />
          </Link>
        </div>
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
      className={`group relative overflow-hidden rounded-[26px] bg-forest-950 ${
        size === "tall" ? "aspect-[3/4] lg:aspect-auto lg:h-full" : "aspect-[4/5]"
      }`}
    >
      <Image
        src={destination.image}
        alt={destination.name}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
        className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.08]"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/45 to-forest-950/5" />
      <div className="absolute inset-0 bg-gradient-to-t from-amber-brand/0 to-amber-brand/0 transition-colors duration-500 group-hover:from-amber-brand/15" />

      <div className="relative flex h-full flex-col justify-end p-6">
        <span className="mb-3 w-fit rounded-full border border-white/25 bg-white/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-sand-100 backdrop-blur-sm">
          {destination.circuit}
        </span>
        <h3 className="text-2xl leading-tight text-sand-50">{destination.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-sand-100/75 line-clamp-3">
          {destination.summary}
        </p>

        <Link
          href={`/destinations/${destination.slug}`}
          className="mt-5 inline-flex w-fit items-center gap-2 rounded-full bg-sand-50 px-5 py-2.5 text-[13px] font-bold text-forest-950 transition-all duration-300 group-hover:bg-amber-brand"
        >
          Read more
          <ArrowUpRight className="size-3.5" />
          <span className="absolute inset-0" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

/* ── Kilimanjaro route card ────────────────────────────────────────────── */
export function RouteCard({ route }: { route: KilimanjaroRoute }) {
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-white/10 bg-white/[0.04] transition-all duration-500 hover:-translate-y-1.5 hover:border-amber-brand/40 hover:bg-white/[0.07]">
      <div className="relative aspect-[16/10] overflow-hidden">
        <Image
          src={route.image}
          alt={route.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1280px) 50vw, 33vw"
          className="object-cover transition-transform duration-[900ms] ease-out group-hover:scale-[1.07]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/20 to-transparent" />
        <span className="absolute left-4 top-4 rounded-full bg-amber-brand px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-forest-950">
          {route.length}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-[22px] leading-snug text-sand-50">{route.name}</h3>
        <p className="mt-1.5 text-[13px] font-semibold text-amber-brand">
          {route.nickname}
        </p>
        <p className="mt-3.5 flex-1 text-[15px] leading-relaxed text-sand-100/70">
          {route.summary}
        </p>

        <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-white/10 pt-5 text-sm">
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-sand-100/45">
              Type
            </dt>
            <dd className="mt-0.5 font-semibold text-sand-100">{route.type}</dd>
          </div>
          <div>
            <dt className="text-[10px] font-bold uppercase tracking-[0.16em] text-sand-100/45">
              Difficulty
            </dt>
            <dd className="mt-0.5 font-semibold text-sand-100">{route.difficulty}</dd>
          </div>
        </dl>

        <Link
          href={`/kilimanjaro/${route.slug}`}
          className="mt-6 inline-flex items-center gap-1.5 text-sm font-bold text-amber-brand"
        >
          Route details
          <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          <span className="absolute inset-0" aria-hidden />
        </Link>
      </div>
    </article>
  );
}

/* ── Compact meta row used on detail pages ─────────────────────────────── */
export function MetaRow({
  items,
}: {
  items: { label: string; value: string; icon?: "days" | "place" | "peak" }[];
}) {
  const icons = {
    days: CalendarDays,
    place: MapPin,
    peak: Mountain,
  } as const;

  return (
    <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-sand-300/70 bg-sand-300/70 sm:grid-cols-4">
      {items.map((item) => {
        const Icon = item.icon ? icons[item.icon] : null;
        return (
          <div key={item.label} className="bg-sand-50 px-5 py-5">
            <dt className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-bark-500">
              {Icon && <Icon className="size-3" />}
              {item.label}
            </dt>
            <dd className="mt-1.5 font-display text-lg text-forest-950">
              {item.value}
            </dd>
          </div>
        );
      })}
    </dl>
  );
}
