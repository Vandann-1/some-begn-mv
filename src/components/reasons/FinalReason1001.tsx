"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, Heart, Sparkles } from "lucide-react";
import { FINAL_1001_LETTER_PARAGRAPHS, ReasonItem } from "@/data/reasons";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { WaxSeal } from "@/components/shared/WaxSeal";
import { FloatingPetals } from "@/components/animations/FloatingPetals";
import { AutoTypedLetter, TypewriterText } from "@/components/animations/TypewriterText";

interface FinalReason1001Props {
  reason: ReasonItem;
  onPrev: () => void;
}

export function FinalReason1001({ reason, onPrev }: FinalReason1001Props) {
  const [envelopeOpened, setEnvelopeOpened] = useState(false);
  const { animationsPaused, sfxEnabled } = useExperience();

  const handleOpen = () => {
    playSoftChime("milestone", sfxEnabled);
    setEnvelopeOpened(true);
  };

  return (
    <div className="relative py-6">
      <FloatingPetals intensity="celebration" />

      {/* Soft blush-cream ambient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 bg-[#FADCE4]/40 z-0 transition-opacity duration-1000"
      />

      <div className="relative z-10 max-w-3xl mx-auto">
        <AnimatePresence mode="wait">
          {!envelopeOpened ? (
            <motion.div
              key="1001-envelope"
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.04 }}
              transition={{ duration: 0.65 }}
              className="glass-romantic rounded-[2rem] p-8 sm:p-14 text-center border-2 border-[#C96B84]/55 shadow-[0_24px_75px_rgba(143,36,66,0.2)]"
            >
              <motion.div
                animate={animationsPaused ? {} : { scale: [1, 1.12, 1] }}
                transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto mb-6 w-20 h-20 rounded-full wax-seal flex items-center justify-center border-2 border-[#F9D6B5]"
              >
                <Heart className="w-8 h-8 text-[#FBF0E2] fill-[#F7C2D0]/50" />
              </motion.div>

              <p className="font-editorial italic text-xs uppercase tracking-[0.3em] text-[#9E2546] font-semibold mb-2">
                The Final Surprise • Reason 1001
              </p>

              <h2 className="font-editorial italic text-4xl sm:text-5xl font-semibold text-[#6B1830] gold-glow-text mb-4">
                One Last Envelope For You
              </h2>

              <p className="font-editorial italic text-base sm:text-lg text-[#6E263A] max-w-md mx-auto mb-4">
                Har reason ke aakhir mein sabse zaroori aur sabse sachchi baat is aakhiri envelope mein rakhi hai.
              </p>

              <WaxSeal
                monogram="1001"
                label="Open Reason 1001 Envelope"
                onBreak={handleOpen}
              />

              <div className="mt-6">
                <button
                  type="button"
                  onClick={onPrev}
                  className="inline-flex items-center gap-1.5 text-xs text-[#7A203A] hover:text-[#4B1424] cursor-pointer"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                  <span>Back to Reason 1000</span>
                </button>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="1001-revealed"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75 }}
              className="space-y-8"
            >
              <div className="glass-romantic rounded-[2rem] p-7 sm:p-11 text-center border-2 border-[#C96B84]/55">
                <span className="inline-flex items-center gap-2 rounded-full bg-[#8F2442] text-[#FBF0E2] px-4 py-1 text-xs font-bold uppercase tracking-[0.24em] mb-5">
                  <Sparkles className="w-3.5 h-3.5" />
                  REASON 1001
                </span>

                <TypewriterText
                  as="h2"
                  text={`“${reason.text}”`}
                  speedMs={22}
                  className="font-editorial italic text-3xl sm:text-5xl font-semibold text-[#6B1830] leading-tight gold-glow-text"
                />

                <TypewriterText
                  text="“You're Muskaan. And that's already enough.”"
                  speedMs={22}
                  delayMs={900}
                  className="mt-4 font-handwriting text-3xl text-[#8F2442]"
                />
              </div>

              <article className="letter-paper rounded-3xl p-7 sm:p-11">
                <p className="font-handwriting text-3xl sm:text-4xl text-[#7A1B36] mb-5">
                  Dil Se Ek Aakhiri Baat,
                </p>

                <AutoTypedLetter
                  paragraphs={FINAL_1001_LETTER_PARAGRAPHS}
                  speedMs={11}
                  paragraphClassName="font-editorial italic text-lg sm:text-xl leading-[1.85] text-[#4B1424]"
                  signature="With love & accountability, Vandan"
                  signatureClassName="mt-8 pt-5 border-t border-[#C96B84]/30 font-handwriting text-3xl text-[#7A1B36]"
                />

                <div className="mt-4 flex justify-end">
                  <button
                    type="button"
                    onClick={onPrev}
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#8F2442]/35 px-4 py-2 text-xs font-semibold text-[#6B1830] hover:bg-[#FADCE4] cursor-pointer"
                  >
                    <ChevronLeft className="w-3.5 h-3.5" />
                    <span>Previous Reason</span>
                  </button>
                </div>
              </article>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
