"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";

type Tab = "northern" | "southern";

function Tabs({
  north,
  south,
  northCount,
  southCount,
}: {
  north: React.ReactNode;
  south: React.ReactNode;
  northCount: number;
  southCount: number;
}) {
  const params = useSearchParams();
  const [tab, setTab] = useState<Tab>("northern");

  // Deep links from the home page land on the right circuit.
  useEffect(() => {
    const q = params.get("circuit");
    if (q === "southern" || q === "northern") setTab(q);
  }, [params]);

  const tabs: { id: Tab; label: string; count: number }[] = [
    { id: "northern", label: "Northern Circuit", count: northCount },
    { id: "southern", label: "Southern & Western", count: southCount },
  ];

  return (
    <div className="bg-sand-50 py-16 md:py-20">
      <div className="shell">
        <div
          role="tablist"
          aria-label="Safari circuits"
          className="inline-flex w-full max-w-xl gap-1.5 rounded-full border border-sand-300 bg-white p-1.5 sm:w-auto"
        >
          {tabs.map((t) => (
            <button
              key={t.id}
              role="tab"
              type="button"
              aria-selected={tab === t.id}
              aria-controls={`panel-${t.id}`}
              onClick={() => setTab(t.id)}
              className={`relative flex-1 whitespace-nowrap rounded-full px-5 py-3 text-[13px] font-bold transition-colors sm:flex-none sm:px-8 sm:text-sm ${
                tab === t.id ? "text-forest-950" : "text-bark-600 hover:text-forest-900"
              }`}
            >
              {tab === t.id && (
                <motion.span
                  layoutId="circuit-tab"
                  className="absolute inset-0 rounded-full bg-amber-brand"
                  transition={{ type: "spring", stiffness: 400, damping: 34 }}
                />
              )}
              <span className="relative">
                {t.label}
                <span className="ml-2 opacity-60">{t.count}</span>
              </span>
            </button>
          ))}
        </div>

        <div className="mt-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={tab}
              id={`panel-${tab}`}
              role="tabpanel"
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            >
              {tab === "northern" ? north : south}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export function CircuitTabs(props: {
  north: React.ReactNode;
  south: React.ReactNode;
  northCount: number;
  southCount: number;
}) {
  return (
    <Suspense fallback={<div className="bg-sand-50 py-16 md:py-20" />}>
      <Tabs {...props} />
    </Suspense>
  );
}
