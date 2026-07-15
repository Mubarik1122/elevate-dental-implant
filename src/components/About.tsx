"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { Reveal, premiumEase } from "./Reveal";

const pillars = [
  { value: "15+", label: "Years serving BC families" },
  { value: "3", label: "Established clinics united" },
  { value: "∞", label: "Designed for lifelong smiles" },
];

export function About() {
  const reduce = useReducedMotion();

  return (
    <section id="about" className="relative overflow-hidden bg-navy-deep py-24 text-white md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, rgba(196,163,90,0.7) 1px, transparent 0)",
          backgroundSize: "28px 28px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid items-end gap-6 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <p className="text-xs uppercase tracking-[0.28em] text-gold">
              Why Elevate
            </p>
            <h2 className="mt-5 font-display text-[clamp(2.5rem,5.5vw,4.75rem)] leading-[0.95] text-balance">
              Not a startup brand.
              <span className="mt-2 block italic text-gold-bright">
                A standard refined over years.
              </span>
            </h2>
          </Reveal>
          <Reveal delay={0.12} className="lg:col-span-5 lg:pb-2">
            <p className="text-base leading-relaxed text-white/60 md:text-lg">
              Elevate consolidates the implant excellence of Latimer, Nordel
              Crossing, and New Smile — so patients get one elevated pathway,
              without losing the clinics they already trust.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:mt-20 lg:grid-cols-12 lg:gap-5">
          <Reveal className="relative min-h-[360px] overflow-hidden lg:col-span-7 lg:min-h-[520px]">
            <motion.div
              className="absolute inset-0"
              whileHover={reduce ? undefined : { scale: 1.04 }}
              transition={{ duration: 1.1, ease: premiumEase }}
            >
              <Image
                src="/assets/misc/consulting.webp"
                alt="Consultation at Elevate Dental Implant Centre"
                fill
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 60vw"
              />
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-transparent to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <p className="max-w-md font-display text-2xl italic text-white/90 md:text-3xl">
                “Precision first. Then permanence.”
              </p>
            </div>
          </Reveal>

          <div className="flex flex-col gap-4 lg:col-span-5">
            <Reveal delay={0.1} className="relative min-h-[220px] flex-1 overflow-hidden lg:min-h-0">
              <Image
                src="/assets/locations/langley.png"
                alt="Elevate clinic exterior"
                fill
                className="object-cover"
                sizes="40vw"
              />
              <div className="absolute inset-0 bg-navy-deep/45" />
              <div className="absolute inset-0 flex items-end p-6">
                <p className="text-xs uppercase tracking-[0.2em] text-gold-bright">
                  Lower Mainland · BC
                </p>
              </div>
            </Reveal>

            <Reveal delay={0.18} className="grid flex-1 grid-cols-3 border border-white/10 bg-white/[0.03]">
              {pillars.map((p) => (
                <div
                  key={p.label}
                  className="border-r border-white/10 p-5 last:border-r-0 md:p-6"
                >
                  <p className="font-display text-3xl text-gold-bright md:text-4xl">
                    {p.value}
                  </p>
                  <p className="mt-2 text-[10px] uppercase leading-snug tracking-[0.14em] text-white/45">
                    {p.label}
                  </p>
                </div>
              ))}
            </Reveal>
          </div>
        </div>

        <Reveal delay={0.15} className="mt-10 flex flex-wrap gap-x-10 gap-y-3 border-t border-white/10 pt-8 text-sm text-white/55">
          {[
            "Digital diagnostics",
            "Guided implant protocols",
            "Flexible financing",
            "EN · 中文 · ਪੰਜਾਬੀ",
          ].map((item) => (
            <span key={item} className="inline-flex items-center gap-2">
              <span className="h-px w-4 bg-gold" />
              {item}
            </span>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
