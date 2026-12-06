"use client";

import { useRef } from "react";
import {
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  useMotionTemplate,
} from "framer-motion";

const SPRING_CONFIG = { stiffness: 200, damping: 24, mass: 0.7 };

/**
 * Wraps a target card/element with subtle cursor-tracking skew and a bright radiant green shadow halo.
 */
export default function CursorSkewCard({
  children,
  className = "group relative",
  haloClassName = "-inset-3 blur-xl",
  maxSkewX = 1.4,
  maxSkewY = 1.2,
  hoverLift = -5,
  hoverScale = 1.015,
}) {
  const cardRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, SPRING_CONFIG);
  const smoothY = useSpring(mouseY, SPRING_CONFIG);

  const skewX = useTransform(smoothY, [-0.5, 0.5], [-maxSkewX, maxSkewX]);
  const skewY = useTransform(smoothX, [-0.5, 0.5], [-maxSkewY, maxSkewY]);

  const glowX = useTransform(smoothX, [-0.5, 0.5], [15, 85]);
  const glowY = useTransform(smoothY, [-0.5, 0.5], [15, 85]);
  const haloBackground = useMotionTemplate`radial-gradient(circle at ${glowX}% ${glowY}%, rgba(34,197,94,0.62) 0%, rgba(52,211,153,0.42) 38%, rgba(35,129,85,0.2) 65%, transparent 80%)`;

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={{
        y: hoverLift,
        scale: hoverScale,
        transition: { type: "spring", stiffness: 280, damping: 20 },
      }}
      style={{ skewX, skewY }}
      className={className}
    >
      {/* Cursor-following green radiant shadow halo */}
      <motion.div
        aria-hidden
        className={`pointer-events-none absolute opacity-0 group-hover:opacity-100 transition-opacity duration-500 ${haloClassName}`}
        style={{ background: haloBackground }}
      />
      {children}
    </motion.div>
  );
}
