"use client";

import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin } from "react-icons/fa";

export default function Hero() {
  const [headerHeight, setHeaderHeight] = useState(90);
  const socials = [
    {
      label: "Facebook",
      icon: FaFacebook,
      href: "https://www.facebook.com/profile.php?id=61572324778458",
    },
    {
      label: "Instagram",
      icon: FaInstagram,
      href: "https://www.instagram.com/ieee_ias_isims/",
    },
    {
      label: "LinkedIn",
      icon: FaLinkedin,
      href: "https://www.linkedin.com/company/ieee-ias-isims-sbc/",
    },
  ];

  useEffect(() => {
    const header = document.querySelector("header");
    if (!header) return;
    const observer = new ResizeObserver((entries) => {
      const entry = entries[0];
      if (entry) {
        setHeaderHeight(Math.round(entry.target.getBoundingClientRect().height));
      }
    });
    observer.observe(header);
    return () => observer.disconnect();
  }, []);

  return (
    <div id="hero" className="relative w-full overflow-hidden">
      <div
        className="relative"
        style={{ height: `calc(100vh - ${headerHeight}px)` }}
      >
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: "url('/hero-main.jpg')" }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/45 to-black/10" />

          {/* Keep your green but softer */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(8,28,18,0.68), rgba(106,170,138,0.08))",
            }}
          />
        </div>

        {/* HERO CONTENT (Headline, Subtitle, CTAs) */}
        <div className="relative z-20 h-full max-w-[1400px] mx-auto px-6 sm:px-14 lg:px-20 flex items-center pt-14 pb-20">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55 }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 bg-white/10 backdrop-blur-md border border-white/15 mb-6"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
              <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.28em] font-medium text-[#d1fae5]">
                Industry Applications Society
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.1 }}
              className="text-white leading-[1.08] tracking-tight mb-5"
              style={{
                fontSize: "clamp(2.25rem, 5.2vw, 4.25rem)",
                fontWeight: 300,
              }}
            >
              
              Built for Industry {" "}<br></br>
              <span className="block sm:inline font-semibold text-[#4ade80]">
                wired for change
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.2 }}
              className="text-sm sm:text-base text-white/85 font-light leading-relaxed max-w-xl mb-8"
            >
              Bridging academia and industry at ISIMS through hands-on technical
              workshops, global IEEE collaborations, and innovation programs.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.3 }}
              className="flex flex-wrap items-center gap-3.5"
            >
              <Link
                href="/events/"
                className="group inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#238155] hover:bg-[#1a6a48] text-white text-xs uppercase tracking-[0.22em] font-semibold transition-all duration-300 shadow-[0_10px_30px_rgba(35,129,85,0.45)] hover:shadow-[0_14px_36px_rgba(52,211,153,0.45)]"
              >
                Explore Events
                <ArrowRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/about/"
                className="inline-flex items-center gap-2 px-7 py-3.5 bg-white/10 hover:bg-white/15 backdrop-blur-md border border-white/25 hover:border-[#4ade80]/60 text-white text-xs uppercase tracking-[0.22em] font-medium transition-all duration-300"
              >
                About Us
              </Link>
            </motion.div>
          </div>
        </div>

        {/* TOP LEFT TITLE */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="absolute top-6 left-6 z-30"
        >
          <p className="text-white text-[10px] tracking-[0.35em] font-light uppercase">
            IEEE IAS ISIMS SBC
          </p>

          <div
            className="mt-2 w-10 h-[1px]"
            style={{ backgroundColor: "#6aaa8a" }}
          />
        </motion.div>

        {/* LEFT VERTICAL TEXT */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 0.8 }}
          className="hidden md:flex absolute left-6 bottom-10 z-30"
        >
          <span
            className="text-[10px] tracking-[0.4em] font-extralight uppercase"
            style={{
              color: "#6aaa8a",
              writingMode: "vertical-rl",
              transform: "rotate(180deg)",
            }}
          >
            Industry • Innovation • Power
          </span>
        </motion.div>

        {/* SOCIAL ICONS */}
        <div className="absolute z-30 flex flex-col gap-4 right-4 sm:right-6 md:right-8 top-6 md:top-[26%] md:-translate-y-1/2">
          {socials.map(({ label, icon: Icon, href }, i) => (
            <motion.a
              key={label}
              href={href}
              aria-label={`IEEE IAS ISIMS on ${label}`}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 14 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{
                duration: 0.5,
                delay: 0.5 + i * 0.1,
              }}
              whileHover={{
                scale: 1.15,
                x: -4,
              }}
              className="group flex items-center justify-center 
    w-9 h-9 sm:w-10 sm:h-10 md:w-12 md:h-12 
    rounded-full border transition-all duration-300"
              style={{
                backgroundColor: "rgba(255,255,255,0.05)",
                backdropFilter: "blur(8px)",
                borderColor: "rgba(106,170,138,0.25)",
              }}
            >
              <Icon
                className="w-4 h-4 md:w-5 md:h-5 transition-all duration-300"
                style={{ color: "#6aaa8a" }}
              />

              {/* Glow effect */}
              <div
                className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition duration-300"
                style={{
                  boxShadow: "0 0 15px rgba(106,170,138,0.4)",
                }}
              />
            </motion.a>
          ))}
        </div>

        {/* SCROLL INDICATOR */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.1, duration: 0.8 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer"
          onClick={() =>
            window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
          }
        >
          <span
            className="font-extralight uppercase"
            style={{
              fontSize: "8px",
              letterSpacing: "0.22em",
              color: "#6aaa8a",
            }}
          >
            Scroll
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.8 }}
            className="w-px h-7"
            style={{
              background: "linear-gradient(to bottom, #6aaa8a, transparent)",
            }}
          />
        </motion.div>
      </div>
    </div>
  );
}
