"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function Services() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const current = services[active];

  return (
    <section id="implants" className="grain relative overflow-hidden bg-mist py-24 md:py-32">
      {/* Soft background wash */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-40 top-0 h-[480px] w-[480px] rounded-full bg-gold/10 blur-[120px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.15fr] lg:items-end lg:gap-16">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-gold-mute">
              Implant Solutions
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-navy md:text-5xl lg:text-[3.4rem] text-balance">
              Built for permanence.
              <span className="italic text-gold-mute"> Designed for life.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-lg text-muted leading-relaxed lg:ml-auto lg:text-right">
              From a single missing tooth to full-arch rehabilitation — every plan
              is precise, transparent, and centred on how you want to live.
            </p>
          </Reveal>
        </div>

        {/* Featured interactive panel */}
        <div className="mt-14 grid overflow-hidden border border-line bg-navy-deep lg:mt-20 lg:grid-cols-[0.95fr_1.05fr]">
          {/* Image side */}
          <div className="relative min-h-[320px] lg:min-h-[560px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={reduce ? false : { opacity: 0, scale: 1.08 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.85, ease: premiumEase }}
                className="absolute inset-0"
              >
                <div className="absolute inset-0">
                  <Image
                    src={current.image}
                    alt={current.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/30 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy-deep/40" />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-6 left-6 right-6 z-10 md:bottom-10 md:left-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id + "-meta"}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.5, ease: premiumEase }}
                >
                  <p className="font-display text-7xl leading-none text-white/10 md:text-8xl">
                    {current.number}
                  </p>
                  <p className="mt-2 text-xs uppercase tracking-[0.2em] text-gold">
                    {current.tag}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* List side */}
          <div className="flex flex-col justify-between bg-navy-deep p-2 text-white md:p-3">
            <div>
              {services.map((service, i) => {
                const isActive = i === active;
                return (
                  <button
                    key={service.id}
                    type="button"
                    onClick={() => setActive(i)}
                    onMouseEnter={() => !reduce && setActive(i)}
                    className={`group relative flex w-full items-start gap-5 border-b border-white/10 px-5 py-6 text-left transition-colors md:px-8 md:py-7 ${
                      isActive ? "bg-white/[0.04]" : "hover:bg-white/[0.02]"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="service-active"
                        className="absolute inset-y-0 left-0 w-[3px] bg-gold"
                        transition={{ type: "spring", stiffness: 320, damping: 32 }}
                      />
                    )}
                    <span
                      className={`font-display text-sm italic transition-colors ${
                        isActive ? "text-gold" : "text-white/30"
                      }`}
                    >
                      {service.number}
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <h3
                          className={`font-display text-xl transition-colors md:text-2xl ${
                            isActive ? "text-white" : "text-white/55"
                          }`}
                        >
                          {service.title}
                        </h3>
                        <ArrowUpRight
                          className={`mt-1 h-4 w-4 shrink-0 transition-all ${
                            isActive
                              ? "translate-x-0.5 -translate-y-0.5 text-gold"
                              : "text-white/20"
                          }`}
                        />
                      </div>
                      <AnimatePresence initial={false}>
                        {isActive && (
                          <motion.p
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.4, ease: premiumEase }}
                            className="overflow-hidden"
                          >
                            <span className="mt-3 block max-w-md text-sm leading-relaxed text-white/55">
                              {service.description}
                            </span>
                          </motion.p>
                        )}
                      </AnimatePresence>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between px-5 py-5 md:px-8">
              <p className="text-xs uppercase tracking-[0.18em] text-white/35">
                {String(active + 1).padStart(2, "0")} — {String(services.length).padStart(2, "0")}
              </p>
              <a
                href="#book"
                className="group inline-flex items-center gap-2 text-sm font-semibold text-gold transition-all hover:gap-3"
              >
                Discuss this option
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
