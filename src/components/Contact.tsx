"use client";

import Image from "next/image";
import { FormEvent, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, CheckCircle2 } from "lucide-react";
import { brand, locations } from "@/lib/data";
import { Reveal } from "./Reveal";

export function Contact() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <section id="book" className="relative overflow-hidden">
      <div className="absolute inset-0">
        <Image
          src="/assets/hero/hero-bg-new.jpg"
          alt=""
          fill
          className="object-cover"
          sizes="100vw"
        />
        <div className="absolute inset-0 bg-navy-deep/85" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-deep via-navy-deep/80 to-navy-deep/55" />
      </div>

      <div className="relative mx-auto grid max-w-7xl gap-10 px-5 py-24 md:px-8 md:py-32 lg:grid-cols-12 lg:gap-8">
        <Reveal className="flex flex-col justify-between text-white lg:col-span-5">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-gold">
              Consultation
            </p>
            <h2 className="mt-5 font-display text-4xl leading-tight md:text-5xl lg:text-[3.5rem] text-balance">
              Your next smile
              <span className="italic text-gold-bright"> starts here.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/60">
              Share a few details. We’ll respond within one business day to
              schedule your implant consultation.
            </p>
          </div>

          <div className="mt-12 space-y-6 border-t border-white/10 pt-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                Call
              </p>
              <a
                href={brand.phoneHref}
                className="mt-1 block font-display text-2xl text-white transition-colors hover:text-gold"
              >
                {brand.phone}
              </a>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/35">
                Email
              </p>
              <a
                href={`mailto:${brand.email}`}
                className="mt-1 block text-white/75 transition-colors hover:text-gold"
              >
                {brand.email}
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.12} className="lg:col-span-7">
          <div className="border border-white/10 bg-white/[0.04] p-6 backdrop-blur-xl md:p-10">
            {sent ? (
              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="flex min-h-[380px] flex-col items-start justify-center"
              >
                <CheckCircle2 className="h-12 w-12 text-gold" />
                <h3 className="mt-6 font-display text-4xl text-white">
                  We’re on it.
                </h3>
                <p className="mt-3 max-w-md text-white/60">
                  Thank you. A member of the Elevate team will confirm your
                  consultation shortly.
                </p>
              </motion.div>
            ) : (
              <form onSubmit={onSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field label="Full name" name="name" required />
                  <Field label="Email" name="email" type="email" required />
                </div>
                <Field label="Phone" name="phone" type="tel" />
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-white/40">
                      Preferred centre
                    </label>
                    <select
                      name="location"
                      required
                      className="w-full border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-white outline-none focus:border-gold"
                      defaultValue=""
                    >
                      <option value="" disabled className="text-navy">
                        Select
                      </option>
                      {locations.map((l) => (
                        <option key={l.id} value={l.id} className="text-navy">
                          {l.city} — {l.clinic}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-white/40">
                      Interest
                    </label>
                    <select
                      name="interest"
                      required
                      className="w-full border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-white outline-none focus:border-gold"
                      defaultValue=""
                    >
                      <option value="" disabled className="text-navy">
                        Select
                      </option>
                      <option value="single" className="text-navy">
                        Single tooth implant
                      </option>
                      <option value="multiple" className="text-navy">
                        Multiple implants
                      </option>
                      <option value="full-arch" className="text-navy">
                        Full-arch / All-on-X
                      </option>
                      <option value="consultation" className="text-navy">
                        General consult
                      </option>
                    </select>
                  </div>
                </div>
                <div>
                  <label className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-white/40">
                    Message
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    className="w-full resize-y border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-white outline-none placeholder:text-white/30 focus:border-gold"
                    placeholder="Goals, timeline, concerns…"
                  />
                </div>
                <button
                  type="submit"
                  className="group inline-flex w-full items-center justify-center gap-2 bg-gold px-6 py-4 text-sm font-semibold tracking-wide text-navy-deep transition-colors hover:bg-gold-bright sm:w-auto"
                >
                  Request Consultation
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </button>
              </form>
            )}
          </div>
        </Reveal>
      </div>
    </section>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className="mb-2 block text-[10px] uppercase tracking-[0.18em] text-white/40">
        {label}
        {required ? " *" : ""}
      </label>
      <input
        name={name}
        type={type}
        required={required}
        className="w-full border border-white/15 bg-white/5 px-4 py-3.5 text-sm text-white outline-none focus:border-gold"
      />
    </div>
  );
}
