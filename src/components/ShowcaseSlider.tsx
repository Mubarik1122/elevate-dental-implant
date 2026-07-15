"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight, Navigation } from "lucide-react";
import { locations } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function ShowcaseSlider() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const loc = locations[active];

  return (
    <section className="relative overflow-hidden bg-navy-deep py-24 text-white md:py-32">
      {/* Soft map-like grid */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(196,163,90,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(196,163,90,0.8) 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-80 w-80 -translate-x-1/2 rounded-full bg-gold/15 blur-[120px]"
        animate={reduce ? undefined : { opacity: [0.25, 0.5, 0.25] }}
        transition={{ duration: 8, repeat: Infinity }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-8">
          {/* Left: copy + city list */}
          <div className="lg:col-span-5">
            <Reveal>
              <div className="inline-flex items-center gap-2 border border-gold/30 bg-gold/10 px-3 py-1.5 text-[10px] uppercase tracking-[0.2em] text-gold-bright">
                <Navigation className="h-3 w-3" />
                Our network
              </div>
              <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl lg:text-[3.3rem] text-balance">
                One Elevate brand.
                <span className="italic text-gold-bright">
                  {" "}
                  Three destinations.
                </span>
              </h2>
              <p className="mt-5 max-w-md text-sm leading-relaxed text-white/55 md:text-base">
                Implant care delivered through Latimer, Nordel Crossing, and New
                Smile — choose the centre that fits your life.
              </p>
            </Reveal>

            <div className="mt-10 space-y-2">
              {locations.map((l, i) => {
                const isActive = i === active;
                return (
                  <Reveal key={l.id} delay={i * 0.06}>
                    <button
                      type="button"
                      onClick={() => setActive(i)}
                      onMouseEnter={() => !reduce && setActive(i)}
                      className={`group flex w-full items-center gap-4 border px-4 py-4 text-left transition-all md:px-5 ${
                        isActive
                          ? "border-gold/50 bg-gold/10"
                          : "border-white/10 bg-white/[0.02] hover:border-white/25"
                      }`}
                    >
                      <span
                        className={`font-display text-2xl ${
                          isActive ? "text-gold" : "text-white/25"
                        }`}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block font-display text-xl md:text-2xl ${
                            isActive ? "text-white" : "text-white/55"
                          }`}
                        >
                          {l.city}
                        </span>
                        <span className="mt-0.5 block text-xs text-white/40">
                          {l.clinic}
                        </span>
                      </span>
                      <span
                        className={`h-2 w-2 rounded-full transition-colors ${
                          isActive ? "bg-gold" : "bg-white/20"
                        }`}
                      />
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Right: cinematic panel */}
          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="relative min-h-[420px] overflow-hidden border border-white/10 md:min-h-[560px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={loc.id}
                    initial={
                      reduce
                        ? { opacity: 0 }
                        : { opacity: 0, clipPath: "inset(0 0 100% 0)" }
                    }
                    animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
                    exit={
                      reduce
                        ? { opacity: 0 }
                        : { opacity: 0, clipPath: "inset(100% 0 0 0)" }
                    }
                    transition={{ duration: 0.7, ease: premiumEase }}
                    className="absolute inset-0"
                  >
                    <Image
                      src={loc.image}
                      alt={`${loc.clinic} in ${loc.city}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 1024px) 100vw, 55vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/35 to-transparent" />
                    <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/50 to-transparent" />
                  </motion.div>
                </AnimatePresence>

                <div className="absolute inset-x-0 bottom-0 p-6 md:p-10">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={loc.id + "-copy"}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{ duration: 0.45, ease: premiumEase }}
                    >
                      <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                        Now viewing · {loc.city}
                      </p>
                      <h3 className="mt-2 font-display text-3xl md:text-4xl">
                        {loc.clinic}
                      </h3>
                      <p className="mt-3 max-w-md text-sm text-white/65">
                        {loc.address}
                      </p>
                      <div className="mt-6 flex flex-wrap items-center gap-3">
                        <a
                          href={loc.phoneHref}
                          className="border border-white/25 px-4 py-2.5 text-sm text-white/80 transition-colors hover:border-gold hover:text-gold"
                        >
                          {loc.phone}
                        </a>
                        <a
                          href="#book"
                          className="group inline-flex items-center gap-2 bg-gold px-5 py-2.5 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-bright"
                        >
                          Book this centre
                          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                        </a>
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
