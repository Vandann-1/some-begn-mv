"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Heart, MailOpen, Sparkles } from "lucide-react";
import {
  ANNIVERSARY_INVITE_CONTENT,
  APOLOGY_INTERACTION_CONTENT,
  APOLOGY_PAGE_CONTENT,
} from "@/data/emotionalJourney";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";

type EnvelopeStage = "sealed" | "opening" | "opened";

export function ApologyExperience() {
  const { setCalmMode, sfxEnabled, animationsPaused, skipAnimations } =
    useExperience();

  const [stage, setStage] = useState<EnvelopeStage>("sealed");
  const [visibleParagraphs, setVisibleParagraphs] = useState<number>(0);
  const [showFullLetter, setShowFullLetter] = useState<boolean>(false);
  const [acknowledged, setAcknowledged] = useState<boolean>(false);
  const [redirectingAnniversary, setRedirectingAnniversary] = useState<boolean>(false);

  useEffect(() => {
    setCalmMode(true);
    return () => setCalmMode(false);
  }, [setCalmMode]);

  const totalParagraphs = APOLOGY_PAGE_CONTENT.paragraphs.length;
  const isLetterComplete =
    animationsPaused ||
    skipAnimations ||
    showFullLetter ||
    visibleParagraphs >= totalParagraphs;

  useEffect(() => {
    if (stage !== "opened") return;
    if (animationsPaused || skipAnimations || showFullLetter) {
      setVisibleParagraphs(totalParagraphs);
      return;
    }
    if (visibleParagraphs >= totalParagraphs) return;

    const timer = setTimeout(
      () => {
        setVisibleParagraphs((prev) => prev + 1);
      },
      visibleParagraphs === 0 ? 400 : 850
    );

    return () => clearTimeout(timer);
  }, [
    stage,
    visibleParagraphs,
    totalParagraphs,
    animationsPaused,
    skipAnimations,
    showFullLetter,
  ]);

  const handleOpenEnvelope = () => {
    playSoftChime("envelope", sfxEnabled);
    if (animationsPaused || skipAnimations) {
      setStage("opened");
      setVisibleParagraphs(totalParagraphs);
      return;
    }
    setStage("opening");
    setTimeout(() => {
      setStage("opened");
      setVisibleParagraphs(1);
    }, 1000);
  };

  const handleAcknowledge = () => {
    if (acknowledged) return;
    playSoftChime("milestone", sfxEnabled);
    setAcknowledged(true);
  };

  const handleOpenAnniversary = () => {
    if (redirectingAnniversary) return;
    setRedirectingAnniversary(true);
    playSoftChime("sparkle", sfxEnabled);
    window.location.assign(ANNIVERSARY_INVITE_CONTENT.targetUrl);
  };

  return (
    <main className="relative min-h-screen w-full bg-[radial-gradient(circle_at_50%_14%,#FAD7E0_0%,#FBF0E1_48%,#F6CED9_100%)] text-[#4B1424]">
      {/* Soft Golden & Blush Ambient Light */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 overflow-hidden"
      >
        <div className="absolute top-[8%] left-1/2 -translate-x-1/2 w-[560px] h-[360px] rounded-full bg-[#F5D6B3]/40 blur-[140px]" />
      </div>

      {/* Subtle Back to Videos link */}
      <div className="relative z-30 max-w-4xl mx-auto px-4 sm:px-6 pt-5">
        <Link
          href="/videos"
          className="inline-flex items-center gap-1.5 rounded-full border border-[#C96B84]/35 bg-[#FBF0E2]/85 px-3.5 py-1.5 text-xs text-[#6E2238] hover:text-[#4B1424] hover:border-[#9E2546]/50 transition-colors"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#9E2546]" />
          <span className="font-editorial italic text-sm">Back to Videos</span>
        </Link>
      </div>

      <div className="relative z-20 max-w-3xl mx-auto px-4 sm:px-8 pt-8 pb-24">
        {/* Title */}
        <header className="text-center mb-10 sm:mb-12">
          <p className="font-editorial italic text-xs uppercase tracking-[0.28em] text-[#9E2546] font-semibold mb-3">
            From Vandan, With Honesty
          </p>
          <h1 className="font-editorial italic text-4xl sm:text-6xl font-semibold text-[#6B1830] tracking-wide gold-glow-text">
            {APOLOGY_PAGE_CONTENT.title}
          </h1>
          <p className="mt-3 font-editorial italic text-lg sm:text-xl text-[#6E263A] max-w-lg mx-auto">
            {APOLOGY_PAGE_CONTENT.subtitle}
          </p>
        </header>

        {/* PART 3: ENVELOPE & HANDWRITTEN LETTER */}
        <AnimatePresence mode="wait">
          {stage === "sealed" && (
            <motion.section
              key="apology-envelope-sealed"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.6 }}
              className="rounded-3xl border border-[#C96B84]/30 bg-gradient-to-br from-[#FBF0E2]/92 to-[#FADCE4]/88 backdrop-blur-md px-6 py-14 sm:px-12 sm:py-16 text-center shadow-[0_24px_65px_rgba(143,36,66,0.16)]"
            >
              {/* Single Beautiful Blush-Cream Envelope */}
              <div className="relative mx-auto w-72 sm:w-80 h-48 rounded-2xl bg-gradient-to-br from-[#FBEAD6] to-[#FAD8E2] border border-[#C96B84]/55 shadow-[0_18px_45px_rgba(143,36,66,0.18)] flex flex-col items-center justify-center overflow-hidden mb-8">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-24 border-b border-[#C96B84]/35 bg-gradient-to-b from-[#FDE2E9] to-[#F7CAD6]"
                  style={{ clipPath: "polygon(0 0, 100% 0, 50% 92%)" }}
                />
                <button
                  type="button"
                  onClick={handleOpenEnvelope}
                  aria-label="Open Vandan's apology letter"
                  className="relative z-10 mt-6 w-14 h-14 rounded-full wax-seal border border-[#D894A5]/60 flex items-center justify-center text-[#FBF0E2] hover:scale-105 transition-transform cursor-pointer"
                >
                  <Heart className="w-6 h-6 fill-[#F7C2D0]/45" />
                </button>
                <span className="relative z-10 mt-2 font-handwriting text-xl text-[#6B1830]">
                  For Muskaan
                </span>
              </div>

              <button
                type="button"
                onClick={handleOpenEnvelope}
                className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#B83B5E] via-[#9E294A] to-[#8F2442] text-[#FBF0E2] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] shadow-[0_12px_30px_rgba(143,36,66,0.28)] hover:brightness-110 transition-all cursor-pointer"
              >
                <MailOpen className="w-4 h-4" />
                <span className="font-editorial italic text-base">
                  {APOLOGY_PAGE_CONTENT.envelopeLabel}
                </span>
              </button>
            </motion.section>
          )}

          {stage === "opening" && (
            <motion.section
              key="apology-envelope-opening"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.45 }}
              className="py-16 text-center"
            >
              <div className="relative mx-auto w-72 sm:w-80 h-48 rounded-2xl bg-[#FBEAD6] border border-[#C96B84]/55 shadow-[0_22px_60px_rgba(143,36,66,0.22)] flex items-center justify-center overflow-hidden">
                <motion.div
                  initial={{ rotateX: 0 }}
                  animate={{ rotateX: 165 }}
                  transition={{ duration: 0.85, ease: "easeInOut" }}
                  style={{ transformOrigin: "top center" }}
                  className="absolute top-0 inset-x-0 h-24 bg-[#FAD4DF] border-b border-[#C96B84]/40"
                />
                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: -10, opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.55 }}
                  className="relative z-10 bg-[#FAF0DF] px-7 py-4 rounded-xl border border-[#C96B84]/45 shadow-md"
                >
                  <p className="font-handwriting text-2xl text-[#6B1830]">
                    {APOLOGY_PAGE_CONTENT.salutation}
                  </p>
                </motion.div>
              </div>
              <p className="mt-6 font-editorial italic text-sm uppercase tracking-[0.24em] text-[#8F2442]">
                Opening gently...
              </p>
            </motion.section>
          )}

          {stage === "opened" && (
            <motion.div
              key="apology-letter-and-next"
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-14"
            >
              {/* Warm Cream & Blush Handwritten Letter (No white!) */}
              <article className="letter-paper rounded-3xl px-6 py-9 sm:px-12 sm:py-14">
                <div className="flex flex-wrap items-center justify-between gap-3 mb-7 pb-4 border-b border-[#C96B84]/25">
                  <span className="font-editorial italic text-xs uppercase tracking-[0.22em] text-[#7A203A] font-semibold">
                    A Personal Letter • Without Excuses
                  </span>
                  {!isLetterComplete && (
                    <button
                      type="button"
                      onClick={() => setShowFullLetter(true)}
                      className="font-editorial italic text-xs uppercase tracking-[0.18em] text-[#8F2442] hover:text-[#4B1424] underline underline-offset-4 cursor-pointer"
                    >
                      Show full letter
                    </button>
                  )}
                </div>

                <h2 className="font-handwriting text-4xl sm:text-5xl text-[#7A1B36] mb-6">
                  {APOLOGY_PAGE_CONTENT.salutation}
                </h2>

                <div className="space-y-5">
                  {APOLOGY_PAGE_CONTENT.paragraphs.map((para, idx) => {
                    if (!isLetterComplete && idx >= visibleParagraphs) {
                      return null;
                    }
                    return (
                      <motion.p
                        key={idx}
                        initial={showFullLetter ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.65 }}
                        className="whitespace-pre-line font-editorial italic text-[20px] sm:text-[22px] leading-[1.82] text-[#4B1424] font-medium"
                      >
                        {para}
                      </motion.p>
                    );
                  })}
                </div>

                {isLetterComplete && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.8 }}
                    className="mt-10 pt-6 border-t border-[#C96B84]/25 font-handwriting text-3xl sm:text-4xl text-[#7A1B36] whitespace-pre-line leading-snug"
                  >
                    {APOLOGY_PAGE_CONTENT.signature}
                  </motion.p>
                )}
              </article>

              {/* PART 4: RESPECTFUL APOLOGY INTERACTION */}
              {isLetterComplete && (
                <motion.section
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.2 }}
                  className="rounded-3xl border border-[#C96B84]/30 bg-gradient-to-br from-[#FBF0E2]/92 to-[#FADCE4]/88 px-6 py-11 sm:px-10 sm:py-14 text-center shadow-[0_22px_60px_rgba(143,36,66,0.16)]"
                >
                  <motion.div
                    animate={
                      acknowledged
                        ? {
                            scale: [1, 1.15, 1.04],
                            boxShadow: [
                              "0 0 24px rgba(184,59,94,0.25)",
                              "0 0 52px rgba(217,107,136,0.5)",
                              "0 0 30px rgba(184,59,94,0.3)",
                            ],
                          }
                        : animationsPaused
                          ? {}
                          : { scale: [1, 1.07, 1] }
                    }
                    transition={{
                      duration: acknowledged ? 1.8 : 3.2,
                      repeat: acknowledged ? 0 : Infinity,
                      ease: "easeInOut",
                    }}
                    className="mx-auto mb-6 w-16 h-16 rounded-full wax-seal border border-[#D894A5]/60 flex items-center justify-center"
                  >
                    <Heart
                      className={`w-7 h-7 transition-colors duration-700 ${
                        acknowledged
                          ? "text-[#FBF0E2] fill-[#F7C2D0]"
                          : "text-[#FBF0E2] fill-[#F7C2D0]/45"
                      }`}
                    />
                  </motion.div>

                  <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#6B1830] mb-7">
                    {APOLOGY_INTERACTION_CONTENT.question}
                  </h2>

                  {!acknowledged ? (
                    <button
                      type="button"
                      onClick={handleAcknowledge}
                      className="inline-flex items-center justify-center gap-2.5 rounded-full bg-gradient-to-r from-[#B83B5E] via-[#9E294A] to-[#8F2442] text-[#FBF0E2] px-9 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] shadow-[0_12px_30px_rgba(143,36,66,0.28)] hover:brightness-110 transition-all cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-[#F7C2D0]/35" />
                      <span className="font-editorial italic text-base">
                        {APOLOGY_INTERACTION_CONTENT.buttonLabel}
                      </span>
                    </button>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.7 }}
                      className="max-w-xl mx-auto rounded-2xl border border-[#C96B84]/35 bg-[#F9E6D2]/90 px-6 py-6"
                    >
                      <p className="font-editorial italic text-xl sm:text-2xl leading-relaxed text-[#4B1424]">
                        “{APOLOGY_INTERACTION_CONTENT.acknowledgedMessage}”
                      </p>
                    </motion.div>
                  )}
                </motion.section>
              )}

              {/* PART 5: SEPARATE OPTIONAL ANNIVERSARY JOURNEY INVITE */}
              {isLetterComplete && (
                <motion.section
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.75, delay: 0.35 }}
                  className="rounded-3xl border border-[#C96B84]/35 bg-gradient-to-b from-[#FADCE4]/90 to-[#F9E6D2]/92 px-6 py-11 sm:px-12 sm:py-14 text-center shadow-[0_22px_60px_rgba(143,36,66,0.16)]"
                >
                  <p className="font-editorial italic text-xs uppercase tracking-[0.26em] text-[#9E2546] font-semibold mb-3">
                    {ANNIVERSARY_INVITE_CONTENT.subtitle}
                  </p>

                  <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#6B1830] mb-6">
                    {ANNIVERSARY_INVITE_CONTENT.heading}
                  </h2>

                  <div className="space-y-4 max-w-lg mx-auto mb-9">
                    {ANNIVERSARY_INVITE_CONTENT.paragraphs.map((p, idx) => (
                      <p
                        key={idx}
                        className="whitespace-pre-line font-editorial italic text-lg sm:text-xl leading-[1.8] text-[#4B1424]"
                      >
                        {p}
                      </p>
                    ))}
                  </div>

                  <a
                    href={ANNIVERSARY_INVITE_CONTENT.targetUrl}
                    onClick={(e) => {
                      e.preventDefault();
                      handleOpenAnniversary();
                    }}
                    className="group inline-flex items-center justify-center gap-3 rounded-full bg-gradient-to-r from-[#B83B5E] via-[#9E294A] to-[#8F2442] text-[#FBF0E2] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] shadow-[0_12px_30px_rgba(143,36,66,0.28)] hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Sparkles className="w-4 h-4 text-[#F9D6B5]" />
                    <span className="font-editorial italic text-base">
                      {redirectingAnniversary
                        ? "OPENING OUR LITTLE UNIVERSE..."
                        : ANNIVERSARY_INVITE_CONTENT.buttonLabel}
                    </span>
                    <ArrowRight className="w-4 h-4 text-[#F9D6B5] group-hover:translate-x-1 transition-transform" />
                  </a>
                </motion.section>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </main>
  );
}
