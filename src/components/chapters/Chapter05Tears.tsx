"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CHAPTER_5_CONTENT } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";
import { FunnyMemory } from "@/components/videos/FunnyMemory";
import { WaxSeal } from "@/components/shared/WaxSeal";
import { AutoTypedLetter, TypewriterText } from "@/components/animations/TypewriterText";

export function Chapter05Tears() {
  const { animationsPaused, skipAnimations, sfxEnabled } = useExperience();
  const lateNightVideo = getAsset("late-night-intezaar-video");
  const [sealBroken, setSealBroken] = useState(false);

  const handleBreakSeal = () => {
    playSoftChime("envelope", sfxEnabled);
    setSealBroken(true);
  };

  return (
    <div className="space-y-12">
      {/* Cinematic Quote Banner */}
      <ScrollReveal>
        <div className="relative overflow-hidden glass-romantic rounded-3xl px-6 py-12 sm:px-12 sm:py-16">
          {!animationsPaused && !skipAnimations && (
            <motion.div
              aria-hidden="true"
              animate={{ scale: [1, 1.15, 1], opacity: [0.18, 0.34, 0.18] }}
              transition={{ duration: 9, repeat: Infinity, ease: "easeInOut" }}
              className="pointer-events-none absolute -top-24 -right-24 w-80 h-80 rounded-full bg-[#D88C9A]/35 blur-3xl"
            />
          )}
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            <span className="inline-block text-[10px] uppercase tracking-[0.28em] text-[#9E2546] mb-4">
              Unspoken Pain • Realization
            </span>
            <TypewriterText
              as="blockquote"
              text={`“${CHAPTER_5_CONTENT.quote}”`}
              speedMs={18}
              className="font-editorial italic text-2xl sm:text-4xl leading-[1.45] text-[#6B1830] gold-glow-text"
            />
          </div>
        </div>
      </ScrollReveal>

      {/* Wax Seal Envelope -> Letter + Video */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <AnimatePresence mode="wait">
            {!sealBroken ? (
              <motion.div
                key="sealed-envelope"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                className="glass-romantic rounded-3xl p-8 sm:p-12 text-center"
              >
                <p className="text-xs uppercase tracking-[0.24em] text-[#9E2546] mb-2">
                  Sealed Letter • Chapter 05
                </p>
                <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424] mb-3">
                  The Tears I Didn&apos;t Understand
                </h2>
                <p className="text-sm sm:text-base text-[#6E263A] max-w-md mx-auto mb-4">
                  Is envelope ke andar ek sincere khat hai, bina kisi drama ke, sirf woh ehsaas jo mujhe pehle samajh aana chahiye tha.
                </p>

                <WaxSeal
                  monogram="05"
                  label="Break Wax Seal To Open Letter"
                  onBreak={handleBreakSeal}
                />
              </motion.div>
            ) : (
              <motion.article
                key="opened-letter"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.65 }}
                className="letter-paper rounded-3xl p-6 sm:p-10 space-y-5 text-base sm:text-[17px] leading-[1.9]"
              >
                <div className="flex items-center justify-between pb-4 border-b border-[#D88C9A]/30">
                  <span className="border border-[#571F35]/35 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#6B1830] font-semibold">
                    Wax Seal Broken • Sincere Letter
                  </span>
                  <button
                    type="button"
                    onClick={() => setSealBroken(false)}
                    className="text-xs text-[#6B1830]/70 underline cursor-pointer"
                  >
                    Re-seal
                  </button>
                </div>

                <p className="font-handwriting text-3xl text-[#6B1830]">
                  Muskaan,
                </p>

                <AutoTypedLetter
                  paragraphs={CHAPTER_5_CONTENT.paragraphs}
                  speedMs={11}
                  paragraphClassName="text-base sm:text-[17px] leading-[1.9] text-[#4B1424]"
                  signature="Vandan"
                  signatureClassName="pt-4 font-handwriting text-3xl text-[#6B1830]"
                />
              </motion.article>
            )}
          </AnimatePresence>
        </div>

        <ScrollReveal delay={0.1} className="lg:col-span-5 space-y-6">
          <FunnyMemory
            asset={lateNightVideo}
            badge="Late-Night Reflection"
            caption="12:17 AM, Jab poori duniya so jaati hai, tab sirf tera intezaar aur apni galtiyon ka ehsaas jaagta hai."
            autoPlayMuted={true}
          />
          <HandwrittenNote stamp="12:17 AM" tilt="left">
            {CHAPTER_5_CONTENT.handwrittenNote}
          </HandwrittenNote>
        </ScrollReveal>
      </div>
    </div>
  );
}
