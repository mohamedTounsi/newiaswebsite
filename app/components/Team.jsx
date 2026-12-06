"use client";
import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  RiInstagramLine,
  RiFacebookLine,
  RiLinkedinLine,
  RiMailLine,
} from "react-icons/ri";
import Image from "next/image";
import { supabase } from "@/lib/supabase";

const socialIcons = {
  instagram: RiInstagramLine,
  facebook: RiFacebookLine,
  linkedin: RiLinkedinLine,
  email: RiMailLine,
};

const socialPlatforms = [
  { key: "instagram_url", platform: "instagram", label: "Instagram" },
  { key: "facebook_url", platform: "facebook", label: "Facebook" },
  { key: "linkedin_url", platform: "linkedin", label: "LinkedIn" },
  { key: "email_url", platform: "email", label: "Email" },
];

function normalizeHref(href, platform) {
  if (!href) return null;
  if (platform === "email" && !href.startsWith("mailto:") && !href.includes("://") && href.includes("@")) {
    return `mailto:${href}`;
  }
  return href;
}

function SocialBtn({ href, platform, label, variant = "light", sizeClass = "w-8 h-8" }) {
  const Icon = socialIcons[platform];
  const resolvedHref = normalizeHref(href, platform);
  if (!resolvedHref || !Icon) return null;

  const variantClasses =
    variant === "dark"
      ? "bg-white/10 border border-[#3ecf8e]/35 text-white hover:bg-[#3ecf8e] hover:text-[#081c12] hover:border-[#3ecf8e]"
      : "bg-white/95 border border-[#238155]/25 text-[#238155] hover:bg-[#238155] hover:text-white hover:border-[#238155]";

  return (
    <a
      href={resolvedHref}
      target={platform === "email" ? undefined : "_blank"}
      rel={platform === "email" ? undefined : "noopener noreferrer"}
      aria-label={label}
      onClick={(e) => e.stopPropagation()}
      className={`${sizeClass} flex items-center justify-center transition-all duration-200 ${variantClasses}`}
    >
      <Icon size={variant === "dark" ? 15 : 13} />
    </a>
  );
}

function SocialLinksRow({ member, variant = "light", sizeClass = "w-8 h-8", className = "" }) {
  const activeLinks = socialPlatforms.filter(({ key }) => Boolean(member[key]));
  if (activeLinks.length === 0) return null;

  return (
    <div className={className}>
      {activeLinks.map(({ key, platform, label }) => (
        <SocialBtn
          key={key}
          href={member[key]}
          platform={platform}
          label={`${member.first_name} ${member.last_name} ${label}`}
          variant={variant}
          sizeClass={sizeClass}
        />
      ))}
    </div>
  );
}

function MemberInfoFooter({ member }) {
  return (
    <div
      className="px-3.5 py-3.5 sm:px-4 sm:py-4 flex-grow flex flex-col"
      style={{ borderTop: "1px solid rgba(35,129,85,0.08)" }}
    >
      <h3
        className="text-[14px] sm:text-[15px] leading-snug mb-1.5"
        style={{ color: "#0f3d25", fontWeight: 300 }}
      >
        {member.first_name}{" "}
        <span style={{ fontWeight: 600 }}>{member.last_name}</span>
      </h3>

      <div className="flex items-center gap-2 mt-auto">
        <div
          className="w-4 sm:w-5 h-px flex-shrink-0"
          style={{ background: "#238155" }}
        />
        <p
          className="text-[10px] uppercase tracking-[0.22em] sm:tracking-[0.3em]"
          style={{ color: "#4a7a60", fontWeight: 500 }}
        >
          {member.position}
        </p>
      </div>
    </div>
  );
}

function TeamCard({ member, index }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const fullName = `${member.first_name} ${member.last_name}`;
  const hasSocialLinks = socialPlatforms.some(({ key }) => Boolean(member[key]));

  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{
        duration: 0.5,
        delay: index * 0.06,
        ease: [0.22, 1, 0.36, 1],
      }}
      className="relative w-full h-full"
    >
      {/* Mobile layout (< md): keep classic card with always-visible social links */}
      <div
        className="md:hidden relative overflow-hidden h-full flex flex-col bg-white shadow-[0_2px_16px_rgba(35,129,85,0.05)]"
        style={{ border: "1px solid rgba(35,129,85,0.12)" }}
      >
        <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 flex-shrink-0">
          <Image
            src={member.image_url || "/placeholder-team.jpg"}
            alt={fullName}
            fill
            sizes="(max-width: 767px) 50vw, 25vw"
            className="object-cover"
          />

          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                "linear-gradient(to top, rgba(10,30,18,0.65) 0%, transparent 50%)",
            }}
          />

          <SocialLinksRow
            member={member}
            variant="light"
            sizeClass="w-7 h-7"
            className="absolute bottom-2.5 left-2.5 z-10 flex flex-wrap gap-1"
          />
        </div>

        <MemberInfoFooter member={member} />
      </div>

      {/* Desktop / Tablet layout (>= md): 3D flip card — photo + name/position on front (no socials), details + socials on back */}
      <div
        className={`hidden md:block team-flip-card w-full h-full ${
          isFlipped ? "is-flipped" : ""
        }`}
        onClick={() => setIsFlipped((prev) => !prev)}
        onMouseLeave={() => setIsFlipped(false)}
      >
        <div className="team-flip-inner">
          {/* Front side: image + name and position (no social links) */}
          <div
            className="team-flip-face team-flip-front overflow-hidden flex flex-col bg-white shadow-[0_2px_16px_rgba(35,129,85,0.06)]"
            style={{ border: "1px solid rgba(35,129,85,0.12)" }}
          >
            <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 flex-shrink-0">
              <Image
                src={member.image_url || "/placeholder-team.jpg"}
                alt={fullName}
                fill
                sizes="(max-width: 1279px) 33vw, 25vw"
                className="object-cover"
              />
            </div>

            <MemberInfoFooter member={member} />
          </div>

          {/* Back side: name, position, and social links */}
          <div
            className="team-flip-face team-flip-back overflow-hidden shadow-[0_12px_32px_rgba(8,28,18,0.22)]"
            style={{
              background: "linear-gradient(155deg, #0f3d25 0%, #081c12 100%)",
              border: "1px solid rgba(62,207,142,0.3)",
            }}
          >
            <div
              className="absolute top-0 left-0 right-0 h-[3px] z-20"
              style={{ background: "linear-gradient(90deg, #238155, #3ecf8e)" }}
            />

            {member.image_url && (
              <Image
                src={member.image_url}
                alt=""
                fill
                sizes="(max-width: 1279px) 33vw, 25vw"
                aria-hidden
                className="object-cover opacity-[0.1] blur-[2px] pointer-events-none"
              />
            )}

            <div
              className="absolute inset-0 opacity-[0.07] pointer-events-none"
              style={{
                backgroundImage:
                  "repeating-linear-gradient(45deg, #3ecf8e 0px, #3ecf8e 1px, transparent 1px, transparent 32px)",
              }}
            />

            <div className="relative z-10 h-full flex flex-col justify-between p-6 text-left">
              <div className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#3ecf8e]" />
                <span className="text-[10px] uppercase tracking-[0.35em] text-[#a7f3d0]/80 font-medium">
                  IEEE IAS ISIMS SBC
                </span>
              </div>

              <div>
                <h3 className="text-xl leading-snug text-white font-light">
                  {member.first_name}{" "}
                  <span className="font-bold">{member.last_name}</span>
                </h3>

                <div className="w-8 h-[2px] bg-[#3ecf8e] my-3" />

                <p className="text-[11px] uppercase tracking-[0.25em] text-[#a7f3d0] font-medium">
                  {member.position}
                </p>
              </div>

              <div className="pt-3 border-t border-white/10 min-h-[48px] flex items-center">
                {hasSocialLinks ? (
                  <SocialLinksRow
                    member={member}
                    variant="dark"
                    sizeClass="w-9 h-9"
                    className="flex flex-wrap gap-2"
                  />
                ) : (
                  <span className="text-[10px] uppercase tracking-[0.25em] text-white/45">
                    ISIMS Student Branch
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Team() {
  const [years, setYears] = useState([]);
  const [selectedYear, setSelectedYear] = useState(null);
  const [members, setMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [cols, setCols] = useState(3);

  // Fetch years
  useEffect(() => {
    const fetchYears = async () => {
      const { data } = await supabase
        .from("years")
        .select("*")
        .order("year", { ascending: false });

      if (data && data.length > 0) {
        setYears(data);
        setSelectedYear(data[0]);
      }
      setLoading(false);
    };

    fetchYears();
  }, []);

  // Fetch members for selected year
  useEffect(() => {
    if (!selectedYear) return;

    const fetchMembers = async () => {
      const { data } = await supabase
        .from("team_members")
        .select("*")
        .eq("year_id", selectedYear.id)
        .order("display_order", { ascending: true });

      setMembers(data || []);
    };

    fetchMembers();
  }, [selectedYear]);

  // Handle responsive columns
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 768) setCols(2);
      else if (window.innerWidth < 1280) setCols(3);
      else setCols(4);
    };

    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  // Split members into rows
  const rows = [];
  for (let i = 0; i < members.length; i += cols) {
    rows.push(members.slice(i, i + cols));
  }

  if (loading) {
    return (
      <section
        id="team"
        aria-busy="true"
        aria-label="Loading leadership team"
        className="relative w-full overflow-hidden py-24"
        style={{
          background: "linear-gradient(160deg, #ffffff 0%, #f4faf7 100%)",
        }}
      >
        <div className="relative max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-20">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14 animate-pulse">
            <div>
              <div className="h-3 w-36 bg-[#238155]/15 mb-4" />
              <div className="h-10 w-64 bg-[#238155]/15" />
            </div>
            <div className="flex gap-2">
              <div className="h-10 w-24 bg-[#238155]/10 border border-[#238155]/15" />
              <div className="h-10 w-24 bg-[#238155]/10 border border-[#238155]/15" />
            </div>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5 animate-pulse">
            {Array.from({ length: cols * 2 }).map((_, i) => (
              <div
                key={i}
                className="flex flex-col bg-white border border-[#238155]/10 shadow-[0_2px_16px_rgba(35,129,85,0.04)] overflow-hidden"
              >
                <div className="aspect-[3/4] bg-[#238155]/10" />
                <div className="px-3.5 py-3.5 sm:px-4 sm:py-4 border-t border-[#238155]/10 space-y-2.5">
                  <div className="h-4 w-3/4 bg-[#238155]/15" />
                  <div className="h-3 w-1/2 bg-[#238155]/10" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }

  return (
    <section
      id="team"
      className="relative w-full overflow-hidden py-24"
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

      <div className="relative max-w-[1400px] mx-auto px-6 sm:px-12 lg:px-20">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-6 mb-14">
          <div>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="flex items-center gap-3 mb-4"
            >
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ background: "#238155" }}
              />
              <span
                className="text-[10px] uppercase tracking-[0.5em] font-medium"
                style={{ color: "#238155" }}
              >
                Leadership Team
              </span>
              <div
                className="flex-1 h-px max-w-[60px]"
                style={{ background: "rgba(35,129,85,0.2)" }}
              />
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.06 }}
              className="leading-[1.1]"
              style={{
                fontSize: "clamp(2.2rem, 4vw, 3.6rem)",
                fontWeight: 300,
                color: "#0f3d25",
                letterSpacing: "-0.025em",
              }}
            >
              Meet the{" "}
              <span style={{ fontWeight: 700, color: "#238155" }}>Team</span>
            </motion.h2>
          </div>

          {/* Year switcher */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex gap-2"
          >
            {years.map((year) => (
              <button
                key={year.id}
                onClick={() => setSelectedYear(year)}
                className="relative px-6 py-2.5 text-sm font-medium tracking-widest uppercase transition-all duration-300 overflow-hidden"
                style={{
                  background:
                    selectedYear?.id === year.id ? "#238155" : "transparent",
                  color: selectedYear?.id === year.id ? "white" : "#238155",
                  border: "1px solid",
                  borderColor:
                    selectedYear?.id === year.id
                      ? "#238155"
                      : "rgba(35,129,85,0.3)",
                  letterSpacing: "0.15em",
                }}
              >
                {year.year}
              </button>
            ))}
          </motion.div>
        </div>

        {/* Team Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedYear?.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.35 }}
          >
            {members.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-gray-500">
                  No team members found for {selectedYear?.year}
                </p>
              </div>
            ) : (
              rows.map((row, rowIndex) => {
                const isLastRow = rowIndex === rows.length - 1;
                const rowCols = row.length;
                const shouldCenter = isLastRow && rowCols < cols;

                return (
                  <div
                    key={rowIndex}
                    className={`grid gap-4 sm:gap-5 ${
                      rowIndex > 0 ? "mt-4 sm:mt-5" : ""
                    } ${
                      shouldCenter
                        ? "flex justify-center"
                        : "grid-cols-2 md:grid-cols-3 xl:grid-cols-4"
                    }`}
                    style={{
                      display: shouldCenter ? "flex" : "grid",
                      flexWrap: shouldCenter ? "wrap" : undefined,
                      justifyContent: shouldCenter ? "center" : undefined,
                    }}
                  >
                    {row.map((member, i) => (
                      <div
                        key={member.id}
                        className={shouldCenter ? "w-full" : ""}
                        style={{
                          maxWidth: shouldCenter
                            ? `calc(${100 / cols}% - 20px)`
                            : undefined,
                          minWidth: shouldCenter ? "200px" : undefined,
                        }}
                      >
                        <TeamCard member={member} index={rowIndex * cols + i} />
                      </div>
                    ))}
                  </div>
                );
              })
            )}
          </motion.div>
        </AnimatePresence>

        {/* Bottom rule */}
        <motion.div
          initial={{ scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="mt-16 h-px origin-left"
          style={{
            background: "linear-gradient(90deg, #238155, rgba(35,129,85,0.1))",
          }}
        />
      </div>
    </section>
  );
}
