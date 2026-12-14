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
          <p className={`eyebrow ${dark ? "text-beige-brand" : "text-bark-600"}`}>
            {eyebrow}
          </p>
        </Reveal>
        <Reveal delay={0.06}>
          <h2
            className={`mt-4 text-4xl leading-[1.05] sm:text-5xl lg:text-[3.4rem] ${
              dark ? "text-sand-50" : "text-olive-950"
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
      className={`group inline-flex shrink-0 items-center gap-2 py-2 text-[15px] font-medium underline decoration-1 underline-offset-[6px] transition-colors ${
        dark
          ? "text-sand-50 decoration-sand-50/30 hover:decoration-sand-50"
          : "text-olive-950 decoration-olive-950/25 hover:decoration-olive-950"
      }`}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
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
  /** primary = beige, for dark backgrounds; solid = brand green, for light ones. */
  variant?: "primary" | "solid" | "outline" | "dark";
  className?: string;
}) {
  const styles = {
    primary: "bg-beige-brand text-olive-950 hover:bg-beige-300",
    solid: "bg-olive-700 text-sand-50 hover:bg-olive-800",
    outline:
      "border border-sand-50/35 text-sand-50 hover:border-sand-50/60 hover:bg-white/10",
    dark: "bg-olive-900 text-sand-50 hover:bg-olive-800",
  }[variant];

  return (
    <Link
      href={href}
      className={`group inline-flex h-12 items-center justify-center gap-2 rounded-xl px-6 text-[15px] font-medium transition-colors duration-200 ${styles} ${className}`}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
        strokeWidth={1.75}
      />
    </Link>
  );
}

/* ── Small stat/meta chip ──────────────────────────────────────────────── */
export function Chip({
  children,
  tone = "light",
}: {
  children: React.ReactNode;
  tone?: "light" | "dark" | "beige";
}) {
  const styles = {
    light: "bg-olive-950/5 text-bark-700",
    dark: "bg-white/10 text-sand-100",
    beige: "bg-beige-brand/20 text-beige-800",
  }[tone];
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md px-2 py-1 text-[13px] ${styles}`}
    >
      {children}
    </span>
  );
}
