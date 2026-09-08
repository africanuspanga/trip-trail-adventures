import Image from "next/image";
import { partners } from "@/lib/site";
import { Reveal } from "./ui";

export function RecommendedBy() {
  // Doubled so the marquee can loop seamlessly at -50%.
  const loop = [...partners, ...partners];

  return (
    <section className="border-y border-sand-200 bg-sand-100 py-14 md:py-16">
      <div className="shell">
        <Reveal>
          <p className="text-center text-[11px] font-bold uppercase tracking-[0.24em] text-bark-500">
            Recommended by · Trusted by · Licensed with
          </p>
        </Reveal>
      </div>

      <Reveal delay={0.1}>
        <div className="mask-fade-x mt-9 overflow-hidden">
          <ul className="animate-marquee flex w-max items-center gap-12 md:gap-20">
            {loop.map((p, i) => (
              <li key={`${p.name}-${i}`} className="shrink-0">
                <Image
                  src={p.src}
                  alt={p.name}
                  width={220}
                  height={90}
                  className="h-9 w-auto object-contain transition-transform duration-500 hover:scale-105 md:h-11"
                />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
