"use client";

import React, { useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Mail, MailOpen, X } from "lucide-react";
import { OPEN_WHEN_ENVELOPES } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { OpenWhenEnvelope } from "@/types";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { FunnyMemory } from "@/components/videos/FunnyMemory";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { AutoTypedLetter } from "@/components/animations/TypewriterText";

// Display labels matching Section 6 while preserving complete letter content
const ENVELOPE_DISPLAY_TITLES: Record<string, string> = {
  "feel-low": "Open when you're sad.",
  "miss-me": "Open when you miss me.",
  "remember-us": "Open when you need a smile.",
  "angry": "Open when you're angry with me.",
  "reassurance": "Open when you need to remember how special you are.",
};

const ORDERED_IDS = ["feel-low", "miss-me", "remember-us", "angry", "reassurance"];

export function Chapter11OpenWhen() {
  const { sfxEnabled } = useExperience();
  const [openedIds, setOpenedIds] = useState<string[]>([]);
  const [activeEnvelope, setActiveEnvelope] = useState<OpenWhenEnvelope | null>(
    null
  );
  const scrollPositions = useRef<Record<string, number>>({});
  const modalBodyRef = useRef<HTMLDivElement | null>(null);

  const orderedEnvelopes = ORDERED_IDS.map((id) =>
    OPEN_WHEN_ENVELOPES.find((e) => e.id === id)
  ).filter((e): e is OpenWhenEnvelope => Boolean(e));

  const openEnvelope = (env: OpenWhenEnvelope) => {
    playSoftChime("envelope", sfxEnabled);
    if (!openedIds.includes(env.id)) {
      setOpenedIds((prev) => [...prev, env.id]);
    }
    setActiveEnvelope(env);
    requestAnimationFrame(() => {
      if (modalBodyRef.current) {
        modalBodyRef.current.scrollTop = scrollPositions.current[env.id] ?? 0;
      }
    });
  };

  const closeEnvelope = () => {
    if (activeEnvelope && modalBodyRef.current) {
      scrollPositions.current[activeEnvelope.id] = modalBodyRef.current.scrollTop;
    }
    setActiveEnvelope(null);
  };

  return (
    <div className="space-y-12">
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-8 text-center max-w-2xl mx-auto">
          <p className="text-base sm:text-lg leading-relaxed text-[#4B1424]">
            Har din ek jaisa nahi hota, Muskaan. Isliye alag-alag moments ke liye ye paanch secret envelopes banaye hain. Jab jaisa mehsoos ho, waisa envelope khol lena, tumhari reading position bhi yaad rakhi jaayegi.
          </p>
        </div>
      </ScrollReveal>

      {/* Five Interactive Wax-Sealed Envelopes */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {orderedEnvelopes.map((env, idx) => {
          const isOpened = openedIds.includes(env.id);
          const displayTitle = ENVELOPE_DISPLAY_TITLES[env.id] ?? env.prompt;
          return (
            <ScrollReveal key={env.id} delay={idx * 0.06}>
              <motion.button
                type="button"
                whileHover={{ y: -5, scale: 1.01 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => openEnvelope(env)}
                className="group relative w-full text-left rounded-3xl cream-card p-6 pt-9 cursor-pointer overflow-hidden"
              >
                {/* Flap & Wax Seal */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-14 bg-[#F7DDE5] border-b border-[#C96B84]/45 flex items-center justify-center"
                >
                  <div className="w-10 h-10 rounded-full wax-seal flex items-center justify-center text-[#FBF0E2] text-xs font-bold">
                    0{idx + 1}
                  </div>
                </div>

                <div className="mt-10 space-y-3">
                  <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#6B1830]/75">
                    <span>Envelope 0{idx + 1}</span>
                    {isOpened ? (
                      <span className="inline-flex items-center gap-1 text-[#6B1830] font-semibold">
                        <MailOpen className="w-3.5 h-3.5" /> Read
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[#9e2f53] font-semibold">
                        <Mail className="w-3.5 h-3.5" /> Open
                      </span>
                    )}
                  </div>

                  <h2 className="font-editorial italic text-2xl font-semibold text-[#6B1830] leading-snug">
                    {displayTitle}
                  </h2>

                  <p className="font-handwriting text-xl text-[#9E2546]">
                    {env.dateStamp}
                  </p>
                </div>
              </motion.button>
            </ScrollReveal>
          );
        })}
      </div>

      {/* Opened Envelope Modal */}
      <AnimatePresence>
        {activeEnvelope && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeEnvelope}
              className="fixed inset-0 bg-[#4B1424]/70 backdrop-blur-sm"
            />

            <motion.div
              ref={modalBodyRef}
              initial={{ opacity: 0, scale: 0.93, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.93, y: 18 }}
              transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto letter-paper rounded-3xl p-6 sm:p-10 shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 mb-6 pb-4 border-b border-[#D88C9A]/30">
                <div>
                  <span className="inline-block border border-[#571F35]/35 px-2.5 py-0.5 text-[10px] uppercase tracking-[0.22em] text-[#6B1830] mb-2 font-semibold">
                    {activeEnvelope.dateStamp}
                  </span>
                  <h3 className="font-editorial italic text-2xl sm:text-3xl font-semibold text-[#6B1830]">
                    {ENVELOPE_DISPLAY_TITLES[activeEnvelope.id] ?? activeEnvelope.prompt}
                  </h3>
                </div>
                <button
                  type="button"
                  onClick={closeEnvelope}
                  aria-label="Close envelope letter"
                  className="p-2 rounded-full hover:bg-[#F7DDE5]/70 text-[#6B1830] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <p className="font-handwriting text-3xl text-[#6B1830] mb-5">
                {activeEnvelope.salutation}
              </p>

              <AutoTypedLetter
                paragraphs={activeEnvelope.paragraphs}
                speedMs={11}
                paragraphClassName="text-base sm:text-[17px] leading-[1.9] text-[#4B1424]"
              />

              {activeEnvelope.assetId && (
                <div className="my-8">
                  {getAsset(activeEnvelope.assetId).kind === "video" ? (
                    <FunnyMemory
                      asset={getAsset(activeEnvelope.assetId)}
                      badge="For This Moment"
                    />
                  ) : (
                    <PolaroidCard
                      asset={getAsset(activeEnvelope.assetId)}
                      className="max-w-xs mx-auto"
                    />
                  )}
                </div>
              )}

              <div className="mt-8 pt-5 border-t border-[#D88C9A]/30 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="font-handwriting text-2xl text-[#9E2546]">
                    “{activeEnvelope.closingNote}”
                  </p>
                  <p className="mt-2 font-handwriting text-3xl text-[#6B1830]">
                    {activeEnvelope.signature}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={closeEnvelope}
                  className="rounded-full bg-[#8F2442] text-[#FBF0E2] px-5 py-2 text-xs font-semibold cursor-pointer"
                >
                  Close Letter
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
