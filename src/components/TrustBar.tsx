"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { trustStats } from "@/lib/data";
import { premiumEase } from "./Reveal";

function CountUp({ value, active }: { value: string; active: boolean }) {
  const numeric = parseFloat(value.replace(/[^0-9.]/g, ""));
  const suffix = value.replace(/[0-9.]/g, "");
  const isFloat = value.includes(".");
  const [display, setDisplay] = useState(0);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!active) return;
    if (reduce) {
      setDisplay(numeric);
      return;
    }
    let frame: number;
    const start = performance.now();
    const duration = 1400;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplay(numeric * eased);
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, numeric, reduce]);

  const shown = isFloat ? display.toFixed(1) : Math.round(display).toString();
  return (
    <span>
      {shown}
      {suffix}
    </span>
  );
}

export function TrustBar() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-20%" });

  return (
    <section ref={ref} className="relative border-y border-line bg-surface">
      <div className="mx-auto grid max-w-7xl grid-cols-2 md:grid-cols-4">
        {trustStats.map((stat, i) => (
          <motion.div
            key={stat.label}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08, duration: 0.7, ease: premiumEase }}
            className="relative px-6 py-10 text-center md:py-14"
          >
            {i > 0 && (
              <span className="absolute left-0 top-1/2 hidden h-10 w-px -translate-y-1/2 bg-line md:block" />
            )}
            <p className="font-display text-4xl text-navy md:text-5xl">
              <CountUp value={stat.value} active={inView} />
            </p>
            <p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted">
              {stat.label}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
