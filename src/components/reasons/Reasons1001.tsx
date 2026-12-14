"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  AlertCircle,
  BookOpen,
  Grid,
  Heart,
  Pause,
  Play,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  REASONS,
  REASON_MILESTONES,
  ReasonItem,
  validateReasons,
} from "@/data/reasons";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ReasonSlide } from "@/components/reasons/ReasonSlide";
import { MilestoneScreen } from "@/components/reasons/MilestoneScreen";
import { FinalReason1001 } from "@/components/reasons/FinalReason1001";
import { TypewriterText } from "@/components/animations/TypewriterText";

type ViewMode = "intro" | "slide" | "explore" | "favourites";

const GRID_PAGE_SIZE = 48;

export function Reasons1001() {
  const { animationsPaused, sfxEnabled } = useExperience();
  const validation = useMemo(() => validateReasons(), []);

  const [mode, setMode] = useState<ViewMode>("intro");
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [activeMilestone, setActiveMilestone] = useState<number | null>(null);
  const [shownMilestones, setShownMilestones] = useState<number[]>([]);
  const [favouriteIds, setFavouriteIds] = useState<number[]>([]);
  const [savedIndex, setSavedIndex] = useState<number | null>(null);
  const [autoPlaySlides, setAutoPlaySlides] = useState<boolean>(true);

  // Explore All grid state
  const [searchText, setSearchText] = useState("");
  const [gridPage, setGridPage] = useState(1);

  const touchStartX = useRef<number | null>(null);

  // Load saved progress & favourites
  useEffect(() => {
    try {
      const savedIdx = localStorage.getItem("muskaan-reason-last-index");
      if (savedIdx !== null) {
        const parsed = Number(savedIdx);
        if (!Number.isNaN(parsed) && parsed >= 0 && parsed < REASONS.length) {
          setSavedIndex(parsed);
        }
      }
      const savedFavs = localStorage.getItem("muskaan-reason-favourites");
      if (savedFavs) {
        const parsedFavs = JSON.parse(savedFavs);
        if (Array.isArray(parsedFavs)) {
          setFavouriteIds(parsedFavs);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const persistIndex = useCallback((idx: number) => {
    setSavedIndex(idx);
    try {
      localStorage.setItem("muskaan-reason-last-index", String(idx));
    } catch {
      // Ignore
    }
  }, []);

  const toggleFavourite = useCallback((id: number) => {
    setFavouriteIds((prev) => {
      const next = prev.includes(id)
        ? prev.filter((item) => item !== id)
        : [...prev, id].sort((a, b) => a - b);
      try {
        localStorage.setItem("muskaan-reason-favourites", JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const goToIndex = useCallback(
    (nextIdx: number, dir = 1) => {
      if (nextIdx < 0 || nextIdx >= REASONS.length) return;
      const currentReason = REASONS[currentIndex];
      // Show milestone screen after 100, 250, 500, 750, 1000 before advancing
      if (
        dir > 0 &&
        currentReason &&
        REASON_MILESTONES[currentReason.id] &&
        !shownMilestones.includes(currentReason.id)
      ) {
        setShownMilestones((prev) => [...prev, currentReason.id]);
        setActiveMilestone(currentReason.id);
        playSoftChime("milestone", sfxEnabled);
        return;
      }

      setDirection(dir);
      setCurrentIndex(nextIdx);
      persistIndex(nextIdx);
    },
    [currentIndex, persistIndex, sfxEnabled, shownMilestones]
  );

  const handleContinueFromMilestone = () => {
    setActiveMilestone(null);
    const nextIdx = Math.min(REASONS.length - 1, currentIndex + 1);
    setDirection(1);
    setCurrentIndex(nextIdx);
    persistIndex(nextIdx);
  };

  const handleSurpriseMe = () => {
    const rand = Math.floor(Math.random() * REASONS.length);
    setActiveMilestone(null);
    setDirection(1);
    setCurrentIndex(rand);
    persistIndex(rand);
    setMode("slide");
    playSoftChime("sparkle", sfxEnabled);
  };

  const handleClearProgress = () => {
    setSavedIndex(null);
    setCurrentIndex(0);
    setShownMilestones([]);
    setActiveMilestone(null);
    try {
      localStorage.removeItem("muskaan-reason-last-index");
    } catch {
      // Ignore
    }
  };

  // Keyboard navigation in slide mode
  useEffect(() => {
    if (mode !== "slide" || activeMilestone !== null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        goToIndex(currentIndex + 1, 1);
      } else if (e.key === "ArrowLeft") {
        goToIndex(currentIndex - 1, -1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mode, activeMilestone, currentIndex, goToIndex]);

  const currentReason: ReasonItem = REASONS[currentIndex] ?? REASONS[0];
  const slideProgressPercent = Math.round(
    ((currentIndex + 1) / REASONS.length) * 100
  );

  // Auto-advance every 3 seconds in slide mode (pauses on milestones, final 1001, or when paused)
  useEffect(() => {
    if (
      mode !== "slide" ||
      !autoPlaySlides ||
      animationsPaused ||
      activeMilestone !== null ||
      currentReason.isFinal ||
      currentIndex >= REASONS.length - 1
    ) {
      return;
    }

    const timer = setTimeout(() => {
      goToIndex(currentIndex + 1, 1);
    }, 3000);

    return () => clearTimeout(timer);
  }, [
    mode,
    autoPlaySlides,
    animationsPaused,
    activeMilestone,
    currentReason.isFinal,
    currentIndex,
    goToIndex,
  ]);

  const filteredGridReasons = useMemo(() => {
    const base =
      mode === "favourites"
        ? REASONS.filter((r) => favouriteIds.includes(r.id))
        : REASONS;

    const q = searchText.trim().toLowerCase();
    if (!q) return base;
    return base.filter(
      (r) => r.text.toLowerCase().includes(q) || String(r.id) === q
    );
  }, [mode, favouriteIds, searchText]);

  const totalGridPages = Math.max(
    1,
    Math.ceil(filteredGridReasons.length / GRID_PAGE_SIZE)
  );
  const safeGridPage = Math.min(gridPage, totalGridPages);
  const pagedGridItems = filteredGridReasons.slice(
    (safeGridPage - 1) * GRID_PAGE_SIZE,
    safeGridPage * GRID_PAGE_SIZE
  );

  return (
    <div className="min-h-[calc(100vh-3.5rem)] pb-24 px-4 sm:px-8 pt-8 sm:pt-12">
      <div className="max-w-5xl mx-auto">
        {/* Top Controls Bar */}
        <div className="glass-romantic rounded-2xl p-3 sm:p-4 mb-8 flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setActiveMilestone(null);
                setDirection(-1);
                setCurrentIndex(0);
                persistIndex(0);
                setMode("slide");
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-3.5 py-2 text-xs font-bold cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>START FROM BEGINNING</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (savedIndex !== null) setCurrentIndex(savedIndex);
                setActiveMilestone(null);
                setMode("slide");
              }}
              className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-2 text-xs font-medium text-[#4B1424] hover:border-[#8F2442] cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 text-[#9E2546]" />
              <span>
                CONTINUE READING
                {savedIndex !== null ? ` (#${REASONS[savedIndex]?.id})` : ""}
              </span>
            </button>

            <button
              type="button"
              onClick={handleSurpriseMe}
              className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-2 text-xs font-medium text-[#4B1424] hover:border-[#8F2442] cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5 text-[#9E2546]" />
              <span>SURPRISE ME</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setAutoPlaySlides((prev) => !prev);
                if (mode === "intro") setMode("slide");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border cursor-pointer transition-colors ${
                autoPlaySlides && !animationsPaused
                  ? "bg-[#8F2442] text-[#FBF0E2] border-[#8F2442]"
                  : "glass-soft text-[#6E2238] border-[#C96B84]/35"
              }`}
            >
              {autoPlaySlides && !animationsPaused ? (
                <>
                  <Pause className="w-3.5 h-3.5 text-[#F9D6B5]" />
                  <span>AUTO 3s: ON</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 text-[#9E2546]" />
                  <span>AUTO 3s: PAUSED</span>
                </>
              )}
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => {
                setGridPage(1);
                setMode(mode === "explore" ? "slide" : "explore");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                mode === "explore"
                  ? "bg-[#8F2442] text-[#FBF0E2] border-[#8F2442] font-bold"
                  : "glass-soft text-[#4B1424] border-[#C96B84]/35 hover:border-[#8F2442]"
              }`}
            >
              <Grid className="w-3.5 h-3.5" />
              <span>EXPLORE ALL</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setGridPage(1);
                setMode(mode === "favourites" ? "slide" : "favourites");
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-medium border cursor-pointer ${
                mode === "favourites"
                  ? "bg-[#B83B5E] text-[#FBF0E2] border-[#B83B5E] font-bold"
                  : "glass-soft text-[#4B1424] border-[#C96B84]/35 hover:border-[#8F2442]"
              }`}
            >
              <Heart className="w-3.5 h-3.5" />
              <span>MY FAVOURITES ({favouriteIds.length})</span>
            </button>
          </div>
        </div>

        {/* Honest Content Validation Notice (Section 7.I) */}
        {!validation.isComplete && (
          <div className="mb-8 rounded-2xl glass-soft border border-[#C96B84]/35 px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-xs text-[#6E263A]">
            <div className="flex items-center gap-2">
              <AlertCircle className="w-4 h-4 text-[#9E2546] shrink-0" />
              <span>
                Supplied Collection Validation:{" "}
                <strong className="text-[#4B1424]">
                  {validation.totalSupplied} of {validation.targetTotal}
                </strong>{" "}
                reasons supplied ({validation.missingCount} missing IDs: #61 and #851 to #900; {validation.duplicateTexts.length} duplicate lines flagged).
              </span>
            </div>
            <span className="text-[11px] text-[#9E2546] font-semibold">
              Exact supplied wording preserved
            </span>
          </div>
        )}

        {/* INTRO VIEW */}
        {mode === "intro" && (
          <motion.section
            initial={{ opacity: 1, y: 0 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="glass-romantic rounded-[2rem] p-8 sm:p-14 text-center relative overflow-hidden"
          >
            <motion.div
              animate={animationsPaused ? {} : { scale: [1, 1.07, 1] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-5 w-20 h-20 rounded-full wax-seal flex items-center justify-center border-2 border-[#F9D6B5]"
            >
              <Heart className="w-8 h-8 text-[#FBF0E2] fill-[#F7C2D0]/45" />
            </motion.div>

            <p className="font-editorial italic text-6xl sm:text-8xl font-bold text-[#9E2546] gold-glow-text tracking-tight">
              1001
            </p>

            <h1 className="mt-2 font-editorial italic text-3xl sm:text-5xl font-semibold text-[#6B1830]">
              1001 REASONS WHY YOU&apos;RE MY FAVOURITE PERSON
            </h1>

            <p className="mt-3 font-editorial italic text-sm sm:text-base uppercase tracking-[0.22em] text-[#7A203A]">
              1001 little reasons, one very special girl, Muskaan.
            </p>

            <TypewriterText
              text={"Har reason ek chhoti si baat hai\nhar baat ke peeche ek feeling hai\naur in sabke beech ek naam hai\nMuskaan."}
              speedMs={24}
              className="mt-8 max-w-md mx-auto font-handwriting text-2xl sm:text-3xl text-[#8F2442] leading-relaxed"
            />

            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => setMode("slide")}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.18em] shadow-[0_12px_30px_rgba(143,36,66,0.28)] hover:brightness-110 transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Start Exploring</span>
              </button>

              {savedIndex !== null && (
                <button
                  type="button"
                  onClick={() => {
                    setCurrentIndex(savedIndex);
                    setMode("slide");
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full glass-soft px-7 py-4 text-xs sm:text-sm font-medium text-[#4B1424] hover:border-[#8F2442] cursor-pointer"
                >
                  <BookOpen className="w-4 h-4 text-[#9E2546]" />
                  <span>Resume at Reason #{REASONS[savedIndex]?.id}</span>
                </button>
              )}
            </div>
          </motion.section>
        )}

        {/* SLIDE-BY-SLIDE PRESENTATION (DEFAULT READING MODE) */}
        {mode === "slide" && (
          <div
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const dx = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(dx) < 55) return;
              if (dx < 0 && currentIndex < REASONS.length - 1) {
                goToIndex(currentIndex + 1, 1);
              } else if (dx > 0 && currentIndex > 0) {
                goToIndex(currentIndex - 1, -1);
              }
            }}
            className="space-y-7"
          >
            {/* Slide Progress Bar */}
            <div className="max-w-2xl mx-auto space-y-2">
              <div className="flex items-center justify-between text-xs text-[#6E263A]">
                <span>
                  Reason{" "}
                  <strong className="text-[#8F2442]">
                    #{String(currentReason.id).padStart(3, "0")}
                  </strong>{" "}
                  ({currentIndex + 1} of {REASONS.length} supplied / 1001 numbered)
                </span>
                <span>{slideProgressPercent}% viewed</span>
              </div>
              <div className="h-2 w-full rounded-full bg-[#FADCE4] overflow-hidden border border-[#C96B84]/25">
                <div
                  className="h-full bg-gradient-to-r from-[#D96B88] via-[#B83B5E] to-[#C79253] transition-all duration-300"
                  style={{ width: `${slideProgressPercent}%` }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {activeMilestone !== null ? (
                <MilestoneScreen
                  key={`milestone-${activeMilestone}`}
                  milestoneNumber={activeMilestone}
                  onContinue={handleContinueFromMilestone}
                />
              ) : currentReason.isFinal ? (
                <FinalReason1001
                  key="final-1001"
                  reason={currentReason}
                  onPrev={() => goToIndex(currentIndex - 1, -1)}
                />
              ) : (
                <ReasonSlide
                  key={currentReason.id}
                  reason={currentReason}
                  isFavourite={favouriteIds.includes(currentReason.id)}
                  onToggleFavourite={toggleFavourite}
                  onPrev={() => goToIndex(currentIndex - 1, -1)}
                  onNext={() => goToIndex(currentIndex + 1, 1)}
                  hasPrev={currentIndex > 0}
                  hasNext={currentIndex < REASONS.length - 1}
                  direction={direction}
                />
              )}
            </AnimatePresence>

            <p className="text-center font-editorial italic text-sm text-[#7A3246]">
              Tip: Swipe left/right or use ← → arrow keys to move between reasons.
            </p>
          </div>
        )}

        {/* EXPLORE ALL / MY FAVOURITES GRID MODE */}
        {(mode === "explore" || mode === "favourites") && (
          <section className="space-y-6">
            <div className="glass-romantic rounded-2xl p-5 flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h2 className="font-editorial italic text-2xl sm:text-3xl font-semibold text-[#6B1830]">
                  {mode === "favourites"
                    ? `My Favourites (${favouriteIds.length})`
                    : `Explore All (${filteredGridReasons.length} cards)`}
                </h2>
                <p className="text-xs text-[#6E263A]">
                  Click any individual card to open it in the full-screen slide view.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="relative">
                  <Search className="w-3.5 h-3.5 text-[#9E2546] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={searchText}
                    onChange={(e) => {
                      setSearchText(e.target.value);
                      setGridPage(1);
                    }}
                    placeholder="Search reason or #number..."
                    className="rounded-full bg-[#FBF0E2] border border-[#C96B84]/45 pl-8 pr-4 py-2 text-xs text-[#4B1424] placeholder:text-[#8A3D52]/65 focus:outline-none focus:border-[#8F2442]"
                  />
                </div>

                {savedIndex !== null && (
                  <button
                    type="button"
                    onClick={() => {
                      setCurrentIndex(savedIndex);
                      setMode("slide");
                    }}
                    className="rounded-full glass-soft px-3.5 py-2 text-xs text-[#8F2442] font-semibold hover:border-[#8F2442] cursor-pointer"
                  >
                    Return to #{REASONS[savedIndex]?.id}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleClearProgress}
                  className="inline-flex items-center gap-1 rounded-full glass-soft px-3 py-2 text-xs text-[#9E2546] hover:border-[#8F2442] cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Clear Progress</span>
                </button>
              </div>
            </div>

            {pagedGridItems.length === 0 ? (
              <div className="glass-romantic rounded-2xl p-12 text-center">
                <p className="font-editorial italic text-base text-[#6E263A]">
                  {mode === "favourites"
                    ? "You haven't favourited any reasons yet, tap the heart on any slide!"
                    : "No reasons match that search."}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {pagedGridItems.map((item) => {
                  const isFav = favouriteIds.includes(item.id);
                  const idxInReasons = REASONS.findIndex((r) => r.id === item.id);
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => {
                        if (idxInReasons !== -1) {
                          setActiveMilestone(null);
                          setCurrentIndex(idxInReasons);
                          persistIndex(idxInReasons);
                          setMode("slide");
                        }
                      }}
                      className="text-left glass-romantic rounded-2xl p-5 hover:border-[#8F2442] hover:-translate-y-0.5 transition-all cursor-pointer flex flex-col justify-between min-h-[135px]"
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[11px] uppercase tracking-[0.2em] text-[#9E2546] font-semibold">
                          REASON {String(item.id).padStart(3, "0")}
                        </span>
                        {isFav && (
                          <Heart className="w-3.5 h-3.5 text-[#B83B5E] fill-[#B83B5E]" />
                        )}
                      </div>
                      <p className="font-editorial italic text-xl text-[#4B1424] leading-snug">
                        “{item.text}”
                      </p>
                    </button>
                  );
                })}
              </div>
            )}

            {/* Grid Pagination */}
            {totalGridPages > 1 && (
              <div className="flex items-center justify-center gap-3 pt-4">
                <button
                  type="button"
                  disabled={safeGridPage <= 1}
                  onClick={() => setGridPage((p) => Math.max(1, p - 1))}
                  className="rounded-full glass-soft px-4 py-2 text-xs text-[#4B1424] disabled:opacity-35 cursor-pointer"
                >
                  Previous Grid Page
                </button>
                <span className="text-xs text-[#8F2442] font-semibold">
                  Page {safeGridPage} of {totalGridPages}
                </span>
                <button
                  type="button"
                  disabled={safeGridPage >= totalGridPages}
                  onClick={() =>
                    setGridPage((p) => Math.min(totalGridPages, p + 1))
                  }
                  className="rounded-full glass-soft px-4 py-2 text-xs text-[#4B1424] disabled:opacity-35 cursor-pointer"
                >
                  Next Grid Page
                </button>
              </div>
            )}
          </section>
        )}
      </div>
    </div>
  );
}
