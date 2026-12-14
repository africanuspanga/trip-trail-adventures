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
          <p className="text-center text-[13px] font-medium text-bark-500">
            Recommended by and licensed with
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
                  className="h-9 w-auto object-contain md:h-11"
                />
              </li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
