"use client";
import { useRef, useEffect, useState, useLayoutEffect, useId } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { Logo } from "./Logo";

const brandImages = [
  "/landing/DSC07028 2.jpg.jpeg",
  "/landing/IMG_9389.jpg.jpeg",
  "/landing/bouche 2 .jpg.jpeg",
  "/landing/meir living 2 .jpg.jpeg",
  "/landing/Colorful and Animated Good Morning Motivational Quote Your Story - 2.jpg (1).jpeg",
  "/landing/shvetah 1 .jpg.jpeg",
  "/landing/1111.PNG",
  "/landing/222.PNG",
];

const positions = [
  {
    top: "0vh",
    left: "5vw",
    width: "clamp(150px, 18vw, 240px)",
    depth: 2,
    rotate: 0,
    scrollSpeed: 150,
  },
  {
    top: "-5vh",
    left: "30vw",
    width: "clamp(180px, 21vw, 270px)",
    depth: -3,
    rotate: 0,
    scrollSpeed: 250,
  },
  {
    top: "8vh",
    right: "35vw",
    width: "clamp(165px, 19vw, 255px)",
    depth: 1.5,
    rotate: 0,
    scrollSpeed: 100,
  },
  {
    top: "2vh",
    right: "5vw",
    width: "clamp(195px, 23vw, 285px)",
    depth: -2,
    rotate: 0,
    scrollSpeed: 200,
  },
  {
    top: "75vh",
    left: "8vw",
    width: "clamp(165px, 19vw, 255px)",
    depth: 4,
    rotate: 0,
    scrollSpeed: 300,
  },
  {
    top: "85vh",
    left: "35vw",
    width: "clamp(150px, 18vw, 240px)",
    depth: -1.5,
    rotate: 0,
    scrollSpeed: 150,
  },
  {
    top: "78vh",
    right: "28vw",
    width: "clamp(210px, 24vw, 300px)",
    depth: 3,
    rotate: 0,
    scrollSpeed: 350,
  },
  {
    top: "82vh",
    right: "8vw",
    width: "clamp(180px, 21vw, 270px)",
    depth: -2.5,
    rotate: 0,
    scrollSpeed: 200,
  },
];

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

  // Unique id so multiple instances of this component don't collide on the clipPath id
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
    return easeInOutCubic(local); // 0 -> 1
  });

  // objectBoundingBox coordinates are 0-1 fractions of the element's own
  // box, so this scales correctly no matter the element's actual pixel size.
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
      {/* Hidden SVG defs — provides the actual clipPath geometry via
          objectBoundingBox units (0-1 fractions), which is what lets the
          curve scale correctly instead of being interpreted as raw px. */}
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
        {/* Scattered Parallax Collage */}
        {brandImages.map((src, i) => {
          const pos = positions[i % positions.length];
          const yScroll = useTransform(
            smoothProgress,
            [0, 1],
            [0, -pos.scrollSpeed],
          );
          const zIndex = [1, 3, 5, 7].includes(i) ? 120 + i : 10 + i;

          return (
            <motion.div
              key={src}
              className="absolute drop-shadow-lg opacity-40 md:opacity-100 pointer-events-none"
              style={{
                top: pos.top,
                left: pos.left,
                right: pos.right,
                width: pos.width,
                rotate: pos.rotate,
                y: yScroll,
                zIndex: zIndex,
              }}
            >
              <div className="relative w-full h-full overflow-hidden">
                <Image
                  src={src}
                  alt="Brand image"
                  width={400}
                  height={600}
                  priority={i < 4}
                  className="w-full h-auto object-contain"
                />
              </div>
            </motion.div>
          );
        })}

        {/* Content */}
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
