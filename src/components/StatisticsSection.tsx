"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import { Users, Cpu, Layers, Clock } from "lucide-react";
import { ACADEMY_STATS } from "@/data/site";

const ICONS: Record<string, React.ComponentType<{ className?: string; strokeWidth?: number }>> = {
  users: Users,
  cpu: Cpu,
  layers: Layers,
  clock: Clock,
};

function AnimatedCounter({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: "some" });
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(target);

  useEffect(() => {
    if (!isInView || shouldReduceMotion) {
      return;
    }

    const duration = 1500;
    const startTime = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const progress = Math.min((now - startTime) / duration, 1);
      // Cubic ease-out
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [isInView, shouldReduceMotion, target]);

  return (
    <span ref={ref} className="tabular-nums">
      {display.toLocaleString("en-IN")}
      {suffix}
    </span>
  );
}

export default function StatisticsSection() {
  return (
    <section
      aria-label="Academy statistics"
      className="relative overflow-hidden bg-gradient-to-r from-[#0045D8] via-[#005BFF] to-[#0045D8] text-white"
    >
      {/* Subtle world map dot-matrix texture */}
      <svg
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.14]"
        viewBox="0 0 1200 260"
        preserveAspectRatio="xMidYMid slice"
        aria-hidden="true"
      >
        <g fill="#FFFFFF">
          {/* Stylized subtle continental dot clusters representing global engineering reach */}
          {Array.from({ length: 48 }).map((_, col) =>
            Array.from({ length: 10 }).map((__, row) => {
              const x = col * 25 + 14;
              const y = row * 24 + 20;
              const inAmerica = col >= 4 && col <= 12 && row >= 1 && row <= 8 && (col + row) % 2 === 0;
              const inEuropeAfrica = col >= 20 && col <= 28 && row >= 1 && row <= 8 && (col + row * 2) % 2 === 0;
              const inAsia = col >= 30 && col <= 43 && row >= 1 && row <= 6 && (col + row) % 2 === 0;
              const inAustralia = col >= 39 && col <= 44 && row >= 7 && row <= 8;
              if (!inAmerica && !inEuropeAfrica && !inAsia && !inAustralia) return null;
              return <circle key={`${col}-${row}`} cx={x} cy={y} r={2.2} />;
            })
          )}
        </g>
        <path
          d="M0 130 Q300 40 600 130 T1200 130"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="0.7"
          strokeDasharray="4 6"
          opacity="0.35"
        />
      </svg>

      <div className="container-wide relative z-10 py-6 md:py-7">
        <div className="grid grid-cols-2 gap-y-5 lg:grid-cols-4 lg:gap-y-0">
          {ACADEMY_STATS.map((stat, idx) => {
            const Icon = ICONS[stat.icon] ?? Cpu;
            return (
              <div
                key={stat.id}
                className={`flex flex-col items-center px-3 text-center sm:px-5 ${
                  idx > 0 ? "lg:border-l lg:border-white/25" : ""
                } ${idx % 2 === 1 ? "border-l border-white/20 lg:border-white/25" : ""}`}
              >
                <Icon className="mb-1.5 h-5 w-5 text-white/95" strokeWidth={1.7} />
                <div className="text-[24px] font-extrabold leading-none tracking-[-0.02em] text-white sm:text-[28px] md:text-[30px]">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </div>
                <div className="mt-1.5 text-[13px] font-bold tracking-[0.01em] text-white sm:text-[14px]">
                  {stat.label}
                </div>
                <p className="mt-0.5 max-w-[185px] text-[11.5px] leading-[1.35] text-white/80">
                  {stat.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

