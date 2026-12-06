"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { Calendar, MapPin, ArrowUpRight, X, Sparkles } from "lucide-react";
import { supabase } from "@/lib/supabase";

function formatEventDate(dateStr) {
  if (!dateStr) return "Coming Soon";
  const parsed = new Date(dateStr);
  if (Number.isNaN(parsed.getTime())) return dateStr;
  return parsed.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

export default function UpcomingEventNotification() {
  const pathname = usePathname();
  const [eventData, setEventData] = useState(null); // { event: object, count: number }
  const [readyToShow, setReadyToShow] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  const normalizedPath = pathname?.replace(/\/+$/, "") || "/";
  const isHiddenRoute =
    normalizedPath.startsWith("/admin") ||
    normalizedPath === "/events/upcoming";
  const isHomePage = normalizedPath === "/";

  useEffect(() => {
    if (isHiddenRoute) return;

    let isMounted = true;
    let showTimer = null;
    let loaderPoll = null;

    async function fetchUpcoming() {
      const { data, error } = await supabase
        .from("events")
        .select("id, title, date, location, category, image, featured, parent_id")
        .eq("status", "upcoming")
        .order("date", { ascending: true });

      if (!isMounted || error || !data) return;

      const mainEvents = data.filter((item) => !item.parent_id);
      if (mainEvents.length === 0) return;

      const highlighted =
        mainEvents.find((item) => item.featured) || mainEvents[0];

      setEventData({
        event: highlighted,
        count: mainEvents.length,
      });

      const waitForLoaderAndReveal = () => {
        const loaderEl = document.getElementById("ias-loader");

        if (!loaderEl) {
          showTimer = window.setTimeout(() => {
            if (isMounted) setReadyToShow(true);
          }, 450);
          return;
        }

        const startedAt = Date.now();
        loaderPoll = window.setInterval(() => {
          const activeLoader = document.getElementById("ias-loader");
          const elapsed = Date.now() - startedAt;
          if (!activeLoader || elapsed > 5000) {
            window.clearInterval(loaderPoll);
            showTimer = window.setTimeout(() => {
              if (isMounted) setReadyToShow(true);
            }, 350);
          }
        }, 150);
      };

      waitForLoaderAndReveal();
    }

    fetchUpcoming();

    return () => {
      isMounted = false;
      if (showTimer) window.clearTimeout(showTimer);
      if (loaderPoll) window.clearInterval(loaderPoll);
    };
  }, [isHiddenRoute]);

  const handleDismiss = () => {
    setDismissed(true);
  };

  const shouldRender =
    !isHiddenRoute && !dismissed && readyToShow && Boolean(eventData?.event);
  const event = eventData?.event;
  const totalCount = eventData?.count || 0;

  return (
    <AnimatePresence>
      {shouldRender && event && (
        <motion.aside
          role="region"
          aria-label="Upcoming event notification"
          initial={{ opacity: 0, y: 24, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 18, scale: 0.97 }}
          transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className={`fixed inset-x-3 ${
            isHomePage ? "bottom-14" : "bottom-3"
          } md:inset-x-auto md:left-6 md:bottom-6 md:w-[390px] z-[35]`}
        >
          <div
            className="relative overflow-hidden shadow-[0_14px_38px_rgba(8,28,18,0.36)] backdrop-blur-md"
            style={{
              background: "linear-gradient(155deg, #0f3d25 0%, #081c12 100%)",
              border: "1px solid rgba(62,207,142,0.38)",
            }}
          >
            {/* Top accent bar */}
            <div
              className="h-[2px] md:h-[3px] w-full"
              style={{
                background: "linear-gradient(90deg, #238155, #3ecf8e, #4ade80)",
              }}
            />

            {/* Subtle grid texture */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #3ecf8e 0px, #3ecf8e 1px, transparent 1px, transparent 28px)",
              }}
            />

            {/* Compact Mobile Layout (< md) */}
            <div className="md:hidden relative z-10 px-2.5 py-2 flex items-center gap-2.5">
              {event.image ? (
                <div
                  className="relative w-10 h-10 flex-shrink-0 overflow-hidden bg-[#081c12]"
                  style={{ border: "1px solid rgba(62,207,142,0.3)" }}
                >
                  <Image
                    src={event.image}
                    alt={event.title}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-[#238155]/30 border border-[#3ecf8e]/30 text-[#4ade80]">
                  <Calendar size={14} />
                </div>
              )}

              <div className="min-w-0 flex-1">
                <div className="flex items-center gap-1.5 text-[9px] uppercase tracking-[0.2em] text-[#a7f3d0] font-semibold">
                  <span className="relative flex h-1.5 w-1.5 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75" />
                    <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-[#4ade80]" />
                  </span>
                  <span className="truncate">
                    Upcoming{totalCount > 1 ? ` (+${totalCount - 1})` : ""} •{" "}
                    {formatEventDate(event.date)}
                  </span>
                </div>
                <p className="text-xs font-semibold text-white truncate mt-0.5">
                  {event.title}
                </p>
              </div>

              <div className="flex items-center gap-1 flex-shrink-0">
                <Link
                  href="/events/upcoming/"
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 bg-[#238155] active:bg-[#3ecf8e] text-white text-[9px] font-bold uppercase tracking-[0.16em] border border-[#3ecf8e]/40"
                >
                  View
                  <ArrowUpRight size={11} />
                </Link>
                <button
                  type="button"
                  onClick={handleDismiss}
                  aria-label="Dismiss upcoming event notification"
                  className="w-7 h-7 flex items-center justify-center text-white/65 hover:text-white"
                >
                  <X size={14} />
                </button>
              </div>
            </div>

            {/* Full Desktop Layout (>= md) */}
            <div className="hidden md:block relative z-10 p-4">
              {/* Top row: status badge + close button */}
              <div className="flex items-center justify-between gap-2 mb-2.5">
                <div className="flex items-center gap-2 min-w-0">
                  <span className="relative flex h-2 w-2 flex-shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#4ade80] opacity-75" />
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-[#4ade80]" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#a7f3d0] truncate">
                    Upcoming Event
                  </span>
                  {totalCount > 1 && (
                    <span className="px-1.5 py-0.5 text-[9px] font-bold uppercase tracking-wider bg-white/10 text-[#4ade80] border border-[#3ecf8e]/30 flex-shrink-0">
                      +{totalCount - 1} more
                    </span>
                  )}
                </div>

                <button
                  type="button"
                  onClick={handleDismiss}
                  aria-label="Dismiss upcoming event notification"
                  className="w-7 h-7 flex items-center justify-center text-white/65 hover:text-white hover:bg-white/10 transition-colors flex-shrink-0"
                >
                  <X size={15} />
                </button>
              </div>

              {/* Event content */}
              <div className="flex items-start gap-3">
                {event.image && (
                  <div
                    className="relative w-16 h-[74px] flex-shrink-0 overflow-hidden bg-[#081c12]"
                    style={{ border: "1px solid rgba(62,207,142,0.28)" }}
                  >
                    <Image
                      src={event.image}
                      alt={event.title}
                      fill
                      sizes="64px"
                      className="object-cover"
                    />
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  {event.category && (
                    <span className="inline-flex items-center gap-1 text-[9px] uppercase tracking-[0.22em] text-[#4ade80] font-semibold mb-1">
                      <Sparkles size={10} />
                      {event.category}
                    </span>
                  )}

                  <h3 className="text-[15px] font-semibold text-white leading-snug line-clamp-2 mb-1.5">
                    {event.title}
                  </h3>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] text-[#d1fae5]/80">
                    <span className="inline-flex items-center gap-1">
                      <Calendar size={11} className="text-[#3ecf8e]" />
                      {formatEventDate(event.date)}
                    </span>
                    {event.location && (
                      <span className="inline-flex items-center gap-1 truncate max-w-[160px]">
                        <MapPin size={11} className="text-[#3ecf8e] flex-shrink-0" />
                        <span className="truncate">{event.location}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Action CTA */}
              <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between gap-3">
                <span className="text-[10px] uppercase tracking-[0.2em] text-white/50">
                  Don&apos;t miss out
                </span>
                <Link
                  href="/events/upcoming/"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 bg-[#238155] hover:bg-[#3ecf8e] text-white hover:text-[#081c12] text-[10px] font-bold uppercase tracking-[0.2em] transition-colors duration-200 border border-[#3ecf8e]/40"
                >
                  View Details
                  <ArrowUpRight size={13} />
                </Link>
              </div>
            </div>
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
