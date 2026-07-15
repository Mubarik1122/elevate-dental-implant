"use client";

import Image from "next/image";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  wrap,
} from "framer-motion";
import {
  useCallback,
  useEffect,
  useRef,
  useState,
} from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { heroSlides } from "@/lib/data";
import { MagneticButton } from "./MagneticButton";

const DURATION = 8;
const ease = [0.22, 1, 0.36, 1] as const;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [paused, setPaused] = useState(false);
  const [progressKey, setProgressKey] = useState(0);
  const reduce = useReducedMotion();
  const touchStart = useRef<number | null>(null);

  const slide = heroSlides[index];
  const count = heroSlides.length;

  const goTo = useCallback(
    (next: number, dir?: number) => {
      const target = wrap(0, count, next);
      setDirection(dir ?? (target > index ? 1 : -1));
      setIndex(target);
      setProgressKey((k) => k + 1);
    },
    [count, index],
  );

  const next = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const prev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => {
    if (paused || reduce) return;
    const id = window.setInterval(next, DURATION * 1000);
    return () => window.clearInterval(id);
  }, [next, paused, reduce, progressKey]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") next();
      if (e.key === "ArrowLeft") prev();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [next, prev]);

  return (
    <section
      className="relative flex min-h-[100svh] overflow-hidden bg-navy-deep"
      aria-label="Elevate Dental Implant Centre hero slider"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onTouchStart={(e) => {
        touchStart.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStart.current == null) return;
        const delta = e.changedTouches[0].clientX - touchStart.current;
        if (Math.abs(delta) > 50) {
          if (delta < 0) next();
          else prev();
        }
        touchStart.current = null;
      }}
    >
      {/* Ambient gold orbs */}
      {!reduce && (
        <>
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -left-32 top-1/4 z-[1] h-80 w-80 rounded-full bg-gold/20 blur-[100px]"
            animate={{ opacity: [0.25, 0.45, 0.25], scale: [1, 1.15, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.div
            aria-hidden
            className="pointer-events-none absolute -right-20 bottom-1/4 z-[1] h-72 w-72 rounded-full bg-gold/10 blur-[90px]"
            animate={{ opacity: [0.15, 0.35, 0.15], y: [0, -30, 0] }}
            transition={{ duration: 12, repeat: Infinity, ease: "easeInOut" }}
          />
        </>
      )}

      {/* Background with cinematic wipe */}
      <div className="absolute inset-0">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={slide.id}
            custom={direction}
            initial={
              reduce
                ? { opacity: 0 }
                : {
                    opacity: 0,
                    clipPath:
                      direction > 0
                        ? "inset(0 0 0 100%)"
                        : "inset(0 100% 0 0)",
                    scale: 1.12,
                  }
            }
            animate={{
              opacity: 1,
              clipPath: "inset(0 0% 0 0%)",
              scale: 1,
            }}
            exit={
              reduce
                ? { opacity: 0 }
                : {
                    opacity: 0.6,
                    clipPath:
                      direction > 0
                        ? "inset(0 100% 0 0)"
                        : "inset(0 0 0 100%)",
                    scale: 1.04,
                  }
            }
            transition={{ duration: 1.25, ease }}
            className="absolute inset-0"
          >
            <motion.div
              className="absolute inset-0 overflow-hidden"
              initial={reduce ? false : { scale: 1 }}
              animate={reduce ? undefined : { scale: 1.1 }}
              transition={{ duration: DURATION, ease: "linear" }}
            >
              <div className="absolute inset-0">
                <Image
                  src={slide.image}
                  alt=""
                  fill
                  priority={index === 0}
                  className="object-cover object-center"
                  sizes="100vw"
                />
              </div>
            </motion.div>
            <div className="absolute inset-0 bg-gradient-to-t from-navy-deep via-navy-deep/65 to-navy/30" />
            <div className="absolute inset-0 bg-gradient-to-r from-navy-deep/90 via-navy-deep/40 to-transparent" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_80%,rgba(196,163,90,0.18),transparent_50%)]" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Decorative frame corners */}
      <div aria-hidden className="pointer-events-none absolute inset-6 z-[2] hidden border border-white/10 md:inset-10 lg:block">
        <span className="absolute -left-px -top-px h-8 w-8 border-l-2 border-t-2 border-gold" />
        <span className="absolute -right-px -top-px h-8 w-8 border-r-2 border-t-2 border-gold" />
        <span className="absolute -bottom-px -left-px h-8 w-8 border-b-2 border-l-2 border-gold" />
        <span className="absolute -bottom-px -right-px h-8 w-8 border-b-2 border-r-2 border-gold" />
      </div>

      {/* Content */}
      <div className="relative z-10 mx-auto flex w-full max-w-7xl flex-1 flex-col justify-end px-5 pb-36 pt-32 md:px-8 md:pb-40 md:pt-40 lg:justify-center lg:pb-32">
        <AnimatePresence mode="wait" custom={direction}>
          <motion.div
            key={slide.id + "-copy"}
            custom={direction}
            initial={{ opacity: 0, y: direction > 0 ? 40 : -40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: direction > 0 ? -30 : 30 }}
            transition={{ duration: 0.75, ease }}
            className="max-w-3xl"
          >
            <motion.div
              initial={{ opacity: 0, width: 0 }}
              animate={{ opacity: 1, width: "auto" }}
              transition={{ delay: 0.15, duration: 0.6, ease }}
              className="mb-6 inline-flex items-center gap-3 overflow-hidden border border-gold/30 bg-white/5 px-4 py-2 backdrop-blur-md"
            >
              <Sparkles className="h-3.5 w-3.5 text-gold" />
              <span className="whitespace-nowrap text-[11px] font-medium uppercase tracking-[0.22em] text-gold-bright">
                Premium Implant Centre · BC
              </span>
            </motion.div>

            <p className="mb-4 font-display text-2xl italic tracking-wide text-gold-bright md:text-3xl lg:text-4xl">
              {slide.eyebrow}
            </p>

            <h1 className="font-display text-[clamp(3rem,8vw,6.5rem)] leading-[0.92] tracking-tight text-white text-balance">
              <span className="block overflow-hidden">
                <motion.span
                  className="block"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.1, duration: 0.8, ease }}
                >
                  {slide.title}
                </motion.span>
              </span>
              <span className="block overflow-hidden">
                <motion.span
                  className="block italic text-gold-bright"
                  initial={{ y: "100%" }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.22, duration: 0.8, ease }}
                >
                  {slide.accent}
                </motion.span>
              </span>
            </h1>

            <motion.div
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ delay: 0.4, duration: 0.8, ease }}
              className="mt-8 h-px w-24 origin-left bg-gradient-to-r from-gold to-transparent"
            />

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.7, ease }}
              className="mt-6 max-w-xl text-base leading-relaxed text-white/75 md:text-lg"
            >
              {slide.description}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.55, duration: 0.7, ease }}
              className="mt-10 flex flex-wrap items-center gap-4"
            >
              <MagneticButton
                href={slide.cta.href}
                className="group relative inline-flex items-center gap-2 overflow-hidden bg-gold px-8 py-4 text-sm font-semibold tracking-wide text-navy-deep"
              >
                <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/30 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
                <span className="relative">{slide.cta.label}</span>
                <ArrowUpRight className="relative h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </MagneticButton>
              <MagneticButton
                href={slide.secondary.href}
                className="inline-flex items-center gap-2 border border-white/25 bg-white/5 px-8 py-4 text-sm font-medium tracking-wide text-white backdrop-blur-md transition-colors hover:border-gold hover:bg-gold/10 hover:text-gold"
              >
                {slide.secondary.label}
              </MagneticButton>
            </motion.div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom control bar — glass */}
      <div className="absolute inset-x-0 bottom-0 z-20">
        <div className="border-t border-white/10 bg-navy-deep/50 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-5 md:flex-row md:items-center md:justify-between md:px-8 md:py-6">
            {/* Thumbnails */}
            <div className="hidden items-center gap-3 lg:flex">
              {heroSlides.map((s, i) => (
                <button
                  key={s.id}
                  type="button"
                  aria-label={`Go to slide ${i + 1}`}
                  onClick={() => goTo(i, i > index ? 1 : -1)}
                  className={`relative h-14 w-20 overflow-hidden transition-all duration-500 ${
                    i === index
                      ? "ring-1 ring-gold opacity-100"
                      : "opacity-40 hover:opacity-75"
                  }`}
                >
                  <Image
                    src={s.image}
                    alt=""
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                </button>
              ))}
            </div>

            {/* Progress + titles */}
            <div className="flex flex-1 items-center gap-3 md:mx-8 md:gap-5">
              {heroSlides.map((s, i) => {
                const active = i === index;
                return (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`${s.title} ${s.accent}`}
                    aria-current={active ? "true" : undefined}
                    onClick={() => goTo(i, i > index ? 1 : -1)}
                    className="group relative flex min-w-0 flex-1 flex-col gap-2 text-left"
                  >
                    <span
                      className={`truncate text-[10px] uppercase tracking-[0.16em] transition-colors ${
                        active
                          ? "text-gold"
                          : "text-white/30 group-hover:text-white/55"
                      }`}
                    >
                      <span className="mr-1.5 font-display italic">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="hidden sm:inline">
                        {s.title.replace(",", "")}
                      </span>
                    </span>
                    <span className="relative h-[2px] w-full overflow-hidden bg-white/15">
                      {active && !reduce && (
                        <motion.span
                          key={progressKey}
                          className="absolute inset-y-0 left-0 bg-gradient-to-r from-gold to-gold-bright"
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: paused ? undefined : 1 }}
                          style={{ transformOrigin: "left", width: "100%" }}
                          transition={
                            paused
                              ? { duration: 0 }
                              : { duration: DURATION, ease: "linear" }
                          }
                        />
                      )}
                      {active && reduce && (
                        <span className="absolute inset-0 bg-gold" />
                      )}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <span className="font-display text-sm tracking-[0.15em] text-white/40">
                <span className="text-gold">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="mx-1.5">/</span>
                {String(count).padStart(2, "0")}
              </span>
              <button
                type="button"
                aria-label="Previous slide"
                onClick={prev}
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-all hover:border-gold hover:bg-gold hover:text-navy-deep"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next slide"
                onClick={next}
                className="flex h-11 w-11 items-center justify-center border border-white/20 text-white transition-all hover:border-gold hover:bg-gold hover:text-navy-deep"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
