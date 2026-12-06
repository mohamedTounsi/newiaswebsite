"use client";

import { useEffect, useRef, useState } from "react";

const MIN_DISPLAY_MS = 1800;
const MAX_WAIT_MS = 4500;
const GATE_REVEAL_DELAY_MS = 300;
const GATE_UNMOUNT_MS = 1250;

/**
 * Generates an SVG path for a spur gear with `teeth` teeth (module 10, pitch radius = 5 * teeth).
 */
function buildGearPath(teeth) {
  const rp = 5 * teeth;
  const ro = rp + 5;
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

const GEAR_TOP_TEETH = 16;
const GEAR_CORNER_TEETH = 8;
const MESH_DISTANCE = 5 * (GEAR_TOP_TEETH + GEAR_CORNER_TEETH); // 120
const TRIANGLE_OFFSET = +(MESH_DISTANCE * Math.SQRT1_2).toFixed(2); // ~84.85 (45deg arms)
const TOP_CENTER_Y = -35;
const CORNER_CENTER_Y = +(TOP_CENTER_Y + TRIANGLE_OFFSET).toFixed(2); // ~49.85
const GEAR_RATIO = GEAR_TOP_TEETH / GEAR_CORNER_TEETH; // 2
const CORNER_PHASE_DEG = 180 / GEAR_CORNER_TEETH; // 22.5deg half-tooth meshing offset

const GEAR_TOP_PATH = buildGearPath(GEAR_TOP_TEETH);
const GEAR_CORNER_PATH = buildGearPath(GEAR_CORNER_TEETH);

export default function SplashLoader({ children }) {
  const [phase, setPhase] = useState("loading"); // "loading" | "opening" | "done"
  const gearTopRef = useRef(null);
  const gearLeftRef = useRef(null);
  const gearRightRef = useRef(null);
  const barRef = useRef(null);
  const pctRef = useRef(null);

  useEffect(() => {
    const start = Date.now();
    let running = true;
    let finished = false;
    let rafId = 0;
    let finishTimer = 0;
    let openTimer = 0;
    let unmountTimer = 0;
    let angle = 0;
    let pct = 0;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const updateProgress = (value) => {
      if (barRef.current) barRef.current.style.width = `${value}%`;
      if (pctRef.current) pctRef.current.textContent = `${Math.round(value)}%`;
    };

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const spin = () => {
      if (!running) return;
      const cornerRot = CORNER_PHASE_DEG - angle * GEAR_RATIO;
      if (gearTopRef.current) {
        gearTopRef.current.setAttribute(
          "transform",
          `translate(0 ${TOP_CENTER_Y}) rotate(${angle})`
        );
      }
      if (gearLeftRef.current) {
        gearLeftRef.current.setAttribute(
          "transform",
          `translate(${-TRIANGLE_OFFSET} ${CORNER_CENTER_Y}) rotate(${cornerRot})`
        );
      }
      if (gearRightRef.current) {
        gearRightRef.current.setAttribute(
          "transform",
          `translate(${TRIANGLE_OFFSET} ${CORNER_CENTER_Y}) rotate(${cornerRot})`
        );
      }
      angle += 0.9;
      rafId = requestAnimationFrame(spin);
    };

    if (!reducedMotion) {
      rafId = requestAnimationFrame(spin);
    }

    const tick = setInterval(() => {
      pct = Math.min(pct + (90 - pct) * 0.08, 90);
      updateProgress(pct);
    }, 100);

    const triggerFinish = () => {
      if (finished) return;
      finished = true;
      clearInterval(tick);
      updateProgress(100);

      openTimer = window.setTimeout(() => {
        setPhase("opening");
        document.body.style.overflow = previousOverflow;

        unmountTimer = window.setTimeout(() => {
          running = false;
          cancelAnimationFrame(rafId);
          setPhase("done");
        }, GATE_UNMOUNT_MS);
      }, GATE_REVEAL_DELAY_MS);
    };

    const scheduleFinish = () => {
      const remaining = Math.max(0, MIN_DISPLAY_MS - (Date.now() - start));
      finishTimer = window.setTimeout(triggerFinish, remaining);
    };

    if (document.readyState === "complete") {
      scheduleFinish();
    } else {
      window.addEventListener("load", scheduleFinish, { once: true });
    }

    // Safety fallback so slow external assets never trap the gate
    const fallbackTimer = window.setTimeout(triggerFinish, MAX_WAIT_MS);

    return () => {
      running = false;
      cancelAnimationFrame(rafId);
      clearInterval(tick);
      clearTimeout(finishTimer);
      clearTimeout(openTimer);
      clearTimeout(unmountTimer);
      clearTimeout(fallbackTimer);
      window.removeEventListener("load", scheduleFinish);
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  return (
    <>
      {children}
      {phase !== "done" && (
        <div
          id="ias-loader"
          role="status"
          aria-live="polite"
          className={phase === "opening" ? "open" : undefined}
        >
          <div className="panel left" />
          <div className="panel right" />
          <div className="seam" aria-hidden="true" />
          <div className="center">
            <svg viewBox="-140 -128 280 230" aria-hidden="true">
              <g
                ref={gearLeftRef}
                transform={`translate(${-TRIANGLE_OFFSET} ${CORNER_CENTER_Y}) rotate(${CORNER_PHASE_DEG})`}
              >
                <path className="gear" d={GEAR_CORNER_PATH} />
                <circle className="hub" r="9" />
                <circle className="hub-ring" r="15" />
              </g>
              <g
                ref={gearRightRef}
                transform={`translate(${TRIANGLE_OFFSET} ${CORNER_CENTER_Y}) rotate(${CORNER_PHASE_DEG})`}
              >
                <path className="gear" d={GEAR_CORNER_PATH} />
                <circle className="hub" r="9" />
                <circle className="hub-ring" r="15" />
              </g>
              <g
                ref={gearTopRef}
                transform={`translate(0 ${TOP_CENTER_Y})`}
              >
                <path className="gear g" d={GEAR_TOP_PATH} />
                <circle className="hub" r="20" />
                <circle className="hub-ring" r="32" />
              </g>
            </svg>
            <div className="meta">
              <div className="eyebrow">ISIMS Student Branch Chapter</div>
              <div className="brand">
                IEEE <span>IAS</span>
              </div>
              <div className="sub">Industry Applications Society</div>
              <div className="bar">
                <i ref={barRef} />
              </div>
              <div className="pct" ref={pctRef}>
                0%
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
