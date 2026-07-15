import Image from "next/image";
import { brand, locations, navLinks } from "@/lib/data";

export function Footer() {
  return (
    <footer className="relative overflow-hidden bg-[#061018] text-white">
      <div
        aria-hidden
        className="pointer-events-none absolute -right-20 bottom-0 font-display text-[28vw] leading-none text-white/[0.03]"
      >
        E
      </div>

      <div className="relative mx-auto max-w-7xl px-5 pt-20 md:px-8 md:pt-24">
        <div className="grid gap-12 border-b border-white/10 pb-14 lg:grid-cols-[1.4fr_1fr_1fr]">
          <div>
            <Image
              src="/assets/logo/logo-new.png"
              alt={brand.name}
              width={180}
              height={74}
              className="h-14 w-auto brightness-0 invert"
            />
            <p className="mt-6 max-w-sm font-display text-2xl leading-snug text-white/80 md:text-3xl">
              Implant care, elevated — across British Columbia’s Lower Mainland.
            </p>
            <a
              href="#book"
              className="mt-8 inline-flex items-center gap-2 bg-gold px-6 py-3 text-sm font-semibold text-navy-deep transition-colors hover:bg-gold-bright"
            >
              Book Consultation
            </a>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
              Navigate
            </p>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-display text-xl text-white/70 transition-colors hover:text-gold"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-gold">
              Centres
            </p>
            <ul className="mt-5 space-y-5">
              {locations.map((loc) => (
                <li key={loc.id}>
                  <p className="font-display text-lg text-white">{loc.city}</p>
                  <p className="mt-0.5 text-sm text-white/45">{loc.clinic}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="flex flex-col gap-3 py-6 text-xs text-white/35 md:flex-row md:items-center md:justify-between">
          <p>
            © {new Date().getFullYear()} {brand.name}
          </p>
          <p className="tracking-[0.12em] uppercase">
            Surrey · Langley · New Westminster
          </p>
        </div>
      </div>
    </footer>
  );
}
