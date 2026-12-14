import Image from "next/image";
import { Mail, MessageCircle, Phone } from "lucide-react";
import { site, whatsappLink } from "@/lib/site";
import { ButtonLink, Reveal } from "./ui";

export function CtaSection({
  eyebrow = "Ready when you are",
  title = (
    <>
      Let&apos;s build the trip
      <br />
      <span className="text-beige-brand">you actually want.</span>
    </>
  ),
  intro = "Tell us roughly what you have in mind: how long, what you want to see, how you like to travel. We'll come back within 24 hours with a tailored itinerary, and there's no obligation.",
  href = "/book",
  cta = "Start your booking",
  image = "/images/kilimanjaro-arms-open.jpg",
}: {
  eyebrow?: string;
  title?: React.ReactNode;
  intro?: string;
  href?: string;
  cta?: string;
  image?: string;
}) {
  return (
    <section className="relative overflow-hidden bg-olive-950">
      <Image
        src={image}
        alt=""
        fill
        sizes="100vw"
        className="object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-olive-950 via-olive-950/92 to-olive-950/55" />

      <div className="shell relative py-20 md:py-28 lg:py-32">
        <div className="max-w-2xl">
          <Reveal>
            <p className="eyebrow text-beige-brand">{eyebrow}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <h2 className="mt-5 text-4xl leading-[1.05] text-sand-50 sm:text-5xl lg:text-[3.7rem]">
              {title}
            </h2>
          </Reveal>
          <Reveal delay={0.12}>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-sand-100/75">
              {intro}
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
              <ButtonLink href={href}>{cta}</ButtonLink>
              <a
                href={whatsappLink(
                  `Hello ${site.shortName}! I'd like to plan a trip to Tanzania.`,
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 rounded-xl border border-white/25 px-7 py-3.5 text-[15px] font-medium text-sand-50 transition-colors duration-300 hover:border-[#25D366] hover:text-[#25D366]"
              >
                <MessageCircle className="size-4" />
                Chat on WhatsApp
              </a>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-11 flex flex-col gap-5 border-t border-white/12 pt-8 sm:flex-row sm:gap-10">
              <a
                href={site.phoneHref}
                className="group flex items-center gap-3 text-sand-100/80 transition-colors hover:text-beige-brand"
              >
                <Phone className="size-5 shrink-0 text-sand-100/50" strokeWidth={1.5} />
                <span>
                  <span className="block text-[13px] text-sand-100/55">
                    Call or WhatsApp
                  </span>
                  <span className="block font-medium">{site.phone}</span>
                </span>
              </a>
              <a
                href={`mailto:${site.email}`}
                className="group flex items-center gap-3 text-sand-100/80 transition-colors hover:text-beige-brand"
              >
                <Mail className="size-5 shrink-0 text-sand-100/50" strokeWidth={1.5} />
                <span>
                  <span className="block text-[13px] text-sand-100/55">
                    Email us
                  </span>
                  <span className="block font-medium">{site.email}</span>
                </span>
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
