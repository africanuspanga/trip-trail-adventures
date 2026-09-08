"use client";

import Link from "next/link";
import { motion, useInView } from "motion/react";
import { useRef } from "react";
import { ArrowRight } from "lucide-react";

/* ── Scroll reveal ─────────────────────────────────────────────────────── */
export function Reveal({
  children,
  delay = 0,
  y = 28,
  className = "",
  as = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  y?: number;
  className?: string;
  as?: "div" | "li" | "section";
}) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  // Cast to the div variant so the shared ref type checks; the runtime tag is
  // still whichever element `as` names (li inside a ul, section, etc).
  const MotionTag = motion[as] as typeof motion.div;

  return (
    <MotionTag
      ref={ref}
      initial={{ opacity: 0, y }}
      animate={inView ? { opacity: 1, y: 0 } : undefined}
      transition={{ duration: 0.7, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
    >
      {children}
    </MotionTag>
  );
}

/* ── Section heading ───────────────────────────────────────────────────── */
export function SectionHeading({
  eyebrow,
  title,
  intro,
  align = "left",
  tone = "light",
  action,
}: {
  eyebrow: string;
  title: React.ReactNode;
  intro?: string;
  align?: "left" | "center";
  tone?: "light" | "dark";
  action?: { href: string; label: string };
}) {
  const dark = tone === "dark";
  return (
    <div
      className={`flex flex-col gap-6 ${
        align === "center"
          ? "items-center text-center"
          : "md:flex-row md:items-end md:justify-between"
      }`}
    >
      <div className={align === "center" ? "max-w-2xl" : "max-w-2xl"}>
        <Reveal>
          <p className={`eyebrow ${dark ? "text-amber-brand" : "text-bark-600"}`}>
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2
            className={`mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-[3.4rem] ${
              dark ? "text-sand-50" : "text-forest-950"
            }`}
          >
            {title}
          </h2>
        </Reveal>
        {intro && (
          <Reveal delay={0.12}>
            <p
              className={`mt-5 text-[17px] leading-relaxed ${
                dark ? "text-sand-100/70" : "text-bark-700/85"
              }`}
            >
              {intro}
            </p>
          </Reveal>
        )}
      </div>

      {action && (
        <Reveal delay={0.16}>
          <ArrowLink href={action.href} tone={tone}>
            {action.label}
          </ArrowLink>
        </Reveal>
      )}
    </div>
  );
}

/* ── Text link with animated arrow ─────────────────────────────────────── */
export function ArrowLink({
  href,
  children,
  tone = "light",
}: {
  href: string;
  children: React.ReactNode;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  return (
    <Link
      href={href}
      className={`group inline-flex shrink-0 items-center gap-3 rounded-full border px-6 py-3 text-sm font-bold transition-colors ${
        dark
          ? "border-white/25 text-sand-50 hover:border-amber-brand hover:text-amber-brand"
          : "border-forest-950/15 text-forest-950 hover:border-amber-brand hover:bg-amber-brand/10"
      }`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/* ── Primary / secondary buttons ───────────────────────────────────────── */
export function ButtonLink({
  href,
  children,
  variant = "primary",
  className = "",
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "outline" | "dark";
  className?: string;
}) {
  const styles = {
    primary:
      "bg-amber-brand text-forest-950 shadow-lg shadow-amber-brand/25 hover:bg-amber-300 hover:shadow-xl hover:shadow-amber-brand/35",
    outline:
      "border border-white/30 text-white backdrop-blur-sm hover:border-amber-brand hover:bg-white/10",
    dark: "bg-forest-900 text-sand-50 hover:bg-forest-800",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full px-7 py-3.5 text-[15px] font-bold transition-all duration-300 hover:-translate-y-0.5 ${styles} ${className}`}
    >
      {children}
      <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
    </Link>
  );
}

/* ── Small stat/meta chip ──────────────────────────────────────────────── */
export function Chip({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark" | "amber";
}) {
  const styles = {
    light: "bg-sand-100 text-bark-700 border-sand-300",
    dark: "bg-white/10 text-sand-100 border-white/15",
    amber: "bg-amber-brand/15 text-amber-800 border-amber-brand/30",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-bold uppercase tracking-[0.1em] ${styles}`}
    >
      {children}
    </span>
  );
}
