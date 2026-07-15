"use client";

import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function Process() {
  const reduce = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 70%", "end 50%"],
  });
  const lineProgress = useSpring(scrollYProgress, {
    stiffness: 80,
    damping: 28,
    restDelta: 0.001,
  });
  const lineScale = useTransform(lineProgress, [0, 1], [0, 1]);

  return (
    <section
      ref={sectionRef}
      id="process"
      className="relative overflow-hidden bg-navy-deep py-24 text-white md:py-32"
    >
      {/* Atmosphere */}
      <motion.div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[70%] -translate-x-1/2 rounded-full bg-gold/15 blur-[140px]"
        animate={reduce ? undefined : { opacity: [0.3, 0.55, 0.3] }}
        transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
      />
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.5) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.22em] text-gold">
              Your Journey
            </p>
            <h2 className="mt-4 max-w-xl font-display text-4xl leading-tight md:text-5xl lg:text-[3.4rem] text-balance">
              A clear path from consultation to{" "}
              <span className="italic text-gold-bright">new smile.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-xs text-sm leading-relaxed text-white/50 lg:text-right">
              Four deliberate stages — each designed for clarity, comfort, and
              lasting results.
            </p>
          </Reveal>
        </div>

        {/* Timeline */}
        <div className="relative mt-16 md:mt-24">
          {/* Desktop connecting line */}
          <div className="pointer-events-none absolute left-0 right-0 top-[52px] hidden h-px bg-white/10 lg:block">
            <motion.div
              className="h-full origin-left bg-gradient-to-r from-gold via-gold-bright to-gold"
              style={reduce ? { scaleX: 1 } : { scaleX: lineScale }}
            />
          </div>

          <ol className="grid gap-6 md:grid-cols-2 lg:grid-cols-4 lg:gap-5">
            {processSteps.map((step, i) => (
              <Reveal key={step.step} delay={i * 0.12}>
                <motion.li
                  whileHover={reduce ? undefined : { y: -10 }}
                  transition={{ duration: 0.4, ease: premiumEase }}
                  className="group relative flex h-full flex-col border border-white/10 bg-white/[0.03] p-7 backdrop-blur-sm transition-colors hover:border-gold/40 hover:bg-white/[0.06] md:p-8"
                >
                  {/* Node on timeline */}
                  <div className="relative z-10 mb-8 flex items-center justify-between">
                    <motion.div
                      className="relative flex h-12 w-12 items-center justify-center"
                      initial={reduce ? false : { scale: 0.6, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{
                        delay: 0.2 + i * 0.1,
                        type: "spring",
                        stiffness: 260,
                        damping: 20,
                      }}
                    >
                      <span className="absolute inset-0 rounded-full border border-gold/40" />
                      <motion.span
                        className="absolute inset-[-6px] rounded-full border border-gold/20"
                        animate={
                          reduce
                            ? undefined
                            : { scale: [1, 1.15, 1], opacity: [0.5, 0.15, 0.5] }
                        }
                        transition={{
                          duration: 3,
                          repeat: Infinity,
                          delay: i * 0.4,
                        }}
                      />
                      <span className="font-display text-sm text-gold">
                        {step.step}
                      </span>
                    </motion.div>
                    <span className="text-[10px] uppercase tracking-[0.18em] text-white/35">
                      {step.duration}
                    </span>
                  </div>

                  <motion.div
                    className="mb-5 h-px w-10 origin-left bg-gold"
                    initial={reduce ? false : { scaleX: 0 }}
                    whileInView={{ scaleX: 1 }}
                    viewport={{ once: true }}
                    transition={{
                      delay: 0.3 + i * 0.1,
                      duration: 0.7,
                      ease: premiumEase,
                    }}
                  />

                  <h3 className="font-display text-2xl text-white transition-colors group-hover:text-gold-bright">
                    {step.title}
                  </h3>
                  <p className="mt-3 flex-1 text-sm leading-relaxed text-white/55">
                    {step.detail}
                  </p>

                  <div className="mt-8 flex items-center gap-2 text-[11px] uppercase tracking-[0.16em] text-white/25 transition-colors group-hover:text-gold/70">
                    <span className="h-px w-6 bg-current" />
                    Stage {step.step}
                  </div>
                </motion.li>
              </Reveal>
            ))}
          </ol>
        </div>

        <Reveal delay={0.2} className="mt-14 text-center">
          <a
            href="#book"
            className="inline-flex items-center gap-3 border border-gold/40 bg-gold/10 px-8 py-4 text-sm font-semibold tracking-wide text-gold-bright transition-all hover:bg-gold hover:text-navy-deep"
          >
            Begin your journey
            <span aria-hidden>→</span>
          </a>
        </Reveal>
      </div>
    </section>
  );
}
