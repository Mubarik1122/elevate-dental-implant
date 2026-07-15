"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Clock3, MapPin, Phone } from "lucide-react";
import { locations } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function Locations() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const loc = locations[active];

  return (
    <section id="locations" className="relative overflow-hidden bg-navy-deep py-24 text-white md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold">
                Visit
              </p>
              <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight md:text-5xl lg:text-[3.4rem] text-balance">
                Choose your centre.
                <span className="italic text-gold-bright"> Same Elevate care.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm text-white/50 md:text-right">
              Select a clinic to view address, hours, and booking details.
            </p>
          </div>
        </Reveal>

        {/* City tabs */}
        <Reveal delay={0.08} className="mt-12 flex flex-wrap gap-2 md:mt-14">
          {locations.map((l, i) => (
            <button
              key={l.id}
              type="button"
              onClick={() => setActive(i)}
              className={`relative px-5 py-3 text-sm tracking-wide transition-colors ${
                i === active
                  ? "bg-gold text-navy-deep"
                  : "border border-white/15 text-white/60 hover:border-gold/50 hover:text-white"
              }`}
            >
              {l.city}
            </button>
          ))}
        </Reveal>

        <div className="mt-6 grid overflow-hidden border border-white/10 lg:mt-8 lg:grid-cols-[1.25fr_0.95fr]">
          <div className="relative min-h-[340px] lg:min-h-[560px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={loc.id}
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: premiumEase }}
                className="absolute inset-0"
              >
                <Image
                  src={loc.image}
                  alt={`${loc.clinic} in ${loc.city}`}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 60vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep/80 via-transparent to-transparent" />
              </motion.div>
            </AnimatePresence>
            <div className="absolute bottom-6 left-6 md:bottom-10 md:left-10">
              <p className="font-display text-5xl text-white/90 md:text-6xl">
                {loc.city}
              </p>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={loc.id + "-info"}
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -16 }}
              transition={{ duration: 0.45, ease: premiumEase }}
              className="flex flex-col justify-between bg-[#0b1c28] p-8 md:p-10"
            >
              <div>
                <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                  {String(active + 1).padStart(2, "0")} / 03
                </p>
                <h3 className="mt-4 font-display text-3xl md:text-4xl">
                  {loc.clinic}
                </h3>

                <div className="mt-8 space-y-5 text-sm text-white/65">
                  <p className="flex gap-3">
                    <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    {loc.address}
                  </p>
                  <a
                    href={loc.phoneHref}
                    className="flex items-center gap-3 transition-colors hover:text-gold"
                  >
                    <Phone className="h-4 w-4 text-gold" />
                    {loc.phone}
                  </a>
                  <div className="flex gap-3">
                    <Clock3 className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                    <ul className="space-y-1">
                      {loc.hours.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>

              <a
                href="#book"
                className="group mt-10 inline-flex items-center justify-between gap-4 border border-gold/40 bg-gold/10 px-5 py-4 text-sm font-semibold text-gold-bright transition-colors hover:bg-gold hover:text-navy-deep"
              >
                Book at {loc.city}
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
