"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Heart, RotateCcw } from "lucide-react";
import { CONFESSION_CONTENT } from "@/data/emotionalJourney";
import { useExperience } from "@/context/ExperienceContext";

export function ConfessionOpening() {
  const router = useRouter();
  const { animationsPaused, skipAnimations, setCalmMode } = useExperience();

  const lines = useMemo(() => {
    const result: { text: string; stanzaEnd: boolean }[] = [];
    CONFESSION_CONTENT.stanzas.forEach((stanza) => {
      const parts = stanza.split("\n");
      parts.forEach((line, idx) => {
        result.push({
          text: line,
          stanzaEnd: idx === parts.length - 1,
        });
      });
    });
    return result;
  }, []);

  const [activeLineIdx, setActiveLineIdx] = useState(0);
  const [typedChars, setTypedChars] = useState(0);
  const [showAll, setShowAll] = useState(false);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const bottomRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setCalmMode(false);
  }, [setCalmMode]);

  const instantMode = animationsPaused || skipAnimations || showAll;
  const isFinished = instantMode || activeLineIdx >= lines.length;

  useEffect(() => {
    if (instantMode) {
      setActiveLineIdx(lines.length);
      return;
    }

    if (activeLineIdx >= lines.length) return;

    const current = lines[activeLineIdx];
    const typingSpeedMs = activeLineIdx === 0 ? 52 : 24;

    const interval = setInterval(() => {
      setTypedChars((prev) => {
        const next = prev + 1;
        if (next >= current.text.length) {
          clearInterval(interval);
          const pauseMs = current.stanzaEnd ? 680 : 280;
          setTimeout(() => {
            setTypedChars(0);
            setActiveLineIdx((idx) => idx + 1);
          }, pauseMs);
          return current.text.length;
        }
        return next;
      });
    }, typingSpeedMs);

    return () => clearInterval(interval);
  }, [activeLineIdx, lines, instantMode]);

  useEffect(() => {
    if (activeLineIdx > 4 && activeLineIdx < lines.length && bottomRef.current) {
      bottomRef.current.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [activeLineIdx, lines.length]);

  const handleContinue = () => {
    if (isTransitioning) return;
    setIsTransitioning(true);
    setTimeout(() => {
      router.push("/videos");
    }, 550);
  };

  const handleReplay = () => {
    setShowAll(false);
    setTypedChars(0);
    setActiveLineIdx(0);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <main className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(circle_at_50%_18%,#FAD7E0_0%,#FBF0E1_48%,#F6CED9_100%)] text-[#4B1424]">
      {/* Warm pink & cream romantic ambient halos */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute top-[10%] left-1/2 -translate-x-1/2 w-[540px] h-[540px] rounded-full bg-[#F4AFC1]/35 blur-[130px]" />
        <div className="absolute bottom-[-120px] left-1/2 -translate-x-1/2 w-[620px] h-[360px] rounded-full bg-[#F5D6B3]/40 blur-[140px]" />
      </div>

      <motion.div
        animate={{ opacity: isTransitioning ? 0 : 1 }}
        transition={{ duration: 0.5 }}
        className="relative z-20 min-h-screen flex flex-col items-center justify-center px-5 sm:px-8 pt-20 pb-16"
      >
        <div className="w-full max-w-2xl mx-auto">
          {/* Subtle glowing love heart */}
          <div className="flex flex-col items-center text-center mb-10">
            <motion.div
              animate={
                animationsPaused
                  ? {}
                  : {
                      scale: [1, 1.09, 1],
                      boxShadow: [
                        "0 0 24px rgba(184,59,94,0.22)",
                        "0 0 42px rgba(217,107,136,0.42)",
                        "0 0 24px rgba(184,59,94,0.22)",
                      ],
                    }
              }
              transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
              className="w-16 h-16 rounded-full wax-seal border border-[#D894A5]/60 flex items-center justify-center mb-5"
            >
              <Heart className="w-7 h-7 text-[#FBF0E2] fill-[#F7C2D0]/55" />
            </motion.div>

            <span className="font-editorial italic text-xs uppercase tracking-[0.28em] text-[#8F2442] font-semibold">
              {CONFESSION_CONTENT.eyebrow}
            </span>
          </div>

          {/* Warm cream & blush confession card with proper italic prose */}
          <div className="rounded-3xl border border-[#C96B84]/30 bg-gradient-to-br from-[#FBF0E2]/92 to-[#FADCE4]/88 backdrop-blur-md px-6 py-8 sm:px-11 sm:py-12 shadow-[0_24px_65px_rgba(143,36,66,0.16)]">
            <div className="flex items-center justify-end mb-4">
              {!isFinished ? (
                <button
                  type="button"
                  onClick={() => setShowAll(true)}
                  className="font-editorial italic text-xs uppercase tracking-[0.18em] text-[#8F2442] hover:text-[#4B1424] underline underline-offset-4 transition-colors cursor-pointer"
                >
                  Show all lines
                </button>
              ) : (
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 font-editorial italic text-xs uppercase tracking-[0.18em] text-[#8F2442] hover:text-[#4B1424] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3 h-3" />
                  <span>Read again</span>
                </button>
              )}
            </div>

            <div className="space-y-1.5">
              {lines.map((line, idx) => {
                if (!instantMode && idx > activeLineIdx) return null;

                const visibleText =
                  instantMode || idx < activeLineIdx
                    ? line.text
                    : line.text.slice(0, typedChars);
                const isTypingThisLine = !instantMode && idx === activeLineIdx;
                const isHeadingLine = idx === 0;

                return (
                  <motion.p
                    key={idx}
                    initial={instantMode ? false : { opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35 }}
                    className={`font-editorial italic ${
                      isHeadingLine
                        ? "text-4xl sm:text-5xl font-semibold text-[#7A1B36] gold-glow-text mb-6"
                        : "text-[20px] sm:text-[23px] leading-[1.75] text-[#4B1424] font-medium"
                    } ${line.stanzaEnd && !isHeadingLine ? "pb-4" : ""}`}
                  >
                    {visibleText}
                    {isTypingThisLine && (
                      <span
                        aria-hidden="true"
                        className="inline-block w-[2px] h-[1em] align-middle ml-1 bg-[#B83B5E] animate-pulse"
                      />
                    )}
                  </motion.p>
                );
              })}
            </div>

            <div ref={bottomRef} />

            <AnimatePresence>
              {isFinished && (
                <motion.div
                  initial={{ opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.7, delay: 0.25 }}
                  className="mt-10 pt-8 border-t border-[#C96B84]/25 flex flex-col items-center text-center"
                >
                  <button
                    type="button"
                    onClick={handleContinue}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#B83B5E] via-[#9E294A] to-[#8F2442] text-[#FBF0E2] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] shadow-[0_12px_30px_rgba(143,36,66,0.28)] hover:brightness-110 transition-all cursor-pointer"
                  >
                    <span className="font-editorial italic text-sm sm:text-base tracking-[0.14em]">
                      {CONFESSION_CONTENT.buttonLabel}
                    </span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </main>
  );
}
