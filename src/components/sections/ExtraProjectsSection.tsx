"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import gsap from "gsap";
import { JellyBlobMascot, type JellyBlobMood } from "feral-blob";
import { EXTRA_PROJECTS } from "@/data/extraProjectsData";

const MOOD_CYCLE: JellyBlobMood[] = [
  "curious",
  "happy",
  "wave",
  "love",
  "shy",
  "surprised",
];

// Exact Dotplot.in Center Polygon Unfold coordinates
const CLIP_COLLAPSED = "polygon(50% 50%, 50% 50%, 50% 50%, 50% 50%)";
const CLIP_EXPANDED = "polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)";

export default function ExtraProjectsSection() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const [blobMood, setBlobMood] = useState<JellyBlobMood>("curious");
  const [moodIndex, setMoodIndex] = useState(0);
  const headingBoxRef = useRef<HTMLDivElement>(null);
  const [dimensions, setDimensions] = useState({ width: 140, height: 26 });

  const containerRef = useRef<HTMLElement>(null);
  const previewRef = useRef<HTMLDivElement>(null);
  const clipRef = useRef<HTMLDivElement>(null);
  const imgRef = useRef<HTMLDivElement>(null);
  const leaveTimerRef = useRef<NodeJS.Timeout | null>(null);
  const activeRowRef = useRef<HTMLElement | null>(null);

  // Dynamic Figma box dimension inspector for "More from me"
  const updateDimensions = useCallback(() => {
    if (headingBoxRef.current) {
      const rect = headingBoxRef.current.getBoundingClientRect();
      setDimensions({
        width: Math.round(rect.width),
        height: Math.round(rect.height),
      });
    }
  }, []);

  useEffect(() => {
    updateDimensions();
    if (typeof document !== "undefined" && document.fonts) {
      document.fonts.ready.then(updateDimensions);
    }
    const ro = new ResizeObserver(updateDimensions);
    if (headingBoxRef.current) ro.observe(headingBoxRef.current);
    window.addEventListener("resize", updateDimensions);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", updateDimensions);
    };
  }, [updateDimensions]);

  // Mascot poke interaction
  const handleBlobPoke = () => {
    const nextIdx = (moodIndex + 1) % MOOD_CYCLE.length;
    setMoodIndex(nextIdx);
    setBlobMood(MOOD_CYCLE[nextIdx]);
  };

  // Calculate target position in the right-side space, safely within viewport boundaries
  const calculatePosition = useCallback((targetRow: HTMLElement) => {
    if (!containerRef.current) return { x: 600, y: 100 };

    const containerRect = containerRef.current.getBoundingClientRect();
    const cardWidth = 290;
    const containerRight = containerRect.left + containerRect.width;
    const spaceOnRight = window.innerWidth - containerRight;

    let targetX: number;
    if (spaceOnRight >= cardWidth + 24) {
      // Ample right-side gutter: float outside the 580px column in empty space
      targetX = containerRect.width + 24;
    } else if (spaceOnRight >= cardWidth + 8) {
      // Snug right-side gutter
      targetX = containerRect.width + 8;
    } else {
      // Narrower desktop/tablet: align near right viewport margin without overflow
      targetX = Math.max(
        containerRect.width - cardWidth + 60,
        window.innerWidth - containerRect.left - cardWidth - 16
      );
    }

    // Align vertically with the hovered project row
    const rowRect = targetRow.getBoundingClientRect();
    const targetY = rowRect.top - containerRect.top - 12;

    return { x: targetX, y: targetY };
  }, []);

  // Trigger preview on hover over project title
  const handleTitleEnter = (projectId: string, e: React.MouseEvent<HTMLElement>) => {
    if (leaveTimerRef.current) {
      clearTimeout(leaveTimerRef.current);
      leaveTimerRef.current = null;
    }

    const rowEl = (e.currentTarget.closest("article") || e.currentTarget) as HTMLElement;
    activeRowRef.current = rowEl;
    setActiveId(projectId);

    if (previewRef.current && clipRef.current && imgRef.current) {
      const { x, y } = calculatePosition(rowEl);

      gsap.killTweensOf([previewRef.current, clipRef.current, imgRef.current]);

      // Position the outer wrapper and make visible
      gsap.set(previewRef.current, {
        x,
        y,
        opacity: 1,
        visibility: "visible",
      });

      // Dotplot.in Center Polygon Unfold Animation
      gsap.fromTo(
        clipRef.current,
        { clipPath: CLIP_COLLAPSED, opacity: 0 },
        {
          clipPath: CLIP_EXPANDED,
          opacity: 1,
          duration: 0.48,
          ease: "power3.out",
        }
      );

      // Inner Counter-Zoom Animation (settles from 1.3 to 1.0)
      gsap.fromTo(
        imgRef.current,
        { scale: 1.28 },
        {
          scale: 1,
          duration: 0.52,
          ease: "power3.out",
        }
      );
    }
  };

  // Smooth collapse when mouse leaves project title
  const handleTitleLeave = () => {
    if (leaveTimerRef.current) clearTimeout(leaveTimerRef.current);

    leaveTimerRef.current = setTimeout(() => {
      if (clipRef.current && imgRef.current && previewRef.current) {
        gsap.killTweensOf([clipRef.current, imgRef.current]);

        // Collapse clip-path back into exact center point
        gsap.to(clipRef.current, {
          clipPath: CLIP_COLLAPSED,
          opacity: 0,
          duration: 0.28,
          ease: "power2.in",
        });

        // Counter-scale slightly on exit
        gsap.to(imgRef.current, {
          scale: 1.15,
          duration: 0.28,
          ease: "power2.in",
          onComplete: () => {
            if (previewRef.current) {
              gsap.set(previewRef.current, { visibility: "hidden", opacity: 0 });
            }
            setActiveId(null);
            activeRowRef.current = null;
          },
        });
      }
    }, 80);
  };

  return (
    <section
      ref={containerRef}
      className="relative mx-auto w-full max-w-[580px] px-4 sm:px-0 pt-8 pb-16 sm:pb-20 text-[var(--text-primary)]"
      aria-label="More from me"
    >
      {/* ── SECTION HEADER (Sunset Orange/Amber Blob Mascot + Default Figma Box Header) ── */}
      <div className="flex items-center gap-3.5 mb-6 select-none">
        {/* FeralUI Blob Mascot with Sunset Gradient & Interactive Poke */}
        <button
          type="button"
          onClick={handleBlobPoke}
          className="relative w-10 h-10 sm:w-11 sm:h-11 cursor-pointer flex-shrink-0 jelly-sunset-gradient hover:scale-105 active:scale-95 transition-transform duration-150 p-0 bg-transparent border-0 outline-none"
          title="Click to interact with the blob!"
          aria-label="Interact with mascot blob"
        >
          <JellyBlobMascot
            mood={blobMood}
            eyeStyle="v1"
            className="w-full h-full"
            onPoke={handleBlobPoke}
          />
        </button>

        {/* Section Heading with Figma Selection Box by Default & Dynamic Dimension Tag */}
        <div className="relative inline-flex items-center">
          <div
            ref={headingBoxRef}
            className="selection-box-header px-2 py-0.5 rounded-[1px]"
          >
            {/* 4 Corner Handles of Figma Inspector */}
            <i className="handle-tl" />
            <i className="handle-tr" />
            <i className="handle-bl" />
            <i className="handle-br" />

            <h2 className="font-sans font-medium text-[20px] sm:text-[22px] tracking-tight text-[var(--text-primary)] leading-tight">
              More from me
            </h2>

            {/* Floating Figma Dimension Inspector Tag (Default Active) */}
            <span className="selection-tag">
              {dimensions.width} × {dimensions.height}
            </span>
          </div>
        </div>
      </div>

      {/* ── GSAP FLOATING IMAGE BOX: Dotplot-style Center Polygon Unfold + Counter Scale ── */}
      {/* Always in DOM to prevent React async timing issues. Hidden on mobile, visible on tablet/desktop. */}
      <div
        ref={previewRef}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 z-50 hidden md:block opacity-0 will-change-transform"
        style={{ visibility: "hidden" }}
      >
        <div
          ref={clipRef}
          className="relative w-[290px] aspect-[16/10] overflow-hidden rounded-2xl shadow-[0_24px_60px_rgba(0,0,0,0.7)] will-change-[clip-path,transform]"
          style={{ clipPath: CLIP_COLLAPSED }}
        >
          {/* Inner counter-zoom container */}
          <div
            ref={imgRef}
            className="relative w-full h-full will-change-transform flex items-center justify-center bg-[#1c1d25]"
          >
            {/* Mosby File Architecture Stack Preview */}
            <div
              className={`absolute inset-0 w-full h-full bg-[#1c1d25] transition-opacity duration-200 ${
                activeId === "mosby-file" ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <Image
                src="/assets/images/projects/MosbyFile.jpg"
                alt="Mosby File Architecture Archive"
                fill
                sizes="290px"
                className="object-cover object-top"
                priority
              />
            </div>

            {/* Plume Voice OS Pill Preview on Refined Matte Greyish Backdrop */}
            <div
              className={`absolute inset-0 w-full h-full flex flex-col items-center justify-center p-6 bg-gradient-to-b from-[#262832] to-[#1c1d25] transition-opacity duration-200 ${
                activeId === "plume" ? "opacity-100" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-400/10 via-transparent to-transparent pointer-events-none" />
              <div className="relative z-10 py-1">
                <Image
                  src="/assets/images/projects/PlumePill.png"
                  alt="Plume Voice OS Pill"
                  width={253}
                  height={76}
                  className="w-auto h-auto max-w-[210px] drop-shadow-[0_12px_28px_rgba(0,0,0,0.6)]"
                  priority
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── PROJECTS LIST (Kshv-style editorial rows) ── */}
      <div className="flex flex-col gap-7">
        {EXTRA_PROJECTS.map((project) => (
          <article
            key={project.id}
            className="group/item flex flex-col gap-2 rounded-xl transition-colors"
          >
            {/* Title & Link Row - Clean icon (no box) + dotted title + arrow */}
            <div className="flex items-center gap-4">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                onMouseEnter={(e) => handleTitleEnter(project.id, e)}
                onMouseLeave={handleTitleLeave}
                className="group/link inline-flex items-center gap-2.5 font-medium text-[15px] sm:text-[16px] text-[var(--text-primary)] outline-none py-1 -my-1"
              >
                {/* Clean, box-less icon */}
                {project.id === "plume" ? (
                  // Genuine Plume macOS App Icon without wrapper box
                  <Image
                    src="/assets/images/projects/PlumeIcon.png"
                    alt="Plume App Icon"
                    width={18}
                    height={18}
                    className="size-4.5 rounded-[4px] object-cover shrink-0"
                  />
                ) : (
                  // Clean, solid filled folder icon without box
                  <svg
                    className="size-4 shrink-0 text-[var(--text-primary)]"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M4 4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8L10 4H4z" />
                  </svg>
                )}

                {/* Project Title with Interactive Dotted Underline */}
                <span className="underline decoration-dotted decoration-white/35 underline-offset-4 transition-[text-decoration-color,color] duration-150 ease-out group-hover/link:decoration-blue-400 group-hover/link:text-blue-400">
                  {project.name}
                </span>

                {/* External Link Diagonal Arrow */}
                <svg
                  className="size-3.5 shrink-0 text-[var(--text-muted)] opacity-60 transition-all duration-150 ease-out group-hover/link:opacity-100 group-hover/link:text-blue-400 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <line x1="7" y1="17" x2="17" y2="7" />
                  <polyline points="7 7 17 7 17 17" />
                </svg>
              </a>
            </div>

            {/* Editorial Description */}
            <p className="text-[14px] leading-relaxed text-[var(--text-muted)] pl-6 sm:pr-8">
              {project.description}
            </p>

            {/* Mobile / Tablet Inline Preview Accordion Thumbnail (for small touch screens) */}
            <div className="md:hidden pl-6 mt-2">
              <a
                href={project.url}
                target="_blank"
                rel="noopener noreferrer"
                className="block relative aspect-[16/9] w-full max-w-[360px] overflow-hidden rounded-lg border border-white/10 bg-black/40"
              >
                {project.id === "plume" ? (
                  <div className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-b from-[#262832] to-[#1c1d25]">
                    <Image
                      src="/assets/images/projects/PlumePill.png"
                      alt="Plume Voice OS Pill"
                      width={200}
                      height={60}
                      className="w-auto h-auto max-w-[170px]"
                    />
                    <span className="mt-2 text-[9px] font-mono tracking-widest text-blue-400 uppercase">
                      macOS Voice OS
                    </span>
                  </div>
                ) : (
                  <Image
                    src="/assets/images/projects/MosbyFile.jpg"
                    alt={project.name}
                    fill
                    sizes="100vw"
                    className="object-cover object-top"
                  />
                )}
              </a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
