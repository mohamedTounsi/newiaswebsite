"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Calendar, MapPin, Users, Mic, Code,
  Globe, Trophy, Coffee, ArrowUpRight, ExternalLink,
  Play, Heart, X, Sparkles, Eye, Share2, History, Lightbulb,
  ChevronLeft, ChevronRight
} from "lucide-react";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";
import { supabase } from "@/lib/supabase";

// Helper: Get Icon based on category
const getEventIcon = (type) => {
  switch (type?.toLowerCase()) {
    case "conference": return <Globe className="w-3 h-3 sm:w-4 sm:h-4" />;
    case "workshop": return <Mic className="w-3 h-3 sm:w-4 sm:h-4" />;
    case "bootcamp": return <Code className="w-3 h-3 sm:w-4 sm:h-4" />;
    case "competition": return <Trophy className="w-3 h-3 sm:w-4 sm:h-4" />;
    case "hackathon": return <Coffee className="w-3 h-3 sm:w-4 sm:h-4" />;
    case "ideathon": return <Lightbulb className="w-3 h-3 sm:w-4 sm:h-4" />;
    case "anniversary": return <Sparkles className="w-3 h-3 sm:w-4 sm:h-4" />;
    case "celebration": return <Heart className="w-3 h-3 sm:w-4 sm:h-4" />;
    default: return <Calendar className="w-3 h-3 sm:w-4 sm:h-4" />;
  }
};

const formatDate = (dateStr) => {
  const d = new Date(dateStr);
  return isNaN(d) ? dateStr : d.toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric" });
};

// ── HERO FEATURED SLIDER ──

function HeroFeaturedSlider({ events, onOpenModal }) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);

  if (!events || events.length === 0) return null;

  const currentEvent = events[currentIndex] || events[0];

  const handlePrev = (e) => {
    e.stopPropagation();
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? events.length - 1 : prev - 1));
  };

  const handleNext = (e) => {
    e.stopPropagation();
    setDirection(1);
    setCurrentIndex((prev) => (prev === events.length - 1 ? 0 : prev + 1));
  };

  const slideVariants = {
    enter: (dir) => ({
      opacity: 0,
      x: dir > 0 ? 100 : -100,
    }),
    center: {
      opacity: 1,
      x: 0,
    },
    exit: (dir) => ({
      opacity: 0,
      x: dir > 0 ? -100 : 100,
    }),
  };

  return (
    <div
      className="relative w-full h-[65vh] min-h-[500px] sm:h-screen sm:max-h-[800px] sm:min-h-[580px] group cursor-pointer overflow-hidden bg-black"
      onClick={() => onOpenModal(currentEvent)}
    >
      <AnimatePresence custom={direction} mode="wait">
        <motion.div
          key={currentEvent.id || currentIndex}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="absolute inset-0"
        >
          <img
            src={currentEvent.image}
            alt={currentEvent.title}
            className="w-full h-full object-cover transition-transform duration-[10s] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-black/30" />
        </motion.div>
      </AnimatePresence>

      {/* Top Left: Attendees Badge */}
      <div className="absolute top-4 left-4 sm:top-8 sm:left-8 z-20 flex gap-2 sm:gap-4">
        <div className="bg-black/60 backdrop-blur-md px-3 py-1.5 sm:px-4 sm:py-2 border border-white/10">
          <div className="text-white/60 text-[8px] sm:text-[10px] tracking-wider font-bold uppercase">Attendees</div>
          <div className="text-white text-base sm:text-xl font-black">{currentEvent.attendees || "0"}+</div>
        </div>
      </div>

      {/* Top Right: Actions & Logo */}
      <div className="absolute top-4 right-4 sm:top-8 sm:right-8 z-20 flex items-center gap-2 sm:gap-4">
        {currentEvent.website_url && (
          <a
            href={currentEvent.website_url}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1.5 sm:gap-2 bg-black/60 hover:bg-[#238155] text-white px-3 py-1.5 sm:px-4 sm:py-2 transition-all backdrop-blur-md border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <span className="text-[9px] sm:text-[10px] font-black tracking-widest uppercase">Official Site</span>
            <ExternalLink size={12} className="sm:w-3.5 sm:h-3.5" />
          </a>
        )}
        {currentEvent.featured_icon_url && (
          <div className="w-10 h-10 sm:w-16 sm:h-16 md:w-20 md:h-20 flex items-center justify-center drop-shadow-2xl">
            <img
              src={currentEvent.featured_icon_url}
              alt={`${currentEvent.title} Icon`}
              className="w-full h-full object-contain drop-shadow-lg"
            />
          </div>
        )}
      </div>

      {/* Slider Controls (Prev / Next Buttons) - Positioned in the upper visual photo area on mobile */}
      {events.length > 1 && (
        <>
          <button
            onClick={handlePrev}
            aria-label="Previous event"
            className="absolute left-3 sm:left-6 top-[28%] sm:top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 bg-black/60 hover:bg-[#238155] text-white rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
          >
            <ChevronLeft size={18} className="sm:w-6 sm:h-6" />
          </button>

          <button
            onClick={handleNext}
            aria-label="Next event"
            className="absolute right-3 sm:right-6 top-[28%] sm:top-1/2 -translate-y-1/2 z-20 w-9 h-9 sm:w-12 sm:h-12 bg-black/60 hover:bg-[#238155] text-white rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg"
          >
            <ChevronRight size={18} className="sm:w-6 sm:h-6" />
          </button>

          {/* Dots Indicator */}
          <div className="absolute bottom-3 sm:bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 bg-black/40 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10">
            {events.map((_, idx) => (
              <button
                key={idx}
                onClick={(e) => {
                  e.stopPropagation();
                  setDirection(idx > currentIndex ? 1 : -1);
                  setCurrentIndex(idx);
                }}
                className={`transition-all duration-300 rounded-full ${
                  idx === currentIndex
                    ? "w-6 h-1.5 sm:h-2 bg-[#238155]"
                    : "w-1.5 sm:w-2 h-1.5 sm:h-2 bg-white/40 hover:bg-white/80"
                }`}
                aria-label={`Go to event slide ${idx + 1}`}
              />
            ))}
          </div>
        </>
      )}

      {/* Bottom Content Info */}
      <div className="absolute bottom-6 sm:bottom-10 left-0 right-0 p-4 sm:p-10 md:p-16 z-10">
        <div className="max-w-5xl">
          <div className="flex items-center gap-2 sm:gap-3 mb-2 sm:mb-4">
            <span className="bg-[#238155] text-white px-2.5 py-1 text-[8px] sm:text-[10px] font-black tracking-widest uppercase italic">
              FEATURED EVENT {events.length > 1 && `(${currentIndex + 1}/${events.length})`}
            </span>
            <span className="text-white/80 text-[10px] sm:text-xs tracking-wider flex items-center gap-1">
              {getEventIcon(currentEvent.category)} {currentEvent.category}
            </span>
          </div>

          <h1 className="text-2xl sm:text-5xl md:text-7xl lg:text-8xl font-black text-white leading-tight sm:leading-none tracking-tighter mb-2 sm:mb-4 uppercase italic">
            {currentEvent.title}
          </h1>

          <p className="text-white/80 text-xs sm:text-base md:text-lg max-w-2xl mb-4 sm:mb-6 leading-relaxed line-clamp-2 sm:line-clamp-3 font-light">
            {currentEvent.description}
          </p>

          <div className="flex flex-wrap items-center gap-3 sm:gap-6 text-white/70 text-xs sm:text-sm font-bold uppercase tracking-wider">
            <span className="flex items-center gap-1.5 sm:gap-2">
              <MapPin size={14} className="text-[#238155] sm:w-4 sm:h-4" />
              {currentEvent.location}
            </span>
            <span className="flex items-center gap-1.5 sm:gap-2">
              <Calendar size={14} className="text-[#238155] sm:w-4 sm:h-4" />
              {formatDate(currentEvent.date)}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ── MASSIVE EVENT CARD ──

function MassiveEventCard({ event, index, onClick, isEven }) {
  const hasSubEvents = event.sub_events?.length > 0;
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`group cursor-pointer w-full mb-8 sm:mb-12 flex flex-col ${
        isEven ? "lg:flex-row-reverse" : "lg:flex-row"
      } relative bg-white border border-slate-100 hover:border-[#238155]/30 transition-all duration-700 shadow-[0_1px_3px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_40px_rgba(0,0,0,0.04)]`}
      onClick={() => onClick(event)}
    >
      {/* Industrial Accents */}
      <div className="absolute top-0 right-0 w-8 h-8 sm:w-16 sm:h-16 border-t border-r border-slate-100 group-hover:border-[#238155]/40 transition-colors pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-8 h-8 sm:w-16 sm:h-16 border-b border-l border-slate-100 group-hover:border-[#238155]/40 transition-colors pointer-events-none" />

      <div className="lg:w-3/5 aspect-video sm:min-h-[280px] overflow-hidden relative bg-slate-100/90 flex items-center justify-center border-b lg:border-b-0 lg:border-r border-slate-100">
        {/* Ambient Soft Blurred Background */}
        {event.image && (
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-xl opacity-40 scale-125 pointer-events-none"
            style={{ backgroundImage: `url(${event.image})` }}
          />
        )}
        {/* Frosted white overlay */}
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm pointer-events-none" />

        {/* Real size uncropped image */}
        <img
          src={event.image}
          alt={event.title}
          className="relative z-10 w-auto h-auto max-w-full max-h-full object-contain p-2 sm:p-4 transition-transform duration-700 group-hover:scale-105 drop-shadow-md"
        />

        {/* Floating Category Label */}
        <div className="absolute top-3 left-3 sm:top-6 sm:left-6 z-20 flex flex-col gap-1.5 sm:gap-2">
          <div className="bg-black text-white px-2.5 py-1.5 sm:px-4 sm:py-2 text-[8px] sm:text-[10px] font-black tracking-[0.2em] sm:tracking-[0.3em] uppercase italic flex items-center gap-1.5 sm:gap-2 border border-white/20 backdrop-blur-md shadow-sm">
            {getEventIcon(event.category)} {event.category}
          </div>
          {hasSubEvents && (
            <div className="bg-[#238155] text-white px-2 sm:px-3 py-1 sm:py-1.5 text-[7px] sm:text-[8px] font-black tracking-[0.2em] uppercase flex items-center gap-1.5 border border-white/10 shadow-sm">
              <History size={10} /> {event.sub_events.length} ARCHIVED SESSIONS
            </div>
          )}
        </div>

        {/* Date Overlay */}
        <div className="absolute bottom-0 right-0 z-20 bg-white/90 backdrop-blur-md px-3 py-2 sm:px-6 sm:py-4 border-l border-t border-slate-200/60 shadow-sm">
          <span className="text-[8px] sm:text-[10px] font-black text-slate-400 tracking-[0.2em] sm:tracking-[0.3em] uppercase block mb-0.5">
            RECORDED DATE
          </span>
          <span className="text-xs sm:text-sm font-black text-slate-900 uppercase tracking-tighter italic">
            {formatDate(event.date)}
          </span>
        </div>
      </div>

      <div className="lg:w-2/5 p-5 sm:p-8 lg:p-12 flex flex-col justify-between relative">
        {/* Decorative Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.03] pointer-events-none"
          style={{
            backgroundImage: "radial-gradient(#000 1px, transparent 0)",
            backgroundSize: "20px 20px",
          }}
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3 sm:gap-4 mb-4 sm:mb-8">
            <span className="text-[9px] sm:text-[10px] font-black text-[#238155] tracking-widest bg-[#238155]/5 px-2 py-1">
              ID: ARCH-0{index + 1}
            </span>
            <div className="h-px flex-1 bg-slate-100" />
          </div>

          <h3 className="text-xl sm:text-3xl lg:text-4xl font-black text-slate-900 leading-tight sm:leading-none uppercase tracking-tighter mb-3 sm:mb-6 group-hover:text-[#238155] transition-colors italic">
            {event.title}
          </h3>

          <p className="text-slate-500 text-xs sm:text-sm leading-relaxed mb-6 sm:mb-10 font-light line-clamp-3">
            {event.description}
          </p>

          <div className="grid grid-cols-2 gap-3 sm:gap-6 mb-6 sm:mb-10">
            <div className="border-l-2 border-slate-100 pl-3 sm:pl-4 py-1">
              <p className="text-[7px] sm:text-[8px] font-black text-slate-300 tracking-widest uppercase mb-0.5">
                Deployment
              </p>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-700 uppercase">
                {event.location}
              </p>
            </div>
            <div className="border-l-2 border-slate-100 pl-3 sm:pl-4 py-1">
              <p className="text-[7px] sm:text-[8px] font-black text-slate-300 tracking-widest uppercase mb-0.5">
                Impact
              </p>
              <p className="text-[9px] sm:text-[10px] font-bold text-slate-700 uppercase">
                {event.attendees || "0"} Units
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between pt-4 sm:pt-8 border-t border-slate-100">
          <div className="flex items-center gap-1.5 sm:gap-2 group/link text-[9px] sm:text-[10px] font-black text-[#238155] tracking-[0.2em] sm:tracking-[0.3em] uppercase cursor-pointer">
            EXPAND DATA{" "}
            <ArrowUpRight
              size={14}
              className="group-hover/link:translate-x-1 group-hover/link:-translate-y-1 transition-transform sm:w-4 sm:h-4"
            />
          </div>
          <Share2 size={14} className="text-slate-300 hover:text-[#238155] transition-colors" />
        </div>
      </div>
    </motion.div>
  );
}

// ── COMPACT EVENT CARD ──

function CompactEventCard({ event, onClick }) {
  const hasSubEvents = event.sub_events?.length > 0;
  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="group cursor-pointer bg-white border border-slate-100 overflow-hidden relative shadow-sm hover:shadow-xl transition-all duration-500"
      onClick={() => onClick(event)}
    >
      {/* Corner Accent */}
      <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-slate-200 group-hover:border-[#238155] transition-colors z-20" />

      <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100/90 flex items-center justify-center border-b border-slate-100">
        {/* Ambient Blurred Background */}
        {event.image && (
          <div
            className="absolute inset-0 bg-cover bg-center filter blur-lg opacity-40 scale-125 pointer-events-none"
            style={{ backgroundImage: `url(${event.image})` }}
          />
        )}
        {/* Frosted white overlay */}
        <div className="absolute inset-0 bg-white/70 backdrop-blur-sm pointer-events-none" />

        {/* Real size uncropped image */}
        <img
          src={event.image}
          alt={event.title}
          className="relative z-10 w-auto h-auto max-w-full max-h-full object-contain p-2 transition-transform duration-700 group-hover:scale-105 drop-shadow-md"
        />

        <div className="absolute top-3 left-3 flex flex-col gap-1 z-20">
          <span className="bg-[#238155] text-white text-[7px] font-black tracking-widest px-2 py-1 uppercase flex items-center gap-1 w-fit shadow-sm">
            {getEventIcon(event.category)} {event.category}
          </span>
        </div>

        <div
          className="absolute inset-0 z-10 pointer-events-none"
          style={{
            background:
              "linear-gradient(to top, rgba(15,61,37,0.7) 0%, transparent 60%)",
          }}
        />

        <div className="absolute bottom-3 left-3 right-3 z-20">
          {hasSubEvents && (
            <div className="text-[6px] font-black text-[#238155] tracking-[0.3em] uppercase mb-1 flex items-center gap-1 bg-white/90 px-1.5 py-0.5 w-fit rounded-sm">
              <div className="w-1 h-1 bg-[#238155] rounded-full animate-pulse" />
              {event.sub_events.length} ARCHIVED SESSIONS
            </div>
          )}
          <h4 className="text-xs sm:text-sm font-black text-white leading-tight uppercase tracking-tight group-hover:text-[#3ecf8e] transition-colors italic line-clamp-2 drop-shadow">
            {event.title}
          </h4>
        </div>
      </div>

      <div className="p-3 sm:p-5 flex items-center justify-between bg-white border-t border-slate-50">
        <div className="flex flex-col">
          <span className="text-[7px] sm:text-[8px] font-black text-slate-300 uppercase tracking-widest mb-0.5">
            Deployment
          </span>
          <span className="text-[8px] sm:text-[9px] font-bold text-slate-900 uppercase tracking-tight">
            {formatDate(event.date)}
          </span>
        </div>
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full border border-slate-100 flex items-center justify-center group-hover:bg-[#238155] group-hover:border-[#238155] transition-all duration-500">
          <ArrowUpRight size={13} className="text-slate-300 group-hover:text-white transition-colors" />
        </div>
      </div>
    </motion.div>
  );
}

// ── EVENT MODAL WITH SLIDER ARROWS ──

function EventModal({ event, events, onClose, onSelectEvent }) {
  const [showVideo, setShowVideo] = useState(false);

  const currentIndex = events ? events.findIndex((e) => e.id === event.id) : -1;

  const handlePrev = useCallback(() => {
    if (!events || events.length <= 1 || !onSelectEvent) return;
    setShowVideo(false);
    const newIdx = currentIndex <= 0 ? events.length - 1 : currentIndex - 1;
    onSelectEvent(events[newIdx]);
  }, [events, currentIndex, onSelectEvent]);

  const handleNext = useCallback(() => {
    if (!events || events.length <= 1 || !onSelectEvent) return;
    setShowVideo(false);
    const newIdx = currentIndex >= events.length - 1 ? 0 : currentIndex + 1;
    onSelectEvent(events[newIdx]);
  }, [events, currentIndex, onSelectEvent]);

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

  const videoUrl = event.video_url || event.videoUrl;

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
        {/* Close button */}
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 z-30 w-9 h-9 sm:w-10 sm:h-10 bg-black/70 hover:bg-[#238155] text-white rounded-full flex items-center justify-center transition-all duration-300 backdrop-blur-sm hover:scale-105"
        >
          <X className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
        </button>

        {/* Media Section (Left side on PC, Top on Mobile) - Uncropped Real Format with White/Blurry Background like Awards */}
        <div className="relative w-full md:w-3/5 bg-slate-100/90 flex items-center justify-center p-3 sm:p-6 md:p-8 min-h-[220px] max-h-[48vh] md:max-h-[85vh] md:min-h-[500px] overflow-hidden flex-shrink-0 border-b md:border-b-0 md:border-r border-gray-100">
          {showVideo && videoUrl ? (
            <div className="relative w-full h-full min-h-[260px] md:min-h-[400px]">
              <iframe
                src={videoUrl}
                className="absolute inset-0 w-full h-full"
                title={event.title}
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
              <button
                onClick={() => setShowVideo(false)}
                className="absolute bottom-3 left-3 z-10 bg-black/80 text-white text-[9px] sm:text-[10px] px-3 py-1.5 flex items-center gap-1.5 hover:bg-[#238155] transition-colors backdrop-blur-sm font-black uppercase tracking-widest"
              >
                <Eye size={12} /> SHOW COVER
              </button>
            </div>
          ) : (
            <>
              {/* Ambient Blurred Background from the event poster */}
              {event.image && (
                <div
                  className="absolute inset-0 bg-cover bg-center filter blur-2xl opacity-40 scale-125 pointer-events-none"
                  style={{ backgroundImage: `url(${event.image})` }}
                />
              )}
              {/* Frosted white overlay */}
              <div className="absolute inset-0 bg-white/75 backdrop-blur-md pointer-events-none" />

              {/* Real Uncropped Image in its natural aspect ratio */}
              <img
                src={event.image || "/placeholder-event.jpg"}
                alt={event.title}
                className="relative z-10 w-auto h-auto max-w-full max-h-[44vh] md:max-h-[75vh] object-contain mx-auto shadow-2xl rounded-sm border border-black/5"
              />

              {videoUrl && (
                <button
                  onClick={() => setShowVideo(true)}
                  className="absolute bottom-3 left-3 z-20 flex items-center gap-2 bg-[#238155] px-3 py-1.5 sm:px-4 sm:py-2 hover:bg-black transition-all duration-300 shadow-lg text-white"
                >
                  <Play size={12} fill="white" />
                  <span className="text-[9px] sm:text-[10px] font-black tracking-widest uppercase">
                    WATCH RECAP
                  </span>
                </button>
              )}
            </>
          )}

          {/* Modal Slider Controls (Next / Prev Event) - Frosted white style matching Awards */}
          {events && events.length > 1 && (
            <>
              <button
                onClick={handlePrev}
                aria-label="Previous event"
                className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-8 h-8 sm:w-10 sm:h-10 bg-white/80 hover:bg-[#238155] text-gray-800 hover:text-white rounded-full flex items-center justify-center backdrop-blur-md border border-gray-200/80 transition-all hover:scale-105 active:scale-95 shadow-lg"
              >
                <ChevronLeft size={18} />
              </button>
              <button
                onClick={handleNext}
                aria-label="Next event"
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
              <span className="bg-[#238155] text-white px-2.5 py-1 text-[9px] sm:text-[10px] font-black tracking-widest uppercase italic">
                {event.category || event.type || "EVENT"} {events && events.length > 1 && `(${currentIndex + 1}/${events.length})`}
              </span>
              <div className="flex items-center gap-3 text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest">
                <span className="flex items-center gap-1">
                  <Users size={11} className="text-[#238155]" /> {event.attendees || "0"}
                </span>
              </div>
            </div>

            <h2 className="text-xl sm:text-2xl md:text-3xl font-black text-gray-900 mb-4 sm:mb-6 leading-tight uppercase tracking-tighter italic">
              {event.title}
            </h2>

            <div className="flex flex-wrap items-center gap-4 text-gray-500 text-xs font-bold uppercase tracking-widest mb-6 pb-4 sm:pb-6 border-b border-gray-100">
              <span className="flex items-center gap-1.5 text-[#238155] font-black">
                <Calendar size={13} /> {formatDate(event.date)}
              </span>
              <span className="flex items-center gap-1.5 text-gray-500">
                <MapPin size={13} className="text-[#238155]" /> {event.location}
              </span>
            </div>

            <div className="space-y-3 mb-6">
              <span className="text-[9px] sm:text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase block">
                Overview
              </span>
              <p className="text-gray-600 text-xs sm:text-sm leading-relaxed font-light whitespace-pre-line">
                {event.description || "No description available."}
              </p>
            </div>

            {event.highlights && event.highlights.length > 0 && (
              <div className="mb-6">
                <span className="text-[9px] sm:text-[10px] font-black text-slate-400 tracking-[0.3em] uppercase block mb-2">
                  Highlights
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {event.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="text-[8px] sm:text-[9px] font-bold bg-gray-50 text-gray-500 px-2 py-1 border border-gray-100 uppercase tracking-widest"
                    >
                      # {h}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {event.sub_events && event.sub_events.length > 0 && (
              <div className="mb-6 p-4 sm:p-5 bg-slate-50 border border-slate-100 rounded-sm">
                <h3 className="text-[9px] sm:text-[10px] font-black text-gray-900 uppercase tracking-[0.3em] mb-4 flex items-center gap-2 italic border-b border-gray-200 pb-2">
                  <History size={12} className="text-[#238155]" /> Session Roadmap
                </h3>
                <div className="space-y-4">
                  {event.sub_events.map((sub, i) => (
                    <div
                      key={i}
                      className="relative pl-5 border-l-2 border-[#238155]/20 hover:border-[#238155] transition-colors"
                    >
                      <div className="absolute -left-[6px] top-0.5 w-2.5 h-2.5 rounded-full bg-white border-2 border-[#238155] flex items-center justify-center">
                        <div className="w-1 h-1 rounded-full bg-[#238155]" />
                      </div>
                      <div className="flex flex-col gap-1">
                        <div className="flex flex-wrap items-center justify-between gap-1.5">
                          <h4 className="text-xs font-black text-gray-900 uppercase tracking-tight">
                            # Session {i + 1}: {sub.title}
                          </h4>
                          <span className="text-[8px] font-bold text-gray-400 uppercase tracking-widest bg-white px-1.5 py-0.5 border border-gray-100">
                            {formatDate(sub.date)}
                          </span>
                        </div>
                        <div className="flex flex-wrap gap-2 text-[8px] font-black text-[#238155] uppercase tracking-widest">
                          {sub.speaker && (
                            <span className="flex items-center gap-1">
                              <Users size={10} /> {sub.speaker}
                            </span>
                          )}
                          {sub.location && (
                            <span className="flex items-center gap-1">
                              <MapPin size={10} /> {sub.location}
                            </span>
                          )}
                        </div>
                        {sub.description && (
                          <p className="text-[11px] text-gray-500 font-light leading-relaxed mt-0.5 italic">
                            {sub.description}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="pt-6 border-t border-gray-100 flex items-center justify-between text-[9px] sm:text-[10px] font-black text-gray-400 tracking-widest uppercase mt-auto">
            <span className="text-[10px] sm:text-xs font-bold text-[#238155] uppercase tracking-widest italic flex items-center gap-1.5">
              <History size={12} /> Historical Record
            </span>
            {videoUrl && !showVideo && (
              <a
                href={videoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-1.5 text-[9px] sm:text-[10px] font-black text-[#238155] hover:text-black transition-colors tracking-widest uppercase"
              >
                FULL RECAP <ArrowUpRight size={12} />
              </a>
            )}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ── MAIN PAGE ──

export default function PreviousEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [particles] = useState(() =>
    [...Array(20)].map((_, i) => ({
      id: i,
      size: (i * 0.2 + 2),
      left: `${(i * 19) % 100}%`,
      top: `${(i * 23) % 100}%`,
      opacity: 0.15,
      duration: (i % 3) + 3,
      delay: (i % 2) * 1.5,
    }))
  );

  useEffect(() => {
    let isMounted = true;
    async function fetchEvents() {
      const { data } = await supabase
        .from("events")
        .select("*")
        .eq("status", "previous")
        .order("date", { ascending: false });

      if (data && isMounted) {
        // Group sub-events
        const mainEvents = data.filter((e) => !e.parent_id);
        const subEvents = data.filter((e) => e.parent_id);

        const combined = mainEvents.map((main) => ({
          ...main,
          sub_events: subEvents.filter((sub) => sub.parent_id === main.id),
        }));
        setEvents(combined);
        setLoading(false);
      }
    }
    fetchEvents();
    return () => {
      isMounted = false;
    };
  }, []);

  const featuredEvents = events.filter((e) => e.featured);
  const heroSliderEvents = featuredEvents.length > 0 ? featuredEvents : (events.length > 0 ? [events[0]] : []);

  const regularEvents = events.length <= 4
    ? events
    : events.filter((e) => !heroSliderEvents.some((h) => h.id === e.id));
  const massiveEvents = regularEvents.slice(0, 4);
  const compactEvents = regularEvents.slice(4);

  return (
    <div className="min-h-screen bg-white">
      <Navbar />

      <div className="relative overflow-hidden">
        {/* Background Texture - Square Grid */}
        <div
          className="absolute inset-0 pointer-events-none z-0"
          style={{ background: "linear-gradient(135deg, #f4f6f9, #e9eef5)" }}
        />
        <div
          className="absolute inset-0 pointer-events-none z-0 opacity-40"
          style={{
            backgroundImage: `
              linear-gradient(rgba(35, 129, 85, 0.05) 1px, transparent 1px),
              linear-gradient(90deg, rgba(35, 129, 85, 0.05) 1px, transparent 1px)
            `,
            backgroundSize: "40px 40px",
          }}
        />

        {/* Particles */}
        <div className="absolute inset-0 pointer-events-none z-0">
          {particles.map((p) => (
            <motion.div
              key={p.id}
              className="absolute rounded-full"
              style={{
                width: p.size,
                height: p.size,
                background: `rgba(35, 129, 85, ${p.opacity})`,
                left: p.left,
                top: p.top,
              }}
              animate={{ y: [0, -30, 0], opacity: [0, 0.6, 0] }}
              transition={{ duration: p.duration, repeat: Infinity, delay: p.delay }}
            />
          ))}
        </div>

        <div className="relative z-10">
          {heroSliderEvents.length > 0 && (
            <HeroFeaturedSlider events={heroSliderEvents} onOpenModal={setSelectedEvent} />
          )}

          <main className="max-w-7xl mx-auto px-4 sm:px-6 py-10 sm:py-16">
            {loading ? (
              <div className="flex justify-center py-40">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-[#238155]"></div>
              </div>
            ) : (
              <>
                <div className="flex items-center justify-between mb-8 sm:mb-16 border-b border-gray-100 pb-4 sm:pb-6">
                  <div>
                    <h2 className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tighter uppercase italic">
                      RECORDED HISTORY
                    </h2>
                    <p className="text-gray-400 text-[10px] sm:text-xs tracking-widest mt-1 uppercase">
                      {events.length} Successful Initiatives
                    </p>
                  </div>
                </div>

                <div className="space-y-8 sm:space-y-12 mb-16 sm:mb-24">
                  {massiveEvents.map((event, i) => (
                    <MassiveEventCard
                      key={event.id}
                      event={event}
                      index={i}
                      isEven={i % 2 === 1}
                      onClick={setSelectedEvent}
                    />
                  ))}
                </div>

                {compactEvents.length > 0 && (
                  <div>
                    <h3 className="text-lg sm:text-xl font-black text-gray-900 uppercase tracking-tighter mb-6 sm:mb-8 italic">
                      Past Highlights
                    </h3>
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
                      {compactEvents.map((event) => (
                        <CompactEventCard
                          key={event.id}
                          event={event}
                          onClick={setSelectedEvent}
                        />
                      ))}
                    </div>
                  </div>
                )}
              </>
            )}
          </main>
        </div>
      </div>

      <AnimatePresence>
        {selectedEvent && (
          <EventModal
            event={selectedEvent}
            events={events}
            onClose={() => setSelectedEvent(null)}
            onSelectEvent={setSelectedEvent}
          />
        )}
      </AnimatePresence>
      <Footer />
    </div>
  );
}
