"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import { CHAPTER_13_CLOSING } from "@/data/letters";
import { TIMELINE_MOMENTS } from "@/data/memories";
import { getAsset } from "@/data/assets";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FloatingPetals } from "@/components/animations/FloatingPetals";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";
import { WaxSeal } from "@/components/shared/WaxSeal";
import { AutoTypedLetter, TypewriterText } from "@/components/animations/TypewriterText";

export function Chapter13Anniversary() {
  const heartOffering = getAsset("heart-offering");
  const roseProposal = getAsset("rose-proposal");
  const { animationsPaused, sfxEnabled } = useExperience();
  const [finalOpened, setFinalOpened] = useState(false);

  const handleOpenFinal = () => {
    playSoftChime("milestone", sfxEnabled);
    setFinalOpened(true);
  };

  return (
    <div className="space-y-14">
      <FloatingPetals intensity="celebration" />

      {/* Full-Screen Cinematic Anniversary Dedication Banner */}
      <ScrollReveal>
        <section className="glass-romantic rounded-3xl px-6 py-14 sm:px-12 sm:py-20 text-center relative overflow-hidden border border-[#C96B84]/50">
          <div className="relative z-10 max-w-3xl mx-auto">
            {/* Glowing Pulsing Heart */}
            <motion.div
              animate={animationsPaused ? {} : { scale: [1, 1.1, 1] }}
              transition={{ duration: 2.6, repeat: Infinity, ease: "easeInOut" }}
              className="mx-auto mb-6 w-16 h-16 rounded-full wax-seal flex items-center justify-center border border-[#C96B84]/60"
            >
              <Heart className="w-7 h-7 text-[#FBF0E2] fill-[#F7C2D0]/50" />
            </motion.div>

            <span className="inline-block border border-[#C96B84]/60 px-4 py-1.5 rounded-full text-[11px] uppercase tracking-[0.28em] text-[#9E2546] mb-6">
              18 December 2024, 18 December 2026
            </span>

            <TypewriterText
              as="h2"
              text="HAPPY 2 YEARS, MUSKAAN"
              speedMs={30}
              className="font-editorial italic text-4xl sm:text-6xl font-semibold text-[#4B1424] gold-glow-text tracking-wide mb-5"
            />

            <TypewriterText
              text={"Two years of memories\nA thousand feelings\nAnd a story that will always be special to me."}
              speedMs={20}
              delayMs={750}
              className="font-editorial italic text-xl sm:text-3xl text-[#6E263A] leading-relaxed"
            />
          </div>
        </section>
      </ScrollReveal>

      {/* Paired Photographs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 max-w-2xl mx-auto">
        <ScrollReveal>
          <PolaroidCard
            asset={roseProposal}
            caption="Jahan se humari kahani shuru hui..."
            tilt="left"
          />
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <PolaroidCard
            asset={heartOffering}
            caption="...aur aaj 2 saal baad bhi dil se teri kadar."
            tilt="right"
          />
        </ScrollReveal>
      </div>

      {/* Brief Timeline Recap */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-8">
          <p className="text-center text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold mb-4">
            Our Journey Recap
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {TIMELINE_MOMENTS.slice(0, 3).map((m) => (
              <div
                key={m.id}
                className="rounded-2xl bg-[#FADCE4]/85 border border-[#C96B84]/20 p-4"
              >
                <span className="text-[10px] uppercase tracking-[0.18em] text-[#9E2546]">
                  {m.dateLabel}
                </span>
                <p className="font-editorial italic text-xl font-semibold text-[#4B1424] mt-1">
                  {m.title}
                </p>
              </div>
            ))}
          </div>
        </div>
      </ScrollReveal>

      <BotanicalDivider label="Final Envelope" />

      {/* Final Animated Envelope */}
      <AnimatePresence mode="wait">
        {!finalOpened ? (
          <motion.div
            key="final-sealed"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="glass-romantic rounded-3xl p-8 sm:p-12 max-w-2xl mx-auto text-center"
          >
            <p className="text-xs uppercase tracking-[0.25em] text-[#9E2546] mb-2">
              18 December Finale
            </p>
            <h3 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424] mb-3">
              One Final Letter For You
            </h3>
            <p className="text-sm text-[#6E263A] max-w-md mx-auto mb-4">
              Bina kisi expectation ya pressure ke, bas do saalon ke naam aakhiri shabd.
            </p>
            <WaxSeal
              monogram="2 YRS"
              label="Open Final Anniversary Envelope"
              onBreak={handleOpenFinal}
            />
          </motion.div>
        ) : (
          <motion.article
            key="final-opened"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="letter-paper rounded-3xl p-7 sm:p-12 md:p-14 max-w-3xl mx-auto"
          >
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#D88C9A]/30">
              <span className="border border-[#571F35]/35 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#6B1830] font-semibold">
                18 December 2026 • Final Dedication
              </span>
              <Heart className="w-5 h-5 text-[#9E2546] fill-[#F7DDE5]" />
            </div>

            <AutoTypedLetter
              paragraphs={[
                ...CHAPTER_13_CLOSING.anniversaryLetter,
                ...CHAPTER_13_CLOSING.closingMessage.slice(0, -1),
              ]}
              speedMs={11}
              paragraphClassName="text-base sm:text-[17px] leading-[1.9] text-[#4B1424]"
              signature={
                CHAPTER_13_CLOSING.closingMessage[
                  CHAPTER_13_CLOSING.closingMessage.length - 1
                ]
              }
              signatureClassName="mt-6 pt-5 border-t border-[#D88C9A]/30 font-handwriting text-4xl text-[#6B1830] whitespace-pre-line"
            />

            <div className="mt-10 pt-6 border-t border-[#D88C9A]/30 flex flex-wrap items-center justify-between gap-4">
              <Link
                href="/1001-reasons"
                className="inline-flex items-center gap-2 rounded-full bg-[#8F2442] text-[#FBF0E2] px-6 py-3 text-xs sm:text-sm font-medium hover:bg-[#731B34] transition-colors shadow-md"
              >
                <Sparkles className="w-4 h-4 text-[#F9D6B5]" />
                <span>Explore 1001 Reasons (Slide by Slide)</span>
              </Link>

              <Link
                href="/anniversary"
                className="text-xs text-[#6B1830] underline underline-offset-4"
              >
                Return to Anniversary Home
              </Link>
            </div>
          </motion.article>
        )}
      </AnimatePresence>
    </div>
  );
}
