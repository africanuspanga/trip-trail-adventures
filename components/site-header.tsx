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
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,box-shadow] duration-300 ${
          solid ? "bg-sand-50 shadow-[0_1px_0_rgba(42,48,23,0.1)]" : ""
        }`}
      >
        <div className="shell">
          <div className="flex h-16 items-center justify-between gap-4 md:h-20">
            {/* Over the video the beige logo sits straight on the footage;
                once the bar turns cream it switches to the green original. */}
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className="flex shrink-0 items-center"
            >
              <Logo
                priority
                tone={solid ? "dark" : "light"}
                className="h-8 md:h-10"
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
                    aria-current={active ? "page" : undefined}
                    className={`relative px-3 py-2 text-sm font-medium transition-colors ${
                      active
                        ? solid
                          ? "text-olive-950"
                          : "text-sand-50"
                        : solid
                          ? "text-bark-600 hover:text-olive-950"
                          : "text-sand-100/75 hover:text-sand-50"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <span
                        className={`absolute inset-x-3 bottom-0 h-px ${
                          solid ? "bg-olive-700" : "bg-beige-brand"
                        }`}
                      />
                    )}
                  </Link>
                );
              })}
            </nav>

            {/* Actions */}
            <div className="flex items-center gap-2 sm:gap-4">
              <a
                href={site.phoneHref}
                className={`hidden items-center gap-2 text-sm font-medium tabular-nums transition-colors xl:flex ${
                  solid
                    ? "text-bark-600 hover:text-olive-950"
                    : "text-sand-100/75 hover:text-sand-50"
                }`}
              >
                <Phone className="size-4" strokeWidth={1.5} />
                {site.phone}
              </a>
              {/* On phones the hero already carries both actions, so the bar
                  keeps only the logo and the menu. */}
              <Link
                href="/book"
                className={`hidden rounded-xl px-5 py-2.5 text-sm font-medium transition-colors sm:inline-flex ${
                  solid
                    ? "bg-olive-700 text-sand-50 hover:bg-olive-800"
                    : "bg-beige-brand text-olive-950 hover:bg-beige-300"
                }`}
              >
                Book now
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className={`-mr-2 grid size-11 place-items-center rounded-xl transition-colors lg:hidden ${
                  solid
                    ? "text-olive-950 hover:bg-olive-950/5"
                    : "text-sand-50 hover:bg-white/10"
                }`}
              >
                <Menu className="size-6" strokeWidth={1.5} />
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
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[60] bg-olive-950 lg:hidden"
          >
            <div className="flex h-dvh flex-col">
              <div className="shell flex h-16 items-center justify-between">
                <Logo tone="light" className="h-8" />
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  aria-label="Close menu"
                  className="-mr-2 grid size-11 place-items-center rounded-xl text-sand-50 hover:bg-white/10"
                >
                  <X className="size-6" strokeWidth={1.5} />
                </button>
              </div>

              <nav className="shell flex flex-1 flex-col justify-center pb-12">
                {nav.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="block border-b border-white/10 py-4 font-display text-3xl text-sand-50 transition-colors hover:text-beige-brand"
                  >
                    {item.label}
                  </Link>
                ))}

                <div className="mt-8 grid gap-2">
                  <Link
                    href="/book"
                    className="rounded-xl bg-beige-brand px-6 py-4 text-center text-base font-medium text-olive-950"
                  >
                    Book your safari
                  </Link>
                  <a
                    href={site.phoneHref}
                    className="flex items-center justify-center gap-2 py-3 text-base font-medium tabular-nums text-sand-100/80"
                  >
                    <Phone className="size-4" strokeWidth={1.5} />
                    {site.phone}
                  </a>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
