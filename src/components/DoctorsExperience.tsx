"use client";

import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { doctors } from "@/lib/data";
import { Reveal, premiumEase } from "./Reveal";

export function DoctorsExperience() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const doc = doctors[active];

  return (
    <section id="doctors" className="relative overflow-hidden bg-[#f7f4ef] py-24 md:py-32">
      <div
        aria-hidden
        className="pointer-events-none absolute -left-24 top-20 h-72 w-72 rounded-full bg-gold/15 blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        <div className="grid gap-8 lg:grid-cols-[1fr_1.1fr] lg:items-end">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.28em] text-gold-mute">
              Doctors & Experience
            </p>
            <h2 className="mt-4 font-display text-4xl leading-tight text-navy md:text-5xl lg:text-[3.4rem] text-balance">
              Expertise you can
              <span className="italic text-gold-mute"> feel in the chair.</span>
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="max-w-lg text-muted leading-relaxed lg:ml-auto lg:text-right">
              Meet the clinicians behind Elevate — seasoned, patient-first, and
              focused on implant outcomes that look natural and last.
            </p>
          </Reveal>
        </div>

        {/* Doctor showcase */}
        <div className="mt-12 grid overflow-hidden border border-navy/10 lg:mt-14 lg:grid-cols-[0.95fr_1.05fr]">
          <div className="relative min-h-[420px] bg-navy-deep lg:min-h-[620px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={doc.name}
                initial={reduce ? false : { opacity: 0, scale: 1.06 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.02 }}
                transition={{ duration: 0.75, ease: premiumEase }}
                className="absolute inset-0"
              >
                <Image
                  src={doc.image}
                  alt={doc.name}
                  fill
                  className="object-cover object-top"
                  sizes="(max-width: 1024px) 100vw, 45vw"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/20 to-transparent" />
              </motion.div>
            </AnimatePresence>

            <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10">
              <AnimatePresence mode="wait">
                <motion.div
                  key={doc.name + "-exp"}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.45 }}
                >
                  <p className="text-[11px] uppercase tracking-[0.2em] text-gold">
                    Clinical experience · {doc.experience}
                  </p>
                  <p className="mt-2 font-display text-3xl text-white md:text-4xl">
                    {doc.name}
                  </p>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          <div className="flex flex-col bg-white">
            <div className="flex border-b border-navy/10">
              {doctors.map((d, i) => (
                <button
                  key={d.name}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`flex-1 px-4 py-4 text-left text-sm transition-colors md:px-6 md:py-5 ${
                    i === active
                      ? "bg-navy-deep text-white"
                      : "text-navy/55 hover:bg-mist hover:text-navy"
                  }`}
                >
                  <span className="block text-[10px] uppercase tracking-[0.16em] opacity-60">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="mt-1 block font-display text-lg md:text-xl">
                    {d.name.replace("Dr. ", "")}
                  </span>
                </button>
              ))}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={doc.name + "-detail"}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.4, ease: premiumEase }}
                className="flex flex-1 flex-col justify-between p-6 md:p-10"
              >
                <div>
                  <p className="text-xs uppercase tracking-[0.18em] text-gold-mute">
                    {doc.role} · {doc.location}
                  </p>
                  <p className="mt-5 font-display text-2xl leading-snug text-navy md:text-3xl">
                    {doc.highlight}
                  </p>
                  <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
                    {doc.bio}
                  </p>

                  <div className="mt-8">
                    <p className="text-[10px] uppercase tracking-[0.18em] text-muted">
                      Focus areas
                    </p>
                    <ul className="mt-3 flex flex-wrap gap-2">
                      {doc.focus.map((item) => (
                        <li
                          key={item}
                          className="border border-navy/15 bg-mist px-3 py-1.5 text-xs tracking-wide text-navy"
                        >
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <a
                  href="#book"
                  className="group mt-10 inline-flex w-fit items-center gap-2 bg-navy-deep px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-navy-soft"
                >
                  Book with {doc.name.split(" ").slice(-1)[0]}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
