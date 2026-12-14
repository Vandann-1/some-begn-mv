"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowRight,
  BookOpen,
  Clock,
  Heart,
  KeyRound,
  MailOpen,
  Sparkles,
} from "lucide-react";
import { CHAPTER_1_OPENING } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";
import { CinematicIntro } from "@/components/opening/CinematicIntro";
import { AutoTypedLetter, TypewriterText } from "@/components/animations/TypewriterText";

type InvitationState = "initial" | "need_time" | "opening" | "letter_open";

const INVITATION_LINES = [
  "Me tumhe kuch dikhana chahta hu.",
  "Isme meri feelings hain,\nmeri memories hain,\nmeri galtiyon ka realisation hai,\naur woh saari chhoti chhoti baatein hain\njo shayad me hamesha properly express nahi kar paaya.",
  "Ye website sirf dekhne ke liye nahi,\nbalki har ek chapter ko feel karne ke liye banayi hai.",
  "Jab tum comfortable ho tab padhna.",
];

export function OpeningExperience() {
  const {
    introCompleted,
    completeIntro,
    resetIntro,
    markChapterVisited,
    setIsDrawerOpen,
    animationsPaused,
    skipAnimations,
    sfxEnabled,
    lastVisitedChapter,
  } = useExperience();

  const [state, setState] = useState<InvitationState>("initial");
  const heartAsset = getAsset("heart-offering");

  const handleOpenHeart = () => {
    markChapterVisited(1);
    playSoftChime("envelope", sfxEnabled);
    if (animationsPaused || skipAnimations) {
      setState("letter_open");
      return;
    }
    setState("opening");
    setTimeout(() => {
      setState("letter_open");
    }, 1050);
  };

  const handleNeedTime = () => {
    markChapterVisited(1);
    setState("need_time");
  };

  if (!introCompleted) {
    return <CinematicIntro onComplete={completeIntro} />;
  }

  return (
    <section className="min-h-[calc(100vh-3.5rem)] flex flex-col justify-center px-4 sm:px-8 py-10 sm:py-16">
      <div className="max-w-4xl mx-auto w-full">
        {/* Dedication Ribbon */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <span className="inline-flex items-center gap-2 rounded-full border border-[#C96B84]/45 bg-[#FADCE4]/90 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#6B1830] font-semibold">
            18 December 2026 • 2 Years, 1000 Feelings, One Story
          </span>
          <button
            type="button"
            onClick={resetIntro}
            className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3 py-1.5 text-[11px] text-[#8F2442] hover:text-[#4B1424] transition-colors cursor-pointer"
          >
            <KeyRound className="w-3 h-3" />
            <span>Replay Heart Lock</span>
          </button>
        </div>

        <AnimatePresence mode="wait" initial={false}>
          {(state === "initial" || state === "need_time") && (
            <motion.div
              key="intro-card"
              initial={{ opacity: 1, y: 0 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.45 }}
              className="relative glass-romantic rounded-3xl px-6 py-10 sm:px-12 sm:py-14 text-center"
            >
              {/* Wax seal crest */}
              <div className="mx-auto mb-6 w-16 h-16 rounded-full wax-seal flex items-center justify-center text-[#FBF0E2] border border-[#D894A5]/60">
                <Heart className="w-6 h-6 fill-[#F7C2D0]/45" />
              </div>

              <p className="font-editorial italic text-xs uppercase tracking-[0.28em] text-[#9E2546] font-semibold mb-2">
                Opening Invitation • For Muskaan
              </p>

              <h1 className="font-editorial italic text-4xl sm:text-6xl font-semibold text-[#6B1830] tracking-tight gold-glow-text">
                {CHAPTER_1_OPENING.heading}
              </h1>

              <TypewriterText
                text={CHAPTER_1_OPENING.subheading}
                speedMs={30}
                className="mt-2 font-handwriting text-3xl sm:text-4xl text-[#8F2442]"
              />

              <BotanicalDivider />

              <div className="max-w-2xl mx-auto text-center">
                <AutoTypedLetter
                  paragraphs={INVITATION_LINES}
                  speedMs={14}
                  paragraphClassName="font-editorial italic text-xl sm:text-2xl leading-[1.8] text-[#4B1424]"
                />
              </div>

              {state === "need_time" && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="mt-8 max-w-xl mx-auto rounded-2xl cream-card px-6 py-5"
                >
                  <p className="font-handwriting text-2xl sm:text-[26px] leading-snug text-[#6B1830]">
                    “{CHAPTER_1_OPENING.waitMessage}”
                  </p>
                </motion.div>
              )}

              <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={handleOpenHeart}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-7 py-4 text-xs sm:text-sm font-bold tracking-[0.14em] uppercase hover:brightness-110 transition-all shadow-[0_12px_28px_rgba(143,36,66,0.28)] cursor-pointer"
                >
                  <MailOpen className="w-4 h-4" />
                  <span>YES, I&apos;LL READ YOUR HEART</span>
                </button>

                {state !== "need_time" && (
                  <button
                    type="button"
                    onClick={handleNeedTime}
                    className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C96B84]/45 bg-[#FADCE4]/85 text-[#5C1A2D] px-7 py-4 text-xs sm:text-sm font-medium tracking-[0.14em] uppercase hover:bg-[#F7CED9] transition-colors cursor-pointer"
                  >
                    <Clock className="w-4 h-4 text-[#9E2546]" />
                    <span>I NEED SOME TIME</span>
                  </button>
                )}
              </div>

              <div className="mt-8 pt-6 border-t border-[#C96B84]/25 flex flex-wrap items-center justify-center gap-4 text-xs text-[#6E263A]">
                <button
                  type="button"
                  onClick={() => setIsDrawerOpen(true)}
                  className="inline-flex items-center gap-1.5 hover:text-[#8F2442] underline underline-offset-4 cursor-pointer"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Browse all 13 chapters</span>
                </button>
                <span>•</span>
                <Link
                  href="/1001-reasons"
                  className="inline-flex items-center gap-1 hover:text-[#8F2442] underline underline-offset-4"
                >
                  <Sparkles className="w-3.5 h-3.5 text-[#9E2546]" />
                  <span>Explore 1001 Reasons</span>
                </Link>
                {lastVisitedChapter > 1 && (
                  <>
                    <span>•</span>
                    <button
                      type="button"
                      onClick={() => setIsDrawerOpen(true)}
                      className="text-[#8F2442] font-semibold hover:underline cursor-pointer"
                    >
                      Last visited: Chapter {String(lastVisitedChapter).padStart(2, "0")}
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          )}

          {state === "opening" && (
            <motion.div
              key="envelope-animation"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.45 }}
              className="max-w-lg mx-auto py-16 text-center"
            >
              <div className="relative mx-auto w-72 h-48 rounded-2xl bg-[#F9E6D2] border-2 border-[#C96B84]/55 shadow-[0_20px_50px_rgba(143,36,66,0.2)] overflow-hidden flex items-center justify-center">
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: 165 }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  style={{ transformOrigin: "top center" }}
                  className="absolute top-0 inset-x-0 h-24 bg-[#FADCE4] border-b border-[#C96B84]/45"
                />
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: -14, opacity: 1 }}
                  transition={{ delay: 0.35, duration: 0.6 }}
                  className="relative z-10 bg-[#FAF0DF] px-6 py-4 rounded-lg shadow-md border border-[#C96B84]/40"
                >
                  <p className="font-handwriting text-2xl text-[#6B1830]">
                    For Muskaan...
                  </p>
                </motion.div>
              </div>
              <p className="mt-6 font-editorial italic text-xs tracking-[0.26em] uppercase text-[#8F2442]">
                Breaking Wax Seal &amp; Opening Letter...
              </p>
            </motion.div>
          )}

          {state === "letter_open" && (
            <motion.div
              key="letter-revealed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 letter-paper rounded-3xl p-6 sm:p-10">
                <div className="flex items-center justify-between gap-2 mb-6">
                  <span className="border border-[#571F35]/35 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#571F35]">
                    {CHAPTER_1_OPENING.revealedLetter.dateStamp}
                  </span>
                  <span className="font-handwriting text-xl text-[#D88C9A]">
                    Opened With Care
                  </span>
                </div>

                <h2 className="font-handwriting text-3xl sm:text-4xl text-[#571F35] mb-5">
                  {CHAPTER_1_OPENING.revealedLetter.salutation}
                </h2>

                <AutoTypedLetter
                  paragraphs={CHAPTER_1_OPENING.revealedLetter.paragraphs}
                  speedMs={12}
                  paragraphClassName="font-editorial italic text-lg sm:text-xl leading-[1.85] text-[#4B1424]"
                  signature={CHAPTER_1_OPENING.revealedLetter.signOff}
                  signatureClassName="mt-8 font-handwriting text-3xl text-[#7A1B36]"
                />

                <div className="mt-8 pt-6 border-t border-[#C96B84]/30 flex flex-wrap items-center justify-between gap-4">
                  <button
                    type="button"
                    onClick={() => setState("initial")}
                    className="text-xs text-[#7A203A] hover:text-[#4B1424] underline underline-offset-4 cursor-pointer"
                  >
                    ← Back to invitation
                  </button>

                  <div className="flex flex-wrap gap-3">
                    <Link
                      href="/chapters/before-you-leave"
                      className="inline-flex items-center gap-2 rounded-full border border-[#8F2442]/35 px-4 py-2.5 text-xs font-semibold text-[#6B1830] hover:bg-[#FADCE4] transition-colors"
                    >
                      <span>Chapter 01</span>
                    </Link>
                    <Link
                      href="/chapters/two-years-one-story"
                      className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-6 py-3 text-xs sm:text-sm font-medium hover:brightness-110 transition-all shadow-md"
                    >
                      <span>Begin Chapter 02</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 flex flex-col items-center gap-6">
                <PolaroidCard
                  asset={heartAsset}
                  tilt="right"
                  className="max-w-xs sm:max-w-sm w-full"
                />
                <div className="cream-card rounded-2xl px-6 py-4 text-center max-w-xs">
                  <p className="font-handwriting text-2xl text-[#571F35]">
                    “Har page apni marzi aur apni speed se padhna. Koi jaldi nahi hai.”
                  </p>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
