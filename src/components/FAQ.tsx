"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { faqs } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function FAQ() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="relative overflow-hidden bg-[#0b1c28] py-24 text-white md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute right-0 top-0 h-full w-1/2 bg-gradient-to-l from-gold/5 to-transparent"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-gold">
              Clarity
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight md:text-5xl text-balance">
              Questions worth
              <span className="italic text-gold-bright"> answering well.</span>
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-relaxed text-white/50">
              Implant decisions deserve precision — not vague marketing copy.
              Start here, then bring the rest to your consultation.
            </p>
            <a
              href="#book"
              className="mt-10 inline-flex border-b border-gold pb-1 text-sm font-semibold text-gold transition-colors hover:text-gold-bright"
            >
              Still unsure? Talk to us →
            </a>
          </Reveal>

          <div>
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              return (
                <Reveal key={faq.q} delay={i * 0.05}>
                  <div className="border-b border-white/10">
                    <button
                      type="button"
                      onClick={() => setOpen(isOpen ? null : i)}
                      className="flex w-full items-start gap-5 py-6 text-left md:gap-8 md:py-7"
                      aria-expanded={isOpen}
                    >
                      <span className="mt-1 font-display text-sm italic text-gold">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="flex-1">
                        <span
                          className={`block font-display text-xl transition-colors md:text-2xl ${
                            isOpen ? "text-gold-bright" : "text-white"
                          }`}
                        >
                          {faq.q}
                        </span>
                        <AnimatePresence initial={false}>
                          {isOpen && (
                            <motion.span
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.4, ease: premiumEase }}
                              className="block overflow-hidden"
                            >
                              <span className="mt-4 block max-w-xl text-sm leading-relaxed text-white/55">
                                {faq.a}
                              </span>
                            </motion.span>
                          )}
                        </AnimatePresence>
                      </span>
                      <span
                        className={`mt-1 flex h-8 w-8 shrink-0 items-center justify-center border text-xs transition-all ${
                          isOpen
                            ? "border-gold bg-gold text-navy-deep"
                            : "border-white/20 text-white/50"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
