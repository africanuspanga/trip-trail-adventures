"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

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
    <section className="relative h-[100svh] min-h-[600px] w-full overflow-hidden bg-olive-950">
      {/* Video, with the poster underneath while it buffers */}
      <div className="absolute inset-0 bg-[url('/video/hero-poster.jpg')] bg-cover bg-center" />
      <video
        ref={videoRef}
        className={`absolute inset-0 size-full object-cover transition-opacity duration-700 ${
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

      {/* Scrims: darker at the top for the bar and at the bottom for the
          edge, plus a soft dark pool behind the headline so it reads over
          any frame of the footage. */}
      <div className="absolute inset-0 bg-gradient-to-b from-olive-950/55 via-olive-950/20 to-olive-950/70" />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_45%_at_50%_48%,rgba(42,48,23,0.5),transparent)]" />

      {/* Copy, centred a little above the true middle */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
        className="relative flex h-full flex-col items-center justify-center pb-8 pt-16 md:pb-4 md:pt-20"
      >
        <div className="shell flex flex-col items-center text-center">
          {/* The two words are sized so they set at the same width, one
              block of type that fills the phone screen edge to edge. */}
          <h1 className="font-display font-medium uppercase leading-[0.86] tracking-[-0.03em] text-sand-50">
            <span className="block text-[clamp(3.5rem,16.4vw,11rem)]">
              Discover
            </span>
            <span className="block text-[clamp(4.3rem,20.2vw,13.6rem)] text-beige-brand">
              Africa
            </span>
          </h1>

          <p className="mt-6 max-w-[34ch] text-base leading-relaxed text-sand-100/85 md:mt-8 md:text-lg">
            Tanzania safaris and Kilimanjaro climbs, guided by our own team
            from Arusha
          </p>

          <div className="mt-8 grid w-full max-w-sm grid-cols-2 gap-3 md:mt-10 md:flex md:w-auto md:max-w-none">
            <Link
              href="/packages"
              className="group inline-flex h-12 items-center justify-center gap-2 rounded-xl bg-beige-brand px-5 text-[15px] font-medium text-olive-950 transition-colors hover:bg-beige-300 md:px-7"
            >
              Explore safaris
              <ArrowRight
                className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
                strokeWidth={1.75}
              />
            </Link>
            <Link
              href="/book"
              className="inline-flex h-12 items-center justify-center rounded-xl border border-sand-50/35 px-5 text-[15px] font-medium text-sand-50 transition-colors hover:border-sand-50/60 hover:bg-white/10 md:px-7"
            >
              Book now
            </Link>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
