"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Menu, Phone, X } from "lucide-react";
import { nav, site } from "@/lib/site";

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
            ? "bg-forest-950/92 backdrop-blur-xl shadow-[0_1px_0_0_rgba(246,186,50,0.14)]"
            : "bg-gradient-to-b from-forest-950/70 via-forest-950/25 to-transparent"
        }`}
      >
        <div className="shell">
          <div
            className={`flex items-center justify-between gap-4 transition-all duration-500 ${
              solid ? "h-[88px] md:h-24" : "h-24 md:h-28"
            }`}
          >
            {/* Logo */}
            <Link
              href="/"
              aria-label={`${site.name} home`}
              className="flex shrink-0 items-center"
            >
              <Image
                src="/brand/logo-mark.png"
                alt=""
                width={234}
                height={246}
                priority
                className={`w-auto transition-all duration-500 ${
                  solid ? "h-16 md:h-[72px]" : "h-[72px] md:h-20"
                }`}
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
                        ? "text-amber-brand"
                        : "text-sand-100/85 hover:text-white"
                    }`}
                  >
                    {item.label}
                    {active && (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-white/10"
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
                className="hidden items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm font-semibold text-sand-100 transition-colors hover:border-amber-brand/60 hover:text-amber-brand xl:flex"
              >
                <Phone className="size-3.5" strokeWidth={2.5} />
                {site.phone}
              </a>
              <Link
                href="/book"
                className="rounded-full bg-amber-brand px-5 py-2.5 text-sm font-bold text-forest-950 shadow-lg shadow-amber-brand/20 transition-all hover:-translate-y-0.5 hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-brand/30 sm:px-6"
              >
                Book&nbsp;Now
              </Link>
              <button
                type="button"
                onClick={() => setOpen(true)}
                aria-label="Open menu"
                className="grid size-10 place-items-center rounded-full border border-white/20 text-sand-100 transition-colors hover:border-amber-brand/60 hover:text-amber-brand lg:hidden"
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
            <div className="grain absolute inset-0 bg-forest-950" />
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(246,186,50,0.16),transparent_55%)]" />

            <div className="relative flex h-dvh flex-col">
              <div className="shell flex h-24 items-center justify-between">
                <Image
                  src="/brand/logo-mark.png"
                  alt=""
                  width={190}
                  height={200}
                  className="h-16 w-auto"
                />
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
                      className="block border-b border-white/10 py-4 font-display text-3xl text-sand-50 transition-colors hover:text-amber-brand"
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
                    className="rounded-full bg-amber-brand px-6 py-4 text-center text-base font-bold text-forest-950"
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
