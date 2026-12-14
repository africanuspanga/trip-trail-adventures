"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";
import { Logo } from "@/components/logo";

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  // The home hero is a full-bleed video, so the bar starts transparent there only.
  const overHero = pathname === "/";

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the mobile menu.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const solid = scrolled || !overHero;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${
          solid
            ? "bg-sand-50 shadow-[0_8px_30px_-12px_rgba(42,48,23,0.35)]"
            : "bg-gradient-to-b from-olive-950/70 via-olive-950/25 to-transparent"
        }`}
      >
        <div className="shell">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-500 ${
              solid ? "h-[72px] md:h-20" : "h-20 md:h-24"
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className={`flex shrink-0 bg-sand-50 transition-all duration-500 ${
                solid
                  ? "self-center p-0"
                  : "self-start rounded-b-2xl px-3 pb-3 pt-3.5 shadow-lg shadow-black/25"
              }`}
            >
              {/* Over the hero the logo hangs on a cream tab; once the bar
                  turns cream the tab blends into it. */}
              <Logo
                priority
                className={solid ? "h-12 md:h-14" : "h-16 md:h-[84px]"}
              />
            </Link>

            {/* Desktop nav */}
            <nav className="hidden items-center gap-1 lg:flex">
              {nav.map((item) => {
                const active =
                  item.href === "/"
                    ? pathname === "/"
                    : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`relative rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                      active
                        ? solid
                          ? "text-olive-700"
                          : "text-beige-brand"
                        : solid
                          ? "text-olive-950/75 hover:text-olive-950"
                          : "text-sand-100/85 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className={`absolute inset-0 -z-10 rounded-full ${solid ? "bg-olive-700/10" : "bg-white/10"}`}
                        transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-3">
              <a
                href={site.phoneHref}
                className={`hidden items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-colors xl:flex ${
                  solid
                    ? "border-olive-950/15 text-olive-950 hover:border-olive-700/50 hover:text-olive-700"
                    : "border-white/20 text-sand-100 hover:border-beige-brand/60 hover:text-beige-brand"
                }`}
              >
                <Phone className="size-3.5" strokeWidth={2.5} />
                {site.phone}
              </a>
              <Link
                href="/book"
                className={`rounded-full px-5 py-2.5 text-sm font-bold shadow-lg transition-all hover:-translate-y-0.5 hover:shadow-xl sm:px-6 ${
                  solid
                    ? "bg-olive-700 text-sand-50 shadow-olive-700/20 hover:bg-olive-950"
                    : "bg-beige-brand text-olive-950 shadow-beige-brand/20 hover:bg-beige-300"
                }`}
              >
                Book&nbsp;Now
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className={`grid size-10 place-items-center rounded-full border transition-colors lg:hidden ${
                  solid
                    ? "border-olive-950/15 text-olive-950 hover:border-olive-700/50 hover:text-olive-700"
                    : "border-white/20 text-sand-100 hover:border-beige-brand/60 hover:text-beige-brand"
                }`}
              >
                <Menu className="size-5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile drawer */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[60] lg:hidden"
          >
            <div className="grain absolute inset-0 bg-olive-950" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(216,199,163,0.16),transparent_55%)]" />

            <div className="relative flex h-dvh flex-col">
              <div className="shell flex h-24 items-center justify-between">
                <Logo tone="light" className="h-14" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="grid size-10 place-items-center rounded-full border border-white/20 text-sand-100"
                >
                  <X className="size-5" />
                </button>
              </div>

              <nav className="shell flex flex-1 flex-col justify-center gap-1 pb-16">
                {nav.map((item, i) => (
                  <motion.div
                    key={item.href}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.05 + i * 0.05, duration: 0.4 }}
                  >
                    <Link
                      href={item.href}
                      className="block border-b border-white/10 py-4 font-display text-3xl text-sand-50 transition-colors hover:text-beige-brand"
                    >
                      {item.label}
                    </Link>
                  </motion.div>
                ))}

                <motion.div
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.4 }}
                  className="mt-8 flex flex-col gap-3"
                >
                  <Link
                    href="/book"
                    className="rounded-full bg-beige-brand px-6 py-4 text-center text-base font-bold text-olive-950"
                  >
                    Book Your Safari
                  </Link>
                  <a
                    href={site.phoneHref}
                    className="flex items-center justify-center gap-2 rounded-full border border-white/25 px-6 py-4 text-base font-semibold text-sand-100"
                  >
                    <Phone className="size-4" />
                    {site.phone}
                  </a>
                </motion.div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
