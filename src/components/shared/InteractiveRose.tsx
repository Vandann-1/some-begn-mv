"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface InteractiveRoseProps {
  hiddenNote: string;
  title?: string;
}

export function InteractiveRose({
  hiddenNote,
  title = "Tap This Rose To Bloom",
}: InteractiveRoseProps) {
  const [bloomed, setBloomed] = useState(false);
  const { sfxEnabled } = useExperience();

  const handleBloom = () => {
    setBloomed((prev) => !prev);
    playSoftChime("sparkle", sfxEnabled);
  };

  return (
    <div className="glass-romantic rounded-3xl p-6 sm:p-8 text-center max-w-md mx-auto">
      <button
        type="button"
        onClick={handleBloom}
        aria-expanded={bloomed}
        className="mx-auto flex flex-col items-center cursor-pointer group"
      >
        <motion.div
          animate={{
            scale: bloomed ? 1.18 : 1,
            rotate: bloomed ? [0, -6, 6, 0] : 0,
          }}
          transition={{ duration: 0.7 }}
          className="relative w-20 h-20 rounded-full wax-seal border border-[#F9D6B5] flex items-center justify-center"
        >
          <svg width="46" height="46" viewBox="0 0 64 64" fill="none" aria-hidden="true">
            {/* Stem */}
            <path d="M32 36V58" stroke="#8fb996" strokeWidth="2.5" strokeLinecap="round" />
            <path d="M32 48C26 46 22 42 22 38C27 38 31 42 32 48Z" fill="#7da684" />
            {/* Outer Petals */}
            <motion.path
              animate={{ scale: bloomed ? 1.15 : 0.92 }}
              style={{ transformOrigin: "32px 26px" }}
              d="M32 10C41 10 48 17 48 25C48 33 41 39 32 39C23 39 16 33 16 25C16 17 23 10 32 10Z"
              fill="#D88C9A"
            />
            {/* Inner Rose Swirl */}
            <path
              d="M32 15C37.5 15 42 19.5 42 25C42 30.5 37.5 34.5 32 34.5C26.5 34.5 22 30.5 22 25C22 19.5 26.5 15 32 15Z"
              fill="#9e2f53"
            />
            <path
              d="M32 19C35 19 37.5 21.5 37.5 24.5C37.5 27.5 35 30 32 30C29 30 27 28 27 25.5"
              stroke="#F7DDE5"
              strokeWidth="1.8"
              strokeLinecap="round"
            />
          </svg>
        </motion.div>

        <span className="mt-3 inline-flex items-center gap-1.5 font-editorial italic text-xs uppercase tracking-[0.22em] text-[#8F2442] font-semibold group-hover:text-[#4B1424] transition-colors">
          <Sparkles className="w-3.5 h-3.5" />
          {bloomed ? "Rose Bloomed, Tap to Fold" : title}
        </span>
      </button>

      <AnimatePresence>
        {bloomed && (
          <motion.div
            initial={{ opacity: 0, y: 10, height: 0 }}
            animate={{ opacity: 1, y: 0, height: "auto" }}
            exit={{ opacity: 0, y: -6, height: 0 }}
            transition={{ duration: 0.4 }}
            className="overflow-hidden"
          >
            <div className="mt-5 pt-4 border-t border-[#C96B84]/25">
              <TypewriterText
                text={`“${hiddenNote}”`}
                speedMs={20}
                className="font-handwriting text-2xl text-[#6B1830] leading-snug"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
