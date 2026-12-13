import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";
import { SocialLinks } from "@/components/social-links";

export const metadata: Metadata = {
  alternates: { canonical: "/contact" },
  title: "Contact Us in Arusha, Tanzania",
  description: `Call or WhatsApp Trip Trail Adventures in Arusha on ${site.phone}, or email ${site.email}. We reply to every enquiry within 24 hours.`,
};

const CHANNELS: {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  href: string;
  note: string;
  external?: boolean;
}[] = [
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: site.phone,
    href: whatsappLink(`Hello ${site.shortName}!`),
    note: "Fastest. Usually answered within the hour",
    external: true,
  },
  {
    icon: Phone,
    label: "Telephone",
    value: site.phone,
    href: site.phoneHref,
    note: "Mon – Sun, 07:00 – 21:00 EAT",
  },
  {
    icon: Mail,
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "Detailed enquiries and itineraries",
  },
  {
    icon: MapPin,
    label: "Office",
    value: site.base,
    href: "https://www.google.com/maps/search/?api=1&query=Arusha%2C+Tanzania",
    note: "Gateway to the Northern Circuit and Kilimanjaro",
    external: true,
  },
];

/* An email address only gets one sensible break point. Without this the
   browser breaks mid-domain and leaves an orphan letter on the second line. */
function wrapAtDomain(value: string) {
  const at = value.indexOf("@");
  if (at <= 0) return value;
  return (
    <>
      {value.slice(0, at)}
      <wbr />
      {value.slice(at)}
    </>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title={
          <>
            Talk to someone
            <br />
            who&apos;s been there.
          </>
        }
        intro="Questions about routes, seasons, park fees or which circuit suits you? Ask us anything. There's no obligation and no sales pitch."
        image="/images/wildlife-zebras-pair.jpg"
        crumbs={[{ label: "Contact" }]}
      />

      {/* Channels */}
      <section className="border-b border-sand-200 bg-sand-50 py-16 md:py-20">
        <div className="shell">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {CHANNELS.map((c, i) => (
              <Reveal key={c.label} as="li" delay={i * 0.08}>
                <a
                  href={c.href}
                  {...(c.external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="group flex h-full flex-col rounded-[26px] border border-sand-300/70 bg-white p-7 transition-all duration-500 hover:-translate-y-1 hover:border-beige-brand/50 hover:shadow-[0_24px_50px_-24px_rgba(42,48,23,0.3)]"
                >
                  <span className="grid size-12 place-items-center rounded-2xl bg-olive-900 text-beige-brand transition-colors group-hover:bg-beige-brand group-hover:text-olive-950">
                    <c.icon className="size-5" />
                  </span>
                  <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                    {c.label}
                  </p>
                  {/* The booking address is far longer than the phone numbers,
                      so long values step down a size and wrap at the @. */}
                  <p
                    className={`mt-2 break-words font-display leading-snug text-olive-950 ${
                      c.value.length > 20 ? "text-lg" : "text-2xl"
                    }`}
                  >
                    {wrapAtDomain(c.value)}
                  </p>
                  <p className="mt-2 text-[14px] leading-relaxed text-bark-600">
                    {c.note}
                  </p>
                </a>
              </Reveal>
            ))}
          </ul>

          <Reveal delay={0.2}>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="flex items-start gap-4 rounded-[24px] border border-sand-300/70 bg-white p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-beige-brand/15 text-beige-700">
                  <MapPin className="size-5" />
                </span>
                <div>
                  <p className="font-sans text-[15px] font-bold text-olive-950">
                    Where we operate from
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-bark-700/85">
                    Based in Arusha, a short drive from Kilimanjaro, Tarangire and
                    the Ngorongoro Crater. We run trips across the Northern, Southern
                    and Western Circuits and on to Zanzibar.
                  </p>
                  <SocialLinks
                    className="mt-4"
                    itemClassName="border-sand-300 text-olive-800"
                  />
                </div>
              </div>

              <div className="flex items-start gap-4 rounded-[24px] border border-sand-300/70 bg-white p-6">
                <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-beige-brand/15 text-beige-700">
                  <Clock className="size-5" />
                </span>
                <div>
                  <p className="font-sans text-[15px] font-bold text-olive-950">
                    Response time
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed text-bark-700/85">
                    Every enquiry gets a reply within 24 hours. WhatsApp messages
                    are usually answered the same hour, East Africa Time.
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Enquiry form */}
      <section className="bg-sand-100 py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-8">
              <Reveal>
                <p className="eyebrow text-bark-600">Send an enquiry</p>
                <h2 className="mt-4 text-3xl leading-tight text-olive-950 sm:text-4xl">
                  Or just fill this in and we&apos;ll come to you.
                </h2>
                <p className="mt-4 max-w-2xl text-[17px] leading-relaxed text-bark-700/85">
                  The same form we use for bookings, but you don&apos;t have to
                  have decided on anything. Leave the tour blank and we&apos;ll
                  suggest what fits.
                </p>
              </Reveal>

              <Reveal delay={0.08}>
                <div className="mt-10 rounded-[30px] border border-sand-300/70 bg-sand-50 p-6 sm:p-9 md:p-11">
                  <Suspense
                    fallback={
                      <div className="h-96 animate-pulse rounded-2xl bg-sand-200" />
                    }
                  >
                    <BookingForm compact />
                  </Suspense>
                </div>
              </Reveal>
            </div>

            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <Reveal delay={0.06}>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-[28px]">
                    <Image
                      src="/images/kilimanjaro-arms-open.jpg"
                      alt="A traveller standing with arms open in front of Mount Kilimanjaro"
                      fill
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-olive-950 via-transparent to-transparent" />
                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <p className="font-display text-2xl leading-snug text-sand-50">
                        &ldquo;Just tell us what you want out of it. We&apos;ll
                        handle the rest.&rdquo;
                      </p>
                    </div>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <div className="rounded-[26px] border border-sand-300/70 bg-white p-7">
                    <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                      Quick links
                    </h3>
                    <ul className="mt-5 space-y-3">
                      {[
                        ["Safari packages", "/packages"],
                        ["Kilimanjaro routes", "/kilimanjaro"],
                        ["All destinations", "/destinations"],
                        ["About Trip Trail", "/about"],
                      ].map(([label, href]) => (
                        <li key={href}>
                          <Link
                            href={href}
                            className="text-[15px] font-semibold text-olive-900 underline underline-offset-4 transition-colors hover:text-beige-700"
                          >
                            {label} →
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
