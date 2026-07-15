"use client";

import Image from "next/image";
import { Reveal } from "./Reveal";

const logos = [
  { src: "/assets/logos/cda.webp", alt: "Canadian Dental Association" },
  { src: "/assets/logos/bc-dental-association.webp", alt: "BC Dental Association" },
  { src: "/assets/logos/bccohp.webp", alt: "BC College of Oral Health Professionals" },
  { src: "/assets/logos/invisalign-gold.webp", alt: "Gold Invisalign Provider" },
];

export function Credentials() {
  return (
    <section className="border-y border-line bg-[#f7f4ef] py-16 md:py-20">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <Reveal>
          <div className="grid items-center gap-10 md:grid-cols-[0.7fr_1.3fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-gold-mute">
                Recognition
              </p>
              <h2 className="mt-3 font-display text-2xl text-navy md:text-3xl">
                Credentials that back the craft.
              </h2>
            </div>
            <div className="grid grid-cols-2 items-center gap-8 sm:grid-cols-4 md:gap-6">
              {logos.map((logo) => (
                <div
                  key={logo.src}
                  className="flex h-20 items-center justify-center border border-navy/8 bg-white/60 px-4 transition hover:border-gold/40"
                >
                  <Image
                    src={logo.src}
                    alt={logo.alt}
                    width={120}
                    height={50}
                    className="h-10 w-auto object-contain opacity-70 grayscale transition hover:opacity-100 hover:grayscale-0"
                  />
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
