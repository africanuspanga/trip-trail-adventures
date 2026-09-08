import Image from "next/image";
import Link from "next/link";
import { Instagram, Mail, MapPin, Phone } from "lucide-react";
import { nav, paymentMethods, site, whatsappLink } from "@/lib/site";
import { destinations } from "@/lib/destinations";
import { routes } from "@/lib/kilimanjaro";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="grain relative overflow-hidden bg-forest-950 text-sand-100">
      <div className="pointer-events-none absolute -left-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgba(246,186,50,0.12),transparent_65%)]" />
      <div className="pointer-events-none absolute -bottom-52 right-0 size-[38rem] rounded-full bg-[radial-gradient(circle,rgba(47,122,74,0.24),transparent_65%)]" />

      <div className="shell relative py-16 md:py-20">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Brand */}
          <div className="lg:col-span-4">
            <Image
              src="/brand/logo.png"
              alt={site.name}
              width={180}
              height={180}
              className="h-20 w-auto"
            />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-sand-100/70">
              A Tanzanian company running Northern and Southern Circuit safaris,
              Kilimanjaro treks and Zanzibar escapes, with our own guides, our own
              vehicles and itineraries built around what you actually want to see.
            </p>

            <div className="mt-7 space-y-3 text-[15px]">
              <a
                href={site.phoneHref}
                className="flex items-center gap-3 text-sand-100/85 transition-colors hover:text-amber-brand"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15">
                  <Phone className="size-4" />
                </span>
                {site.phone}
              </a>
              <a
                href={`mailto:${site.email}`}
                className="flex items-center gap-3 text-sand-100/85 transition-colors hover:text-amber-brand"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15">
                  <Mail className="size-4" />
                </span>
                {site.email}
              </a>
              <a
                href={site.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-sand-100/85 transition-colors hover:text-amber-brand"
              >
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15">
                  <Instagram className="size-4" />
                </span>
                @{site.instagram}
              </a>
              <p className="flex items-center gap-3 text-sand-100/85">
                <span className="grid size-9 shrink-0 place-items-center rounded-full border border-white/15">
                  <MapPin className="size-4" />
                </span>
                {site.base}
              </p>
            </div>
          </div>

          {/* Link columns */}
          <div className="grid gap-10 sm:grid-cols-3 lg:col-span-8 lg:gap-8">
            <FooterCol title="Explore">
              {nav.map((item) => (
                <FooterLink key={item.href} href={item.href}>
                  {item.label}
                </FooterLink>
              ))}
              <FooterLink href="/book">Book a tour</FooterLink>
            </FooterCol>

            <FooterCol title="Destinations">
              {destinations.slice(0, 7).map((d) => (
                <FooterLink key={d.slug} href={`/destinations/${d.slug}`}>
                  {d.name.replace(" National Park", "")}
                </FooterLink>
              ))}
              <FooterLink href="/destinations">All destinations →</FooterLink>
            </FooterCol>

            <FooterCol title="Kilimanjaro">
              {routes.slice(0, 5).map((r) => (
                <FooterLink key={r.slug} href={`/kilimanjaro/${r.slug}`}>
                  {r.name}
                </FooterLink>
              ))}
              <FooterLink href="/kilimanjaro">All routes →</FooterLink>
            </FooterCol>
          </div>
        </div>

        {/* Payments */}
        <div className="mt-14 rounded-3xl border border-white/10 bg-white/[0.03] p-6 md:mt-16 md:p-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="eyebrow text-amber-brand">We accept</p>
              <p className="mt-2 text-sm text-sand-100/65">
                Secure card, PayPal and mobile money payments.
              </p>
            </div>
            <ul className="flex flex-wrap items-center gap-2.5">
              {paymentMethods.map((m) => (
                <li
                  key={m.name}
                  className="grid h-11 w-[74px] place-items-center rounded-lg bg-white px-2.5 shadow-sm"
                >
                  <Image
                    src={m.src}
                    alt={m.name}
                    width={120}
                    height={60}
                    className="max-h-6 w-auto object-contain"
                  />
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-10 flex flex-col gap-4 border-t border-white/10 pt-7 text-sm text-sand-100/55 lg:flex-row lg:items-center lg:justify-between">
          <p>
            © {year} {site.name}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-amber-brand"
            >
              WhatsApp
            </a>
            <Link href="/contact" className="transition-colors hover:text-amber-brand">
              Contact
            </Link>
            <span>Licensed tour operator · Arusha &amp; Dar es Salaam</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div>
      <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-amber-brand">
        {title}
      </h3>
      <ul className="mt-5 space-y-2.5">{children}</ul>
    </div>
  );
}

function FooterLink({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <li>
      <Link
        href={href}
        className="text-[15px] text-sand-100/70 transition-colors hover:text-amber-brand"
      >
        {children}
      </Link>
    </li>
  );
}
