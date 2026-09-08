"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { site, whatsappLink } from "@/lib/site";

export function WhatsAppButton() {
  const [ready, setReady] = useState(false);

  // Delay entrance so it doesn't fight the hero for attention on first paint.
  useEffect(() => {
    const t = setTimeout(() => setReady(true), 1400);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {ready && (
        <motion.a
          href={whatsappLink(
            `Hello ${site.shortName}! I'd like to know more about your Tanzania safaris and Kilimanjaro treks.`,
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat with us on WhatsApp"
          initial={{ opacity: 0, scale: 0.6, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 20 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.94 }}
          className="group fixed bottom-5 right-5 z-40 flex items-center gap-3 md:bottom-7 md:right-7"
        >
          <span className="pointer-events-none hidden rounded-full bg-forest-950/92 px-4 py-2 text-sm font-semibold text-sand-50 opacity-0 shadow-xl backdrop-blur transition-opacity duration-300 group-hover:opacity-100 md:block">
            Chat with us
          </span>
          {/* The PNG is already a finished circular icon — it is the whole
              button, so no background sits behind it. */}
          <span className="relative block size-14 rounded-full shadow-[0_10px_30px_-6px_rgba(37,211,102,0.55)] md:size-16">
            <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-[#25D366] opacity-20 [animation-duration:2.6s]" />
            <Image
              src="/brand/whatsapp.png"
              alt=""
              width={128}
              height={128}
              className="relative size-full"
            />
          </span>
        </motion.a>
      )}
    </AnimatePresence>
  );
}
