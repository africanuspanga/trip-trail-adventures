import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/page-hero";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/privacy" },
  title: "Privacy Policy",
  description: `How ${site.name} uses the details you send through our booking form, by email or on WhatsApp, and how to have them deleted.`,
};

const UPDATED = "14 December 2026";

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy policy"
        intro={`What we collect when you contact ${site.name}, what we do with it and how to have it removed.`}
        image="/images/kilimanjaro-porters-sunrise.jpg"
        crumbs={[{ label: "Privacy policy" }]}
      />

      <section className="bg-sand-50 py-16 md:py-24">
        <div className="shell">
          <div className="max-w-2xl space-y-10 text-[16px] leading-relaxed text-bark-700">
            <p className="text-sm text-bark-500">Last updated {UPDATED}</p>

            <Block title="Who we are">
              <p>
                {site.name} is a tour operator based in {site.base}. If you have a
                question about your data, email{" "}
                <a className="font-semibold text-olive-800 underline underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{" "}
                or call{" "}
                <a className="font-semibold text-olive-800 underline underline-offset-4" href={site.phoneHref}>
                  {site.phone}
                </a>
                .
              </p>
            </Block>

            <Block title="What we collect">
              <p>
                When you send the booking or enquiry form we receive your name, email
                address, phone or WhatsApp number, and anything else you choose to
                fill in: country, travel dates, group size, the trip you are
                interested in and your message.
              </p>
              <p>
                If you email, call or message us on WhatsApp, we keep that
                conversation so we can plan and run your trip.
              </p>
            </Block>

            <Block title="What we use it for">
              <p>
                We use your details to reply to you, build your itinerary, book
                parks, lodges and flights in your name, and look after you while you
                travel. We share only what each lodge, park authority or airline
                needs to confirm your booking.
              </p>
              <p>We don&apos;t sell your details and we don&apos;t send marketing emails.</p>
            </Block>

            <Block title="Cookies and tracking">
              <p>
                This website sets no cookies and runs no advertising or analytics
                trackers. WhatsApp links open WhatsApp, which is run by Meta under
                its own privacy policy.
              </p>
            </Block>

            <Block title="How long we keep it">
              <p>
                Enquiries that don&apos;t become a booking are deleted after 12
                months. For confirmed trips we keep booking records for as long as
                Tanzanian tax and tourism law requires.
              </p>
            </Block>

            <Block title="Your rights">
              <p>
                You can ask us at any time for a copy of the details we hold about
                you, to correct them, or to delete them. Email{" "}
                <a className="font-semibold text-olive-800 underline underline-offset-4" href={`mailto:${site.email}`}>
                  {site.email}
                </a>{" "}
                and we will reply within 30 days.
              </p>
            </Block>

            <p>
              <Link href="/contact" className="font-semibold text-olive-800 underline underline-offset-4">
                Contact us
              </Link>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

function Block({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h2 className="text-2xl text-olive-950">{title}</h2>
      <div className="mt-3 space-y-3">{children}</div>
    </div>
  );
}
