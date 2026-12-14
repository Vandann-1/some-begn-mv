"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  BookOpen,
  Heart,
  Home,
  PauseCircle,
  PlayCircle,
  Sparkles,
  X,
  Check,
  KeyRound,
} from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAPTERS } from "@/data/chapters";
import { useExperience } from "@/context/ExperienceContext";
import { MusicPlayer } from "@/components/music/MusicPlayer";

export function BookNavigation() {
  const pathname = usePathname();
  const {
    visitedChapters,
    progressPercent,
    animationsPaused,
    toggleAnimationsPaused,
    isDrawerOpen,
    setIsDrawerOpen,
    resetIntro,
  } = useExperience();

  const isEmotionalOpeningRoute =
    pathname === "/" || pathname === "/videos" || pathname === "/apology";

  if (isEmotionalOpeningRoute) {
    if (pathname === "/videos") {
      return null;
    }
    return (
      <div className="fixed top-4 right-4 sm:top-5 sm:right-6 z-40">
        <MusicPlayer />
      </div>
    );
  }

  return (
    <>
      <header className="sticky top-0 z-40 w-full backdrop-blur-xl bg-[#FBF0E2]/88 border-b border-[#C96B84]/30">
        {/* Progress ribbon */}
        <div className="h-[3px] w-full bg-[#FADCE4]">
          <div
            className="h-full bg-gradient-to-r from-[#D96B88] via-[#B83B5E] to-[#C79253] transition-all duration-500"
            style={{ width: `${Math.max(8, progressPercent)}%` }}
          />
        </div>

        <div className="max-w-6xl mx-auto px-3 sm:px-6 h-14 flex items-center justify-between gap-2">
          {/* Left: Home & Brand */}
          <div className="flex items-center gap-2 min-w-0">
            <Link
              href="/anniversary"
              aria-label="Go to Anniversary Home"
              className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-medium text-[#4B1424] hover:bg-[#FADCE4] transition-colors"
            >
              <Home className="w-3.5 h-3.5 text-[#9E2546]" />
              <span className="hidden md:inline font-editorial italic text-sm">Home</span>
            </Link>

            <span className="text-[#C96B84]/50 hidden sm:inline">|</span>

            <Link
              href="/anniversary"
              className="truncate font-editorial italic text-lg sm:text-xl font-semibold text-[#6B1830] tracking-wide"
            >
              Muskaan <span className="text-[#9E2546] font-normal">• 2 Years</span>
            </Link>
          </div>

          {/* Right: Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <Link
              href="/1001-reasons"
              className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-medium border transition-all ${
                pathname === "/1001-reasons" || pathname === "/1001-things"
                  ? "bg-[#8F2442] text-[#FBF0E2] border-[#8F2442] shadow-[0_6px_18px_rgba(143,36,66,0.28)]"
                  : "bg-[#FADCE4]/85 text-[#5C1A2D] border-[#C96B84]/45 hover:bg-[#F7CED9]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5 shrink-0" />
              <span className="hidden xs:inline sm:inline font-editorial italic text-sm">
                1001 Reasons
              </span>
            </Link>

            <button
              type="button"
              onClick={toggleAnimationsPaused}
              title={animationsPaused ? "Resume animations" : "Pause animations"}
              aria-label={animationsPaused ? "Resume animations" : "Pause animations"}
              className="inline-flex items-center gap-1 rounded-full px-2.5 py-1.5 text-xs text-[#6E2238] hover:bg-[#FADCE4] border border-transparent hover:border-[#C96B84]/35 transition-colors cursor-pointer"
            >
              {animationsPaused ? (
                <PlayCircle className="w-3.5 h-3.5 text-[#9E2546]" />
              ) : (
                <PauseCircle className="w-3.5 h-3.5 text-[#9E2546]" />
              )}
              <span className="hidden lg:inline font-editorial italic text-sm">
                {animationsPaused ? "Resume FX" : "Pause FX"}
              </span>
            </button>

            <MusicPlayer />

            <button
              type="button"
              onClick={() => setIsDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-3.5 py-1.5 text-xs font-semibold hover:brightness-110 transition-all shadow-sm cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span className="font-editorial italic text-sm">Chapters</span>
              <span className="hidden sm:inline opacity-85 text-[11px]">
                ({visitedChapters.length}/{CHAPTERS.length})
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Chapter Drawer */}
      <AnimatePresence>
        {isDrawerOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDrawerOpen(false)}
              className="fixed inset-0 bg-[#4B1424]/45 backdrop-blur-sm"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 280 }}
              className="relative z-10 w-full max-w-md bg-gradient-to-b from-[#FBF0E2] to-[#FADCE4] h-full shadow-2xl border-l border-[#C96B84]/35 flex flex-col text-[#4B1424]"
            >
              <div className="px-6 py-5 border-b border-[#C96B84]/25 flex items-center justify-between bg-[#F9DCE4]/80">
                <div>
                  <p className="font-editorial italic text-[11px] uppercase tracking-[0.22em] text-[#9E2546] font-semibold">
                    Our Little Universe
                  </p>
                  <h2 className="font-editorial italic text-2xl font-semibold text-[#6B1830]">
                    13 Chapters &amp; Keepsakes
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(false)}
                  aria-label="Close chapter list"
                  className="p-2 rounded-full hover:bg-[#F5C6D3] text-[#6E2238] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="px-6 py-3 bg-[#F9E6D2]/85 border-b border-[#C96B84]/20 flex items-center justify-between text-xs text-[#6E263A]">
                <span>Reading Progress: {progressPercent}%</span>
                <span>
                  {visitedChapters.length} of {CHAPTERS.length} chapters
                </span>
              </div>

              <nav className="flex-1 overflow-y-auto px-4 py-4 space-y-2">
                {CHAPTERS.map((chapter) => {
                  const href =
                    chapter.number === 1
                      ? "/chapters/before-you-leave"
                      : `/chapters/${chapter.slug}`;
                  const isCurrent =
                    pathname === `/chapters/${chapter.slug}` ||
                    (chapter.number === 1 && pathname === "/anniversary");
                  const isVisited = visitedChapters.includes(chapter.number);

                  return (
                    <Link
                      key={chapter.slug}
                      href={href}
                      onClick={() => setIsDrawerOpen(false)}
                      className={`group flex items-start gap-3 p-3 rounded-xl border transition-all ${
                        isCurrent
                          ? "bg-[#8F2442] text-[#FBF0E2] border-[#8F2442] shadow-md"
                          : "bg-[#FBF0E2]/80 hover:bg-[#F7CED9]/75 text-[#4B1424] border-[#C96B84]/25"
                      }`}
                    >
                      <span
                        className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center text-xs font-semibold ${
                          isCurrent
                            ? "bg-[#FBF0E2] text-[#8F2442]"
                            : isVisited
                              ? "bg-[#D96B88]/30 text-[#6B1830] border border-[#C96B84]/50"
                              : "bg-[#FADCE4] text-[#8F2442] border border-[#C96B84]/35"
                        }`}
                      >
                        {isVisited && !isCurrent ? (
                          <Check className="w-3.5 h-3.5" />
                        ) : (
                          String(chapter.number).padStart(2, "0")
                        )}
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center justify-between gap-2">
                          <span
                            className={`text-[10px] uppercase tracking-[0.18em] ${
                              isCurrent ? "text-[#F9D6B5]" : "text-[#9E2546]"
                            }`}
                          >
                            {chapter.emotionalStage}
                          </span>
                          <span
                            className={`text-[10px] ${
                              isCurrent ? "text-[#FBF0E2]/80" : "text-[#7A3246]"
                            }`}
                          >
                            {chapter.readingTime}
                          </span>
                        </div>
                        <p className="font-editorial italic text-lg font-semibold leading-snug mt-0.5">
                          {chapter.title}
                        </p>
                      </div>
                    </Link>
                  );
                })}

                <div className="pt-2 space-y-2">
                  <Link
                    href="/1001-reasons"
                    onClick={() => setIsDrawerOpen(false)}
                    className={`flex items-center gap-3 p-3.5 rounded-xl border transition-all ${
                      pathname === "/1001-reasons" || pathname === "/1001-things"
                        ? "bg-[#8F2442] text-[#FBF0E2] border-[#8F2442]"
                        : "bg-gradient-to-r from-[#FADCE4] to-[#F9E6D2] hover:brightness-95 text-[#4B1424] border-[#C96B84]/45"
                    }`}
                  >
                    <Heart className="w-5 h-5 shrink-0 text-[#B83B5E] fill-[#D96B88]/40" />
                    <div>
                      <p className="text-[10px] uppercase tracking-[0.2em] opacity-80">
                        Special Slide-by-Slide Collection
                      </p>
                      <p className="font-editorial italic text-lg font-semibold">
                        1001 Reasons Why You&apos;re My Favourite
                      </p>
                    </div>
                  </Link>

                  <Link
                    href="/anniversary"
                    onClick={() => {
                      resetIntro();
                      setIsDrawerOpen(false);
                    }}
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#C96B84]/35 text-xs text-[#6E2238] hover:bg-[#FADCE4]/70 transition-colors"
                  >
                    <KeyRound className="w-3.5 h-3.5 text-[#9E2546]" />
                    <span>Replay 3D Heart Lock Intro</span>
                  </Link>

                  <Link
                    href="/"
                    onClick={() => setIsDrawerOpen(false)}
                    className="flex items-center justify-center gap-2 p-2.5 rounded-xl border border-[#C96B84]/35 text-xs text-[#6E2238] hover:bg-[#FADCE4]/70 transition-colors"
                  >
                    <Heart className="w-3.5 h-3.5 text-[#B83B5E]" />
                    <span>Revisit Confession &amp; Videos</span>
                  </Link>
                </div>
              </nav>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
