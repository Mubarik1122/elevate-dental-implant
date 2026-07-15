"use client";

import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { doctors } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function Team() {
  const reduce = useReducedMotion();

  return (
    <section id="doctors" className="relative overflow-hidden bg-[#f7f4ef] py-24 md:py-32">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-gold-mute">
              The People
            </p>
            <h2 className="mt-4 max-w-lg font-display text-4xl leading-tight text-navy md:text-5xl lg:text-[3.5rem] text-balance">
              Quiet confidence.
              <span className="italic text-gold-mute"> Clinical calm.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-sm text-sm leading-relaxed text-muted md:text-right">
              Meet the clinicians guiding implant care across our Surrey,
              Langley, and New Westminster centres.
            </p>
          </Reveal>
        </div>
      </div>

      <div className="mt-14 grid md:mt-20 md:grid-cols-2">
        {doctors.map((doc, i) => (
          <Reveal key={doc.name} delay={i * 0.1}>
            <article className="group relative min-h-[70vh] overflow-hidden md:min-h-[85vh]">
              <motion.div
                className="absolute inset-0"
                whileHover={reduce ? undefined : { scale: 1.05 }}
                transition={{ duration: 1.2, ease: premiumEase }}
              >
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  className="object-cover object-top"
                  sizes="50vw"
                />
              </motion.div>
              <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent opacity-90" />
              <div className="absolute inset-0 bg-navy-deep/0 transition-colors duration-500 group-hover:bg-navy-deep/25" />

              <div className="absolute inset-x-0 bottom-0 p-8 md:p-12">
                <p className="text-[11px] uppercase tracking-[0.22em] text-gold">
                  {String(i + 1).padStart(2, "0")} · {doc.location}
                </p>
                <h3 className="mt-3 font-display text-4xl text-white md:text-5xl">
                  {doc.name}
                </h3>
                <p className="mt-2 text-sm text-white/60">{doc.role}</p>
                <motion.p
                  initial={false}
                  className="mt-5 max-w-md text-sm leading-relaxed text-white/70 opacity-80 transition-opacity duration-500 group-hover:opacity-100 md:translate-y-1 md:opacity-0 md:group-hover:translate-y-0 md:group-hover:opacity-100"
                >
                  {doc.bio}
                </motion.p>
              </div>
            </article>
          </Reveal>
        ))}
      </div>

      <Reveal className="mx-auto mt-0 max-w-7xl px-5 md:px-8">
        <div className="relative mt-4 overflow-hidden border border-line md:mt-0">
          <div className="grid md:grid-cols-[1.2fr_0.8fr]">
            <div className="relative min-h-[280px] md:min-h-[360px]">
              <Image
                src="/assets/team/team-group.png"
                alt="Elevate clinical team"
                fill
                className="object-cover object-top"
                sizes="60vw"
              />
            </div>
            <div className="flex flex-col justify-center bg-navy-deep p-8 text-white md:p-12">
              <p className="font-display text-3xl leading-snug md:text-4xl">
                An entire team behind every implant journey.
              </p>
              <p className="mt-4 text-sm leading-relaxed text-white/55">
                From front desk to chairside — continuity of care is part of the
                Elevate standard.
              </p>
              <a
                href="#book"
                className="mt-8 inline-flex w-fit items-center gap-2 border-b border-gold pb-1 text-sm font-semibold text-gold transition-colors hover:text-gold-bright"
              >
                Book with our team →
              </a>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
