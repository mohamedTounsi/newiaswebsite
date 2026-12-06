"use client";

import React from "react";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import PageBanner from "../components/PageBanner";
import { Info, Cpu, Network, FlaskConical, Target, Eye, ShieldCheck } from "lucide-react";
import { motion } from "framer-motion";
import Image from "next/image";
import CursorSkewCard from "../components/CursorSkewCard";

const offerings = [
  {
    icon: Cpu,
    label: "Technical Workshops",
    desc: "Hands-on sessions and real-world engineering exposure.",
  },
  {
    icon: Network,
    label: "Industry Network",
    desc: "Bridges to professionals, companies, and IEEE global collaborations.",
  },
  {
    icon: FlaskConical,
    label: "Innovation Programs",
    desc: "Competitions, conferences, and research that push boundaries.",
  },
];

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1], delay },
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      
      <PageBanner 
        title="ABOUT US" 
        description="Pioneering industrial innovation and fostering technical excellence since our inception." 
        Icon={Info} 
      />

      {/* ── SECTION 1: WHO WE ARE ── */}
      <section className="relative py-24 overflow-hidden bg-white border-b border-[#238155]/10">
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
            
            <div className="flex-1 order-2 lg:order-1">
              <motion.div {...fadeUp(0)} className="flex items-center gap-4 mb-10">
                <div className="w-8 h-[2px] bg-[#238155]" />
                <span className="text-[10px] md:text-xs tracking-[0.4em] font-bold text-[#238155] uppercase">
                  Discovery
                </span>
                <div className="flex-1 h-[1px] bg-[#238155]/10" />
              </motion.div>
              
              <motion.h2 
                {...fadeUp(0.1)}
                className="mb-8 leading-[1.1]"
                style={{
                  fontSize: "clamp(2.2rem, 4.5vw, 3.6rem)",
                  fontWeight: 300,
                  color: "#0f3d25",
                  letterSpacing: "-0.025em",
                }}
              >
                Who Are <span style={{ fontWeight: 700, color: "#238155" }}>We?</span>
              </motion.h2>
              
              <motion.p 
                {...fadeUp(0.2)}
                className="text-sm md:text-base text-[#4a7a60] font-normal leading-[1.8] mb-12 max-w-2xl"
              >
                Our IEEE IAS ISIMS chapter is committed to upholding the principles of industry and technology — providing members with an enriching journey through workshops, conferences, competitions, and global collaborations. We equip future leaders with the skills and connections they need to excel.
              </motion.p>

              <div className="grid sm:grid-cols-3 gap-6">
                {offerings.map((item, i) => (
                  <motion.div
                    key={i}
                    {...fadeUp(0.3 + i * 0.1)}
                    className="h-full"
                  >
                    <CursorSkewCard
                      className="group relative h-full"
                      haloClassName="-inset-3 blur-xl"
                    >
                      <div className="relative z-10 h-full p-5 md:p-8 bg-white border border-[#238155]/15 group-hover:border-[#22c55e]/60 group-hover:shadow-[0_16px_42px_-6px_rgba(34,197,94,0.48),0_0_32px_rgba(52,211,153,0.38),0_4px_14px_rgba(35,129,85,0.2)] transition-all duration-300 flex items-center md:block">
                        <div className="flex-shrink-0 w-12 h-12 bg-[#238155]/8 border border-[#238155]/15 flex items-center justify-center mr-4 md:mr-0 md:mb-6 group-hover:bg-[#238155]/15 group-hover:scale-110 transition-all duration-300 text-[#238155]">
                          <item.icon size={20} strokeWidth={1.5} />
                        </div>
                        <div>
                          <h3 className="text-[10px] uppercase tracking-widest font-bold text-[#0f3d25] mb-1 md:mb-2">{item.label}</h3>
                          <p className="text-xs text-[#4a7a60] font-normal leading-relaxed">{item.desc}</p>
                        </div>
                      </div>
                    </CursorSkewCard>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div 
              {...fadeUp(0.4)}
              className="lg:w-2/5 order-1 lg:order-2 w-full flex justify-center"
            >
              <CursorSkewCard
                className="group relative w-full max-w-[450px]"
                haloClassName="-inset-5 blur-2xl"
              >
                <div className="relative z-10 aspect-square bg-[#f8faf9] flex items-center justify-center overflow-hidden border border-[#238155]/15 group-hover:border-[#22c55e]/60 p-8 shadow-xl group-hover:shadow-[0_22px_65px_-8px_rgba(34,197,94,0.55),0_0_48px_rgba(52,211,153,0.42)] transition-all duration-500">
                  <div className="absolute inset-0 bg-[#238155]/5 opacity-40 group-hover:opacity-80 transition-opacity duration-500" />
                  <Image 
                    src="/logoiasjdid.png" 
                    alt="IEEE IAS Logo" 
                    width={400} 
                    height={400} 
                    className="object-contain relative z-10 w-full h-auto group-hover:scale-105 transition-all duration-700 group-hover:drop-shadow-[0_12px_36px_rgba(34,197,94,0.55)]" 
                  />
                </div>
              </CursorSkewCard>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: VALUES (With bg.webp) ── */}
      <section className="relative py-24 overflow-hidden border-b border-[#238155]/10">
        
        {/* BACKGROUND IMAGE (bg.webp) */}
        <div className="absolute inset-0 z-0">
          <Image 
            src="/bg.webp" 
            alt="Background"
            fill
            sizes="100vw"
            className="object-cover opacity-15 grayscale"
            priority
          />
          {/* Overlay to ensure it stays light and readable */}
          <div className="absolute inset-0 bg-white/80" />
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center md:items-end gap-6 mb-16">
            <div className="max-w-xl text-center md:text-left w-full md:w-auto">
              <motion.div {...fadeUp(0)} className="flex items-center justify-center md:justify-start gap-4 mb-6">
                <div className="w-8 h-[2px] bg-[#238155] hidden md:block" />
                <span className="text-[10px] uppercase tracking-[0.5em] text-[#238155] font-bold">Our Values</span>
                <div className="w-8 h-[2px] bg-[#238155] md:hidden" />
              </motion.div>
              <motion.h2
                {...fadeUp(0.1)}
                className="leading-[1.1]"
                style={{
                  fontSize: "clamp(2rem, 4vw, 3.2rem)",
                  fontWeight: 300,
                  color: "#0f3d25",
                  letterSpacing: "-0.025em",
                }}
              >
                Strategic <span style={{ fontWeight: 700, color: "#238155" }}>Foundation</span>
              </motion.h2>
            </div>
            <div className="h-[2px] flex-1 bg-[#238155]/20 hidden md:block" />
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              { title: "MISSION", desc: "Upholding industry principles and bridging excellence.", icon: Target },
              { title: "VISION", desc: "Leading the industrial transition in technology.", icon: Eye },
              { title: "ETHICS", desc: "Operating with transparency and moral integrity.", icon: ShieldCheck },
            ].map((v, i) => (
              <motion.div
                key={i}
                {...fadeUp(i * 0.1)}
                className="group flex flex-row md:flex-col items-center md:items-start gap-6 bg-white border border-[#238155]/15 hover:border-[#238155]/45 p-6 md:p-10 hover:-translate-y-1 transition-all duration-300 shadow-[0_8px_30px_rgba(35,129,85,0.08)] hover:shadow-[0_16px_40px_rgba(35,129,85,0.16)] relative"
              >
                <div className="flex-shrink-0 w-16 h-16 bg-[#238155]/8 border border-[#238155]/15 flex items-center justify-center text-[#238155] group-hover:bg-[#238155] group-hover:text-white transition-all duration-500">
                  <v.icon size={28} strokeWidth={1.5} />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-sm md:text-lg font-black text-[#0f3d25] tracking-[0.2em] uppercase mb-1 md:mb-3">{v.title}</h3>
                  <p className="text-xs text-[#4a7a60] font-normal leading-relaxed">{v.desc}</p>
                </div>

                {/* Decorative Line on desktop */}
                <div className="hidden md:block w-12 h-[2px] bg-[#238155]/50 mt-4 group-hover:w-full transition-all duration-500" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
