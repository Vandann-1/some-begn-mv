"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface HiddenStarProps {
  label: string;
  secretMessage: string;
}

export function HiddenStar({ label, secretMessage }: HiddenStarProps) {
  const [revealed, setRevealed] = useState(false);
  const { sfxEnabled } = useExperience();

  const toggle = () => {
    setRevealed((p) => !p);
    playSoftChime("sparkle", sfxEnabled);
  };

  return (
    <div className="inline-flex flex-col items-center">
      <motion.button
        type="button"
        onClick={toggle}
        whileHover={{ scale: 1.15, rotate: 12 }}
        whileTap={{ scale: 0.92 }}
        className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs border transition-all cursor-pointer ${
          revealed
            ? "bg-[#8F2442] border-[#8F2442] text-[#FBF0E2] shadow-sm"
            : "bg-[#FADCE4]/85 border-[#C96B84]/45 text-[#6B1830] hover:border-[#8F2442]"
        }`}
      >
        <Sparkles className="w-3.5 h-3.5" />
        <span>{label}</span>
      </motion.button>

      <AnimatePresence>
        {revealed && (
          <motion.div
            initial={{ opacity: 0, y: 6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.96 }}
            className="mt-3 max-w-xs rounded-2xl cream-card px-4 py-3 text-center"
          >
            <TypewriterText
              text={`“${secretMessage}”`}
              speedMs={20}
              className="font-handwriting text-xl text-[#571F35] leading-snug"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
