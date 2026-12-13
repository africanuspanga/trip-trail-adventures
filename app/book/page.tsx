import type { Metadata } from "next";
import { Suspense } from "react";
import { Clock, MessageCircle, ShieldCheck, Sparkles } from "lucide-react";
import { PageHero } from "@/components/page-hero";
import { BookingForm } from "@/components/booking-form";
import { Reveal } from "@/components/ui";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/book" },
  title: "Book a Tanzania Safari or Kilimanjaro Trek",
  description:
    "Tell us your dates, group and what you want to see. We reply within 24 hours with a tailored Tanzania safari or Kilimanjaro itinerary.",
};

const ASSURANCES = [
  {
    icon: Clock,
    title: "Reply within 24 hours",
    text: "A real safari planner, not an autoresponder.",
  },
  {
    icon: Sparkles,
    title: "Tailored, not templated",
    text: "We rebuild the itinerary around your dates and interests.",
  },
  {
    icon: ShieldCheck,
    title: "Nothing charged now",
    text: "This is an enquiry. No payment and no commitment at this stage.",
  },
] as const;

export default function BookPage() {
  return (
    <>
      <PageHero
        eyebrow="Book now"
        title={
          <>
            Tell us about
            <br />
            your trip.
          </>
        }
        intro="A few details is all we need. The more you tell us, the closer the first itinerary will be to the one you actually take."
        image="/images/wildlife-elephants-play.jpg"
        crumbs={[{ label: "Book" }]}
      />

      <section className="bg-sand-100 py-16 md:py-24">
        <div className="shell">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Form */}
            <div className="lg:col-span-8">
              <Reveal>
                <div className="rounded-[30px] border border-sand-300/70 bg-sand-50 p-6 sm:p-9 md:p-11">
                  <Suspense
                    fallback={
                      <div className="h-96 animate-pulse rounded-2xl bg-sand-200" />
                    }
                  >
                    <BookingForm />
                  </Suspense>
                </div>
              </Reveal>
            </div>

            {/* Sidebar */}
            <aside className="lg:col-span-4">
              <div className="space-y-5 lg:sticky lg:top-28">
                <Reveal delay={0.06}>
                  <div className="rounded-[26px] bg-olive-950 p-7">
                    <h2 className="text-2xl leading-snug text-sand-50">
                      Prefer to talk?
                    </h2>
                    <p className="mt-3 text-[15px] leading-relaxed text-sand-100/70">
                      Message us on WhatsApp and you&apos;ll usually get an answer
                      the same day, including evenings and weekends in Tanzania.
                    </p>
                    <a
                      href={whatsappLink(
                        `Hello ${site.shortName}! I'd like to plan a trip to Tanzania.`,
                      )}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-6 inline-flex w-full items-center justify-center gap-2.5 rounded-full bg-[#25D366] px-6 py-3.5 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5"
                    >
                      <MessageCircle className="size-4" />
                      {site.phone}
                    </a>
                    <a
                      href={`mailto:${site.email}`}
                      className="mt-3 inline-flex w-full items-center justify-center rounded-full border border-white/25 px-6 py-3.5 text-[15px] font-bold text-sand-50 transition-colors hover:border-beige-brand hover:text-beige-brand"
                    >
                      {site.email}
                    </a>
                  </div>
                </Reveal>

                <Reveal delay={0.12}>
                  <ul className="space-y-4 rounded-[26px] border border-sand-300/70 bg-white p-7">
                    {ASSURANCES.map((a) => (
                      <li key={a.title} className="flex gap-4">
                        <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-beige-brand/15 text-beige-700">
                          <a.icon className="size-4" />
                        </span>
                        <span>
                          <span className="block font-sans text-[15px] font-bold text-olive-950">
                            {a.title}
                          </span>
                          <span className="mt-0.5 block text-[14px] leading-relaxed text-bark-700/80">
                            {a.text}
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                </Reveal>

                <Reveal delay={0.18}>
                  <div className="rounded-[26px] border border-sand-300/70 bg-white p-7">
                    <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.2em] text-bark-500">
                      Best months to travel
                    </h3>
                    <dl className="mt-5 space-y-3.5 text-[15px]">
                      {[
                        ["Migration river crossings", "Jun – Oct"],
                        ["Wildebeest calving (Ndutu)", "Dec – Mar"],
                        ["Southern Circuit game", "Jun – Oct"],
                        ["Kilimanjaro trekking", "Jan – Mar, Jun – Oct"],
                        ["Zanzibar", "Jun – Oct, Dec – Feb"],
                      ].map(([k, v]) => (
                        <div key={k} className="flex justify-between gap-4">
                          <dt className="text-bark-700">{k}</dt>
                          <dd className="shrink-0 font-bold text-olive-900">{v}</dd>
                        </div>
                      ))}
                    </dl>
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
