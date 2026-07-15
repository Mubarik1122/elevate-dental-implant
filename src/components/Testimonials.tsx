"use client";

import { motion, useReducedMotion } from "framer-motion";
import { testimonials } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function Testimonials() {
  const reduce = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#f7f4ef] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="grid gap-6 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-mute">
                Voices
              </p>
              <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight text-navy md:text-5xl text-balance">
                Real patients.
                <span className="italic text-gold-mute"> Real outcomes.</span>
              </h2>
            </div>
            <p className="max-w-xs text-sm text-muted md:text-right">
              Stories from implant journeys across Langley, Surrey, and New
              Westminster.
            </p>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-4 md:mt-16 md:grid-cols-12 md:gap-5">
          {testimonials.map((t, i) => {
            const featured = i === 0;
            return (
              <Reveal
                key={t.name}
                delay={i * 0.1}
                className={
                  featured
                    ? "md:col-span-7 md:row-span-2"
                    : "md:col-span-5"
                }
              >
                <motion.blockquote
                  whileHover={reduce ? undefined : { y: -6 }}
                  transition={{ duration: 0.4, ease: premiumEase }}
                  className={`group relative flex h-full flex-col justify-between overflow-hidden border border-navy/10 p-8 md:p-10 ${
                    featured
                      ? "min-h-[360px] bg-navy-deep text-white md:min-h-[480px]"
                      : "min-h-[240px] bg-white text-navy"
                  }`}
                >
                  <div>
                    <span
                      className={`font-display text-6xl leading-none ${
                        featured ? "text-gold/40" : "text-gold/50"
                      }`}
                    >
                      “
                    </span>
                    <p
                      className={`mt-2 font-display leading-snug ${
                        featured
                          ? "text-2xl md:text-4xl"
                          : "text-xl md:text-2xl"
                      }`}
                    >
                      {t.quote}
                    </p>
                  </div>
                  <footer className="mt-10 flex items-end justify-between gap-4">
                    <div>
                      <cite
                        className={`not-italic text-sm font-semibold tracking-wide ${
                          featured ? "text-gold-bright" : "text-navy"
                        }`}
                      >
                        {t.name}
                      </cite>
                      <p
                        className={`mt-1 text-[11px] uppercase tracking-[0.16em] ${
                          featured ? "text-white/40" : "text-muted"
                        }`}
                      >
                        {t.detail}
                      </p>
                    </div>
                    <span
                      className={`font-display text-sm ${
                        featured ? "text-white/25" : "text-navy/20"
                      }`}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                  </footer>
                </motion.blockquote>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
