"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { services } from "@/data/services";
import { useLocale, useT } from "@/components/providers/LocaleProvider";
import type { ServiceGroup } from "@/i18n/messages";
import { href, paths } from "@/lib/routes";
import { ServiceTile } from "@/components/sections/ServiceTile";

type Filter = "all" | ServiceGroup;
const FILTERS: Filter[] = ["all", "product", "engineering", "ai", "growth"];

/** The services: filter buttons on top, text cards below that show their media on hover. */
export function ServicesSection() {
  const t = useT();
  const { locale } = useLocale();
  const [filter, setFilter] = useState<Filter>("all");
  const visible = services.filter((s) => filter === "all" || s.group === filter);

  return (
    <section id="services" className="relative w-full px-5 pt-4 pb-14 md:px-12 md:pt-6 md:pb-24 z-[2]">
      <div className="mx-auto max-w-[1600px] w-full">
        <p className="text-xs md:text-sm font-medium text-slate-900">{t.services.eyebrow}</p>
        <h2 className="mt-3 text-slate-900 text-4xl md:text-6xl font-semibold leading-[1.05] tracking-tight">
          {t.services.title} <span className="italic text-slate-900">{t.services.titleAccent}</span>
        </h2>

        <div role="tablist" aria-label={t.services.eyebrow} className="mt-8 md:mt-10 flex flex-wrap gap-2">
          {FILTERS.map((f) => {
            const active = f === filter;
            return (
              <button
                key={f}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(f)}
                className={`rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 ${
                  active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-900 hover:bg-slate-200"
                }`}
              >
                {t.services.filters[f]}
              </button>
            );
          })}
        </div>

        <motion.ul layout className="mt-8 md:mt-10 -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overflow-y-hidden px-5 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mx-0 sm:grid sm:grid-cols-2 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-3 md:gap-5">
          <AnimatePresence initial={false}>
            {visible.map((service, index) => {
              const copy = t.services.items[service.key];
              // The last card stretches over the columns its row leaves empty, so no row ends in a gap.
              const n = visible.length;
              const span =
                index === n - 1
                  ? `${n % 2 === 1 ? "sm:col-span-2" : "sm:col-span-1"} ${n % 3 === 1 ? "lg:col-span-3" : n % 3 === 2 ? "lg:col-span-2" : "lg:col-span-1"}`
                  : "";
              return (
                <motion.li
                  key={service.key}
                  className={`w-[84%] shrink-0 snap-center sm:w-auto ${span}`}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.3, ease: "easeOut" }}
                >
                  <ServiceTile
                    title={copy.title}
                    description={copy.desc}
                    group={t.services.filters[service.group]}
                    href={href(locale, paths.service(service.slug))}
                    videoSrc={service.videoSrc}
                    posterSrc={service.posterSrc}
                    cta={t.services.open}
                  />
                </motion.li>
              );
            })}
          </AnimatePresence>
        </motion.ul>
      </div>
    </section>
  );
}
