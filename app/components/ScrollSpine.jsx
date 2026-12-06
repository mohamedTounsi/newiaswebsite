"use client";

import { useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useSpring,
  useTransform,
  useMotionValueEvent,
} from "framer-motion";
import { ArrowDown, ArrowUp } from "lucide-react";

const SECTIONS = [
  { id: "hero", label: "Explore", prompt: "Scroll to discover" },
  { id: "about", label: "About", prompt: "Who we are" },
  { id: "impact", label: "Impact", prompt: "In numbers" },
  { id: "team", label: "Team", prompt: "Meet the builders" },
  { id: "join", label: "Join", prompt: "Your seat awaits" },
  { id: "contact", label: "Contact", prompt: "Back to top" },
];

const TRACK_HEIGHT = 132;

/**
 * Generates a compact spur-gear SVG path matching the IAS loader style.
 */
function buildMiniGearPath(teeth) {
  const rp = 5 * teeth;
  const ro = rp + 6;
  const rr = rp - 7;
  const step = (2 * Math.PI) / teeth;
  let d = "";

  for (let i = 0; i < teeth; i++) {
    const a = i * step;
    const pts = [
      [rr, a - step * 0.3],
      [ro, a - step * 0.16],
      [ro, a + step * 0.16],
      [rr, a + step * 0.3],
    ];

    for (let k = 0; k < pts.length; k++) {
      const [radius, angle] = pts[k];
      const cmd = i === 0 && k === 0 ? "M" : "L";
      d += `${cmd}${(radius * Math.cos(angle)).toFixed(1)} ${(radius * Math.sin(angle)).toFixed(1)}`;
    }
  }

  return `${d}Z`;
}

const MINI_GEAR_PATH = buildMiniGearPath(10);

/**
 * Scroll-driven rotating gear + vertical conduit paired with a top progress bar.
 * Scrolling turns and glides the gear along the track with a motivating prompt.
 */
export default function ScrollSpine() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 28,
    restDelta: 0.001,
  });

  const gearRotate = useTransform(smoothProgress, [0, 1], [0, 720]);
  const gearTravelY = useTransform(smoothProgress, [0, 1], [0, TRACK_HEIGHT]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [percent, setPercent] = useState(0);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    setPercent(Math.round(latest * 100));

    if (typeof window === "undefined") return;
    const triggerLine = window.innerHeight * 0.42;
    let current = 0;

    for (let i = 0; i < SECTIONS.length; i++) {
      const el = document.getElementById(SECTIONS[i].id);
      if (!el) continue;
      if (el.getBoundingClientRect().top <= triggerLine) {
        current = i;
      }
    }

    if (latest > 0.96) {
      current = SECTIONS.length - 1;
    }

    setActiveIndex(current);
  });

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const isLast = activeIndex >= SECTIONS.length - 1;
  const activeSection = SECTIONS[activeIndex];
  const nextSection = !isLast ? SECTIONS[activeIndex + 1] : null;

  return (
    <>
      {/* Top glowing progress bar */}
      <motion.div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 z-50 h-[3px] origin-left pointer-events-none"
        style={{
          scaleX: smoothProgress,
          background: "linear-gradient(90deg, #238155, #34d399, #4ade80)",
          boxShadow: "0 0 12px rgba(52, 211, 153, 0.7)",
        }}
      />

      {/* Desktop Scroll-Driven Gear & Conduit */}
      <nav
        aria-label="Scroll progress gear"
        className="hidden md:flex fixed right-5 xl:right-7 bottom-8 z-40 flex-col items-end gap-3 select-none"
      >
        {/* Percentage readout */}
        <span className="font-mono text-[10px] font-bold tracking-widest text-[#238155] bg-white/90 backdrop-blur-sm px-1.5 py-0.5 border border-[#238155]/25 tabular-nums">
          {String(percent).padStart(2, "0")}%
        </span>

        {/* Vertical conduit + rolling/spinning gear + gliding prompt */}
        <div
          className="relative flex items-start justify-end pr-[13px]"
          style={{ height: TRACK_HEIGHT + 28 }}
        >
          {/* Vertical energy track */}
          <div
            aria-hidden="true"
            className="relative w-[2px] bg-[#238155]/20"
            style={{ height: TRACK_HEIGHT, marginTop: 14 }}
          >
            <motion.div
              className="w-full h-full origin-top"
              style={{
                scaleY: smoothProgress,
                background:
                  "linear-gradient(to bottom, #238155, #34d399, #4ade80)",
                boxShadow: "0 0 10px rgba(52, 211, 153, 0.8)",
              }}
            />
          </div>

          {/* Rolling gear + motivating prompt tag riding along the conduit */}
          <motion.div
            style={{ y: gearTravelY }}
            className="absolute top-0 right-0 flex items-center gap-2.5"
          >
            <button
              type="button"
              onClick={() =>
                isLast ? scrollToTop() : scrollToSection(nextSection.id)
              }
              className="flex items-center gap-1.5 px-2.5 py-1 bg-[#0f3d25]/95 hover:bg-[#238155] text-white border border-[#34d399]/50 shadow-[0_6px_20px_rgba(35,129,85,0.3)] text-[10px] uppercase tracking-[0.18em] whitespace-nowrap transition-colors"
            >
              <AnimatePresence mode="wait">
                <motion.span
                  key={activeSection.id}
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  className="font-medium"
                >
                  {activeSection.prompt}
                </motion.span>
              </AnimatePresence>
              <motion.span
                animate={{ y: isLast ? [0, -2, 0] : [0, 2, 0] }}
                transition={{
                  duration: 1.4,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                className="text-[#4ade80]"
              >
                {isLast ? <ArrowUp size={11} /> : <ArrowDown size={11} />}
              </motion.span>
            </button>

            {/* Spinning SVG Gear */}
            <button
              type="button"
              aria-label={isLast ? "Scroll back to top" : "Scroll to next section"}
              onClick={() =>
                isLast ? scrollToTop() : scrollToSection(nextSection.id)
              }
              className="relative flex items-center justify-center w-7 h-7"
            >
              <motion.svg
                viewBox="-62 -62 124 124"
                className="w-7 h-7 overflow-visible drop-shadow-[0_0_8px_rgba(52,211,153,0.55)]"
                style={{ rotate: gearRotate }}
              >
                <path
                  d={MINI_GEAR_PATH}
                  fill="#238155"
                  stroke="#081c12"
                  strokeWidth="3"
                />
                <circle r="16" fill="#081c12" />
                <circle
                  r="24"
                  fill="none"
                  stroke="#4ade80"
                  strokeWidth="2.5"
                  strokeOpacity="0.65"
                />
              </motion.svg>
            </button>
          </motion.div>
        </div>
      </nav>

      {/* Mobile Compact Floating Gear + Prompt */}
      <div className="md:hidden fixed right-4 bottom-4 z-40">
        <button
          type="button"
          onClick={() =>
            isLast ? scrollToTop() : scrollToSection(nextSection.id)
          }
          className="flex items-center gap-2 px-3 py-1.5 bg-[#0f3d25]/95 backdrop-blur-md border border-[#34d399]/45 text-white shadow-[0_6px_20px_rgba(35,129,85,0.3)]"
        >
          <motion.svg
            viewBox="-62 -62 124 124"
            className="w-4 h-4 overflow-visible"
            style={{ rotate: gearRotate }}
          >
            <path d={MINI_GEAR_PATH} fill="#34d399" />
            <circle r="15" fill="#0f3d25" />
          </motion.svg>
          <span className="font-mono text-[10px] font-bold text-[#4ade80] tabular-nums">
            {percent}%
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={activeSection.id}
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2 }}
              className="text-[10px] uppercase tracking-[0.16em] font-medium"
            >
              {isLast ? "Top" : activeSection.prompt}
            </motion.span>
          </AnimatePresence>
          <motion.span
            animate={{ y: isLast ? [0, -2, 0] : [0, 2, 0] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: "easeInOut" }}
            className="text-[#4ade80]"
          >
            {isLast ? <ArrowUp size={12} /> : <ArrowDown size={12} />}
          </motion.span>
        </button>
      </div>
    </>
  );
}
