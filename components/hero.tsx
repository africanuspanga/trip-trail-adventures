"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, ChevronDown, Play } from "lucide-react";

const WORD_1 = "DISCOVER";
const WORD_2 = "AFRICA";

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Gentle parallax: the video drifts slower than the copy.
  const videoY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "38%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.65], [1, 0]);

  // Safari on iOS occasionally refuses the initial autoplay; nudge it once.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const attempt = () => void v.play().catch(() => {});
    attempt();
    v.addEventListener("loadeddata", attempt);
    return () => v.removeEventListener("loadeddata", attempt);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative h-[100svh] min-h-[620px] w-full overflow-hidden bg-forest-950"
    >
      {/* ── Video layer ─────────────────────────────────────────────── */}
      <motion.div style={{ y: videoY }} className="absolute inset-0 -bottom-[18%]">
        <video
          ref={videoRef}
          className={`size-full object-cover transition-opacity duration-1000 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
          poster="/video/hero-poster.jpg"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          aria-hidden="true"
        >
          <source
            src="/video/hero-mobile.mp4"
            type="video/mp4"
            media="(max-width: 640px)"
          />
          <source src="/video/hero.mp4" type="video/mp4" />
        </video>

        {/* Poster fallback while the video buffers */}
        <div
          className={`absolute inset-0 bg-[url('/video/hero-poster.jpg')] bg-cover bg-center transition-opacity duration-1000 ${
            videoReady ? "opacity-0" : "opacity-100"
          }`}
        />
      </motion.div>

      {/* ── Scrims ──────────────────────────────────────────────────── */}
      <div className="absolute inset-0 bg-gradient-to-b from-forest-950/72 via-forest-950/38 to-forest-950/92" />
      {/* Symmetric side scrim, so centred copy sits on an even ground */}
      <div className="absolute inset-0 bg-gradient-to-r from-forest-950/60 via-forest-950/20 to-forest-950/60" />
      <div className="grain absolute inset-0" />

      {/* ── Content ─────────────────────────────────────────────────── */}
      <motion.div
        style={{ y: contentY, opacity: contentOpacity }}
        className="relative flex h-full flex-col justify-end pb-20 sm:justify-center sm:pb-0 sm:pt-20 md:pt-24"
      >
        <div className="shell text-center">
          <h1 className="select-none font-display font-bold leading-[0.82] tracking-[-0.045em] text-sand-50 [text-shadow:0_4px_40px_rgba(8,23,14,0.55)]">
            <span className="sr-only">Discover Africa</span>

            {/* DISCOVER */}
            <span aria-hidden className="block overflow-hidden">
              <span className="flex justify-center">
                {WORD_1.split("").map((c, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.15 + i * 0.045,
                      duration: 1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block text-[clamp(3.1rem,13.2vw,11.5rem)]"
                  >
                    {c}
                  </motion.span>
                ))}
              </span>
            </span>

            {/* AFRICA */}
            <span aria-hidden className="mt-1 block overflow-hidden sm:-mt-2">
              <span className="flex items-baseline justify-center">
                {WORD_2.split("").map((c, i) => (
                  <motion.span
                    key={i}
                    initial={{ y: "110%", opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{
                      delay: 0.45 + i * 0.05,
                      duration: 1,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-block text-[clamp(3.6rem,16.4vw,14.5rem)] text-amber-brand [text-shadow:0_10px_60px_rgba(246,186,50,0.25)]"
                  >
                    {c}
                  </motion.span>
                ))}
              </span>
            </span>
          </h1>

          {/* Actions */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.05, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-col items-center justify-center gap-3 sm:mt-11 sm:flex-row sm:gap-4"
          >
            <Link
              href="/packages"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-amber-brand px-8 py-4 text-[15px] font-bold text-forest-950 shadow-2xl shadow-amber-brand/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-amber-300"
            >
              Explore Safaris
              <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/book"
              className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-white/30 bg-white/5 px-8 py-4 text-[15px] font-bold text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-amber-brand hover:bg-white/10"
            >
              <Play className="size-3.5 fill-current" />
              Book Now
            </Link>
          </motion.div>
        </div>
      </motion.div>

      {/* ── Scroll cue ──────────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 1 }}
        className="pointer-events-none absolute inset-x-0 bottom-6 hidden justify-center sm:flex"
      >
        <motion.span
          animate={{ y: [0, 9, 0] }}
          transition={{ duration: 2.2, repeat: Infinity, ease: "easeInOut" }}
          className="grid size-11 place-items-center rounded-full border border-white/25 text-white/80"
        >
          <ChevronDown className="size-4" />
        </motion.span>
      </motion.div>
    </section>
  );
}
