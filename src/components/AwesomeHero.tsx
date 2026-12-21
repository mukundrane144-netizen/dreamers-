
"use client";

import { useRef, useState, useLayoutEffect, useId } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function subrange(v: number, start: number, end: number) {
  return Math.min(Math.max((v - start) / (end - start), 0), 1);
}

export function AwesomeHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const motionDivRef = useRef<HTMLDivElement>(null);
  const studiosRef = useRef<HTMLSpanElement>(null);

  const [endX, setEndX] = useState(0);
  const START_X = 400;
  const TEXT_PHASE_END = 0.75;

  const rawId = useId();
  const clipId = `hero-clip-${rawId.replace(/:/g, "")}`;

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 25,
    damping: 30,
    mass: 1.2,
  });

  const textX = useTransform(smoothProgress, (v) => {
    const local = subrange(v, 0, TEXT_PHASE_END);
    const eased = easeInOutCubic(local);
    return `${START_X + (endX - START_X) * eased}px`;
  });

  const curveDepth = useTransform(smoothProgress, (v) => {
    const local = subrange(v, TEXT_PHASE_END, 1);
    return easeInOutCubic(local);
  });

  const clipD = useTransform(curveDepth, (d) => {
    const bottomY = 1 - 0.06 * d;
    const controlY = bottomY - 0.32 * d;
    return `M0,0 L1,0 L1,${bottomY} Q0.5,${controlY} 0,${bottomY} Z`;
  });

  useLayoutEffect(() => {
    function recalc() {
      const wrapEl = motionDivRef.current;
      const wordEl = studiosRef.current;
      if (!wrapEl || !wordEl) return;

      const naturalWrapLeft = wrapEl.offsetLeft;
      const naturalWordLeft = naturalWrapLeft + wordEl.offsetLeft;
      const naturalWordCenter = naturalWordLeft + wordEl.offsetWidth / 2;

      const viewportCenter = window.innerWidth / 2;
      setEndX(viewportCenter - naturalWordCenter);
    }

    recalc();
    window.addEventListener("resize", recalc);
    return () => window.removeEventListener("resize", recalc);
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[300vh]"
      style={{ backgroundColor: "#F7F2E6" }}
    >
      <svg width="0" height="0" className="absolute" aria-hidden="true">
        <defs>
          <clipPath id={clipId} clipPathUnits="objectBoundingBox">
            <motion.path d={clipD} />
          </clipPath>
        </defs>
      </svg>

      <section
        className="sticky top-0 z-20 h-screen min-h-[600px] w-full overflow-hidden"
        style={{
          backgroundColor: "#0D0D11",
          clipPath: `url(#${clipId})`,
        }}
      >
        {/* Dreamers headline */}
        <div className="absolute inset-0 flex flex-col items-start justify-center w-full h-full pointer-events-none z-[100] overflow-visible pl-96">
          <motion.div
            ref={motionDivRef}
            className="flex items-center z-[100] relative"
            style={{ x: textX }}
          >
            <h1
              className="text-[24vw] md:text-[24vw] lg:text-[19.5vw] leading-[0.95] tracking-tighter drop-shadow-2xl whitespace-nowrap"
              style={{ color: "#F7F2E6" }}
            >
              <span ref={studiosRef} className="inline-block">
                Dreamers
              </span>
            </h1>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
