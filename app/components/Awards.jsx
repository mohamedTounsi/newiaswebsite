"use client";
import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Image from "next/image";
import { supabase } from "@/lib/supabase";
import { Trophy, X, Sparkles, ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";

function AwardModal({ award, awards, onClose, onSelectAward }) {
  const currentIndex = awards ? awards.findIndex((a) => a.id === award.id) : -1;

  const handlePrev = useCallback(() => {
    if (!awards || awards.length <= 1 || !onSelectAward) return;
    const newIdx = currentIndex <= 0 ? awards.length - 1 : currentIndex - 1;
    onSelectAward(awards[newIdx]);
  }, [awards, currentIndex, onSelectAward]);

  const handleNext = useCallback(() => {
    if (!awards || awards.length <= 1 || !onSelectAward) return;
    const newIdx = currentIndex >= awards.length - 1 ? 0 : currentIndex + 1;
    onSelectAward(awards[newIdx]);
  }, [awards, currentIndex, onSelectAward]);

  useEffect(() => {
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "ArrowRight") handleNext();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, handlePrev, handleNext]);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[9999] bg-gray-900/75 backdrop-blur-sm flex items-center justify-center p-3 sm:p-4 md:p-6"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.95, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.95, opacity: 0, y: 20 }}
        transition={{ type: "spring", damping: 25, stiffness: 300 }}
        className="relative w-full max-w-5xl bg-white overflow-hidden shadow-2xl my-auto border border-gray-100 max-h-[92vh] flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-30 w-9 h-9 sm:w-10 sm:h-10 bg-black/70 hover:bg-[#238155] text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm hover:scale-105"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </button>

        {/* Media Section (Left side on PC, Top on Mobile) - Uncropped Real Format with White/Blurry Background */}
        <div className="relative w-full md:w-3/5 bg-slate-100/90 flex items-center justify-center p-3 sm:p-6 md:p-8 min-h-[220px] max-h-[48vh] md:max-h-[85vh] md:min-h-[500px] overflow-hidden flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-100">
          {/* Ambient Blurred Background from the award itself */}
          {award.image_url && (
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-2xl opacity-40 scale-125 pointer-events-none"
              style={{ backgroundImage: `url(${award.image_url})` }}
            />
          )}
          {/* Frosted white overlay */}
          <div className="absolute inset-0 bg-white/75 backdrop-blur-md pointer-events-none" />

          {/* Real Uncropped Image in its natural aspect ratio */}
          <img
            src={award.image_url || "/placeholder-award.jpg"}
            alt={award.title}
            className="relative z-10 w-auto h-auto max-w-full max-h-[44vh] md:max-h-[75vh] object-contain mx-auto shadow-2xl rounded-sm border border-black/5"
          />

          {/* Modal Slider Controls (Next / Prev Award) - Centered vertically on the image */}
          {awards && awards.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="Previous award"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/80 hover:bg-[#238155] text-gray-800 hover:text-white rounded-full flex items-center justify-center backdrop-blur-md border border-gray-200/80 transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next award"
                className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/80 hover:bg-[#238155] text-gray-800 hover:text-white rounded-full flex items-center justify-center backdrop-blur-md border border-gray-200/80 transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                <ChevronRight size={18} />
              </button>
            </>
          )}
        </div>

        {/* Details Section (Right side beside image on PC, below on Mobile) */}
        <div className="w-full md:w-2/5 p-5 sm:p-8 md:p-10 bg-white overflow-y-auto max-h-[44vh] md:max-h-[85vh] flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4 sm:mb-6 pr-10">
              <span className="bg-[#238155] text-white px-2.5 py-1 text-[9px] sm:text-[10px] font-black tracking-widest uppercase italic flex items-center gap-1.5">
                <Trophy size={11} /> HONORS & RECOGNITION {awards && awards.length > 1 && `(${currentIndex + 1}/${awards.length})`}
              </span>
              <div className="flex items-center gap-2 text-[#238155] text-[9px] sm:text-[10px] font-black tracking-[0.3em] uppercase">
                <Sparkles size={13} /> Official Honor
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight uppercase tracking-tighter italic">
              {award.title}
            </h2>

            <div className="flex items-center gap-2 text-gray-400 text-xs font-bold uppercase tracking-widest mb-6 pb-4 sm:pb-6 border-b border-gray-100">
              <span className="text-[#238155] flex items-center gap-1.5 font-black">
                <span className="w-2 h-2 rounded-full bg-[#238155] animate-pulse" />
                IEEE IAS ISIMS SB CHAPTER
              </span>
            </div>

            <div className="space-y-3 mb-8">
              <span className="text-[9px] sm:text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase block">
                Description
              </span>
              <p className="text-gray-600 text-xs sm:text-sm md:text-base leading-relaxed font-light whitespace-pre-line">
                {award.description || "No description provided."}
              </p>
            </div>
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-[9px] sm:text-[10px] font-black text-gray-400 tracking-widest uppercase mt-auto">
            <span>IEEE IAS ISIMS</span>
            <span className="text-[#238155] flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#238155]" />
              Chapter Recognition
            </span>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function AwardCard({ award, index, onClick }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: Math.min(index * 0.05, 0.3),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group relative w-full h-full cursor-pointer"
      onClick={() => onClick(award)}
    >
      <div
        className="relative overflow-hidden transition-all duration-300 h-full flex flex-col group-hover:shadow-[0_20px_40px_rgba(0,0,0,0.06)] bg-white border border-[#238155]/15 hover:border-[#238155]/45"
      >
        <div
          className="absolute top-0 left-0 right-0 h-[3px] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-500 z-10"
          style={{ background: "linear-gradient(90deg, #238155, #3ecf8e)" }}
        />

        <div className="relative aspect-[4/3] sm:aspect-[4/5] overflow-hidden bg-slate-100/90 flex items-center justify-center flex-shrink-0 border-b border-[#238155]/10">
          {/* Ambient Soft Blurred Background from the award itself on white/light */}
          {award.image_url && (
            <div
              className="absolute inset-0 bg-cover bg-center filter blur-xl opacity-40 scale-125 pointer-events-none"
              style={{ backgroundImage: `url(${award.image_url})` }}
            />
          )}
          {/* Frosted white overlay */}
          <div className="absolute inset-0 bg-white/70 backdrop-blur-sm pointer-events-none" />

          {/* Real Format Uncropped Image */}
          <div className="relative w-full h-full p-2.5 sm:p-3 flex items-center justify-center z-10">
            <Image
              src={award.image_url || "/placeholder-award.jpg"}
              alt={award.title}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-contain p-2 drop-shadow-md transition-transform duration-700 group-hover:scale-105"
            />
          </div>

          <div
            className="absolute inset-0 z-20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3 sm:p-4 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(15,61,37,0.7) 0%, transparent 55%)",
            }}
          >
            <span className="text-[9px] sm:text-[10px] font-black tracking-widest uppercase text-white bg-[#238155] px-2.5 py-1 flex items-center gap-1.5 shadow-md">
              View Award <ArrowUpRight size={12} />
            </span>
          </div>
        </div>

        <div className="p-4 sm:p-5 flex-grow flex flex-col border-t border-[#238155]/10">
          <div className="flex items-center gap-2 mb-2 sm:mb-3">
            <Trophy size={13} className="text-[#238155]" />
            <p className="text-[9px] sm:text-[10px] uppercase tracking-[0.25em] font-bold text-[#6aaa8a]">
              Honors & Recognition
            </p>
          </div>
          <h3 className="text-base sm:text-[17px] leading-snug mb-2 sm:mb-3 uppercase tracking-tighter text-[#0f3d25] font-black group-hover:text-[#238155] transition-colors line-clamp-2">
            {award.title}
          </h3>
          <p className="text-xs sm:text-sm text-gray-500 line-clamp-3 mb-2 font-light leading-relaxed">
            {award.description}
          </p>

          <div className="mt-auto pt-3 sm:pt-4 flex items-center justify-between">
            <span className="text-[9px] sm:text-[10px] font-bold text-[#238155] tracking-widest uppercase group-hover:underline flex items-center gap-1">
              Read Details &rarr;
            </span>
            <div className="w-1.5 h-1.5 rounded-full bg-[#238155]" />
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Awards({ hideHeader = false }) {
  const [awards, setAwards] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedAward, setSelectedAward] = useState(null);

  // Fetch awards
  useEffect(() => {
    let isMounted = true;
    const fetchAwards = async () => {
      const { data } = await supabase
        .from("awards")
        .select("*")
        .order("created_at", { ascending: false });

      if (isMounted) {
        setAwards(data || []);
        setLoading(false);
      }
    };

    fetchAwards();
    return () => {
      isMounted = false;
    };
  }, []);

  if (loading) {
    return (
      <div className="min-h-[40vh] flex items-center justify-center py-20">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#238155]"></div>
      </div>
    );
  }

  return (
    <section
      id="awards"
      className={`relative w-full overflow-hidden ${hideHeader ? "py-8 sm:py-16" : "py-16 sm:py-24"}`}
      style={{
        background: "linear-gradient(160deg, #ffffff 0%, #f4faf7 100%)",
      }}
    >
      <div className="pointer-events-none absolute inset-0" aria-hidden>
        <div
          className="absolute top-0 right-0 w-[600px] h-[600px] -translate-y-1/4 translate-x-1/4 opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(35,129,85,0.08) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute bottom-0 left-0 w-[500px] h-[500px] translate-y-1/4 -translate-x-1/4 opacity-60"
          style={{
            background:
              "radial-gradient(circle, rgba(35,129,85,0.06) 0%, transparent 65%)",
          }}
        />
        <div
          className="absolute inset-0 opacity-[0.05]"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, #238155 0px, #238155 1px, transparent 1px, transparent 40px)",
          }}
        />
      </div>

      <div className="relative max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-16">
        {/* Header (conditionally rendered if not on page with PageBanner) */}
        {!hideHeader && (
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-10 sm:mb-14">
            <div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="flex items-center gap-3 mb-3"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-[#238155]" />
                <span className="text-[10px] uppercase tracking-[0.4em] font-medium text-[#238155]">
                  Honors & Achievements
                </span>
                <div className="flex-1 h-px max-w-[60px] bg-[#238155]/20" />
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.06 }}
                className="text-3xl sm:text-5xl font-light text-[#0f3d25] tracking-tight"
              >
                Our <span className="font-bold text-[#238155]">Awards</span>
              </motion.h2>
            </div>
          </div>
        )}

        {/* Awards Responsive Grid (Zero Hydration Mismatch, No Overflow) */}
        <AnimatePresence mode="wait">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            {awards.length === 0 ? (
              <div className="text-center py-16 sm:py-20 bg-white border border-dashed border-gray-200">
                <Trophy size={40} className="mx-auto text-gray-300 mb-3" />
                <p className="text-gray-500 font-light tracking-wider uppercase text-xs sm:text-sm">
                  No awards to display yet
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6 lg:gap-8">
                {awards.map((award, i) => (
                  <AwardCard
                    key={award.id}
                    award={award}
                    index={i}
                    onClick={setSelectedAward}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Award Details Modal with Next/Prev Slider Navigation */}
        <AnimatePresence>
          {selectedAward && (
            <AwardModal
              award={selectedAward}
              awards={awards}
              onClose={() => setSelectedAward(null)}
              onSelectAward={setSelectedAward}
            />
          )}
        </AnimatePresence>

        {/* Bottom rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2 }}
          className="mt-12 sm:mt-16 h-px origin-left bg-gradient-to-r from-[#238155] to-[#238155]/10"
        />
      </div>
    </section>
  );
}
