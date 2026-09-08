import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[85svh] items-center overflow-hidden bg-forest-950">
      <Image
        src="/images/tarangire.jpg"
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-forest-950 via-forest-950/85 to-forest-950/60" />
      <div className="grain absolute inset-0" />

      <div className="shell relative py-32 text-center">
        <p className="eyebrow justify-center text-amber-brand">Lost the trail</p>
        <h1 className="mt-6 font-display text-[5rem] leading-none text-amber-brand sm:text-[8rem]">
          404
        </h1>
        <p className="mx-auto mt-6 max-w-lg text-lg leading-relaxed text-sand-100/75">
          This page has wandered off into the long grass. Let&apos;s get you back
          onto a road we know.
        </p>

        <div className="mt-10 flex flex-wrap justify-center gap-3">
          {[
            ["Home", "/"],
            ["Safari packages", "/packages"],
            ["Kilimanjaro", "/kilimanjaro"],
            ["Destinations", "/destinations"],
          ].map(([label, href], i) => (
            <Link
              key={href}
              href={href}
              className={`group inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-bold transition-all hover:-translate-y-0.5 ${
                i === 0
                  ? "bg-amber-brand text-forest-950 hover:bg-amber-300"
                  : "border border-white/25 text-sand-50 hover:border-amber-brand hover:text-amber-brand"
              }`}
            >
              {label}
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
