"use client";

import React, { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { KeyRound, Sparkles, Unlock } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface HeartGateProps {
  onEnter: () => void;
  enterLabel?: string;
}

export function HeartGate({
  onEnter,
  enterLabel = "ENTER OUR LITTLE UNIVERSE",
}: HeartGateProps) {
  const { animationsPaused, sfxEnabled } = useExperience();
  const [unlocked, setUnlocked] = useState(false);
  const [keyHovered, setKeyHovered] = useState(false);
  const lockRef = useRef<HTMLDivElement | null>(null);

  const triggerUnlock = () => {
    if (unlocked) return;
    setUnlocked(true);
    playSoftChime("unlock", sfxEnabled);
  };

  const handleKeyDragEnd = (
    _event: MouseEvent | TouchEvent | PointerEvent,
    info: { point: { x: number; y: number } }
  ) => {
    if (!lockRef.current) {
      triggerUnlock();
      return;
    }
    const rect = lockRef.current.getBoundingClientRect();
    const lockCenterX = rect.left + rect.width / 2;
    const lockCenterY = rect.top + rect.height / 2;
    const dist = Math.hypot(info.point.x - lockCenterX, info.point.y - lockCenterY);
    if (dist < 140) {
      triggerUnlock();
    }
  };

  return (
    <div className="relative flex flex-col items-center justify-center text-center py-6 sm:py-10">
      {/* Radiant light rays behind lock */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full transition-all duration-1000 blur-[90px] ${
          unlocked
            ? "w-[440px] h-[440px] bg-[#D6B77A]/30"
            : "w-[300px] h-[300px] bg-[#D88C9A]/22"
        }`}
      />

      <AnimatePresence mode="wait" initial={false}>
        {!unlocked ? (
          <motion.div
            key="locked-stage"
            initial={{ opacity: 1, scale: 1 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.06 }}
            transition={{ duration: 0.45 }}
            className="relative z-10 flex flex-col items-center"
          >
            <span className="inline-block rounded-full border border-[#C96B84]/45 bg-[#FADCE4]/85 px-4 py-1 text-[10px] uppercase tracking-[0.28em] text-[#6B1830] mb-3">
              For Muskaan • 18 December 2026
            </span>
            <p className="font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8F2442] font-semibold mb-6">
              Drag The Golden Key To The Heart, Or Tap To Unlock
            </p>

            {/* 3D Perspective Heart Lock */}
            <div className="perspective-1000 relative flex flex-col sm:flex-row items-center gap-8 sm:gap-12">
              <motion.div
                ref={lockRef}
                animate={
                  animationsPaused
                    ? {}
                    : {
                        rotateY: [-7, 7, -7],
                        scale: keyHovered ? 1.06 : [1, 1.03, 1],
                      }
                }
                transition={{
                  rotateY: { duration: 6, repeat: Infinity, ease: "easeInOut" },
                  scale: { duration: 2.6, repeat: Infinity, ease: "easeInOut" },
                }}
                onClick={triggerUnlock}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    triggerUnlock();
                  }
                }}
                aria-label="Heart-shaped lock. Click or drag the golden key here to unlock."
                className="relative w-44 h-44 sm:w-52 sm:h-52 flex items-center justify-center cursor-pointer select-none"
              >
                {/* Lock shackle */}
                <svg
                  viewBox="0 0 180 180"
                  className="w-full h-full drop-shadow-[0_14px_35px_rgba(214,183,122,0.4)]"
                >
                  <defs>
                    <linearGradient id="goldGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#FFF1DC" />
                      <stop offset="45%" stopColor="#D6B77A" />
                      <stop offset="100%" stopColor="#9c7538" />
                    </linearGradient>
                    <radialGradient id="heartRuby" cx="40%" cy="35%" r="70%">
                      <stop offset="0%" stopColor="#E77B97" />
                      <stop offset="55%" stopColor="#B83B5E" />
                      <stop offset="100%" stopColor="#7A1833" />
                    </radialGradient>
                  </defs>

                  {/* Shackle Arch */}
                  <path
                    d="M58 64V44C58 26 72 14 90 14C108 14 122 26 122 44V64"
                    fill="none"
                    stroke="url(#goldGrad)"
                    strokeWidth="10"
                    strokeLinecap="round"
                  />

                  {/* 3D Heart Body */}
                  <path
                    d="M90 156C90 156 26 116 26 74C26 52 44 38 64 38C77 38 86 45 90 54C94 45 103 38 116 38C136 38 154 52 154 74C154 116 90 156 90 156Z"
                    fill="url(#heartRuby)"
                    stroke="url(#goldGrad)"
                    strokeWidth="4.5"
                  />

                  {/* Keyhole */}
                  <circle cx="90" cy="86" r="8" fill="#4B1424" stroke="#D6B77A" strokeWidth="1.5" />
                  <path
                    d="M86.5 92L84 110H96L93.5 92Z"
                    fill="#4B1424"
                    stroke="#D6B77A"
                    strokeWidth="1.2"
                  />
                </svg>
              </motion.div>

              {/* Floating Rotating Draggable Golden Key */}
              <motion.div
                drag={!animationsPaused}
                dragSnapToOrigin
                dragElastic={0.4}
                onDragStart={() => setKeyHovered(true)}
                onDragEnd={(e, info) => {
                  setKeyHovered(false);
                  handleKeyDragEnd(e, info);
                }}
                whileHover={{ scale: 1.12 }}
                whileTap={{ scale: 0.95 }}
                animate={
                  animationsPaused
                    ? {}
                    : {
                        y: [0, -10, 0],
                        rotate: [-8, 8, -8],
                      }
                }
                transition={{
                  duration: 3.6,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
                onClick={triggerUnlock}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    triggerUnlock();
                  }
                }}
                aria-label="Golden key. Drag to heart lock or click to unlock."
                className="relative z-20 flex flex-col items-center cursor-grab active:cursor-grabbing"
              >
                <div className="w-20 h-20 rounded-full glass-romantic border-2 border-[#B88246]/70 flex items-center justify-center shadow-[0_12px_28px_rgba(143,36,66,0.2)]">
                  <KeyRound className="w-9 h-9 text-[#9E2546] rotate-[-35deg]" />
                </div>
                <span className="mt-2.5 font-handwriting text-xl text-[#6B1830]">
                  Golden Key
                </span>
              </motion.div>
            </div>

            <button
              type="button"
              onClick={triggerUnlock}
              className="mt-9 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.2em] hover:brightness-110 transition-all shadow-[0_12px_28px_rgba(143,36,66,0.28)] cursor-pointer"
            >
              <Unlock className="w-4 h-4" />
              <span>Unlock The Heart</span>
            </button>
          </motion.div>
        ) : (
          <motion.div
            key="unlocked-reveal"
            initial={{ opacity: 0, scale: 0.9, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-w-2xl mx-auto px-4"
          >
            {/* Bursting Heart Crest */}
            <motion.div
              initial={{ scale: 0.6, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.65 }}
              className="mx-auto mb-6 w-20 h-20 rounded-full wax-seal border-2 border-[#F9D6B5] flex items-center justify-center"
            >
              <Sparkles className="w-8 h-8 text-[#FBF0E2]" />
            </motion.div>

            <p className="text-xs uppercase tracking-[0.35em] text-[#9E2546] font-semibold mb-3">
              18 December 2026 • Unlocked
            </p>

            <h1 className="font-editorial italic text-5xl sm:text-7xl font-semibold tracking-wide text-[#6B1830] gold-glow-text">
              MUSKAAN
            </h1>

            <TypewriterText
              text="2 YEARS, 1000 FEELINGS, ONE STORY"
              speedMs={24}
              delayMs={200}
              className="mt-3 font-editorial italic text-sm sm:text-base uppercase tracking-[0.26em] text-[#7A203A]"
            />

            <TypewriterText
              text="A little universe created by Vandan."
              speedMs={26}
              delayMs={950}
              className="mt-4 font-handwriting text-3xl text-[#8F2442]"
            />

            <motion.button
              type="button"
              onClick={onEnter}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="mt-9 inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#B83B5E] via-[#9E294A] to-[#8F2442] text-[#FBF0E2] px-8 py-4 text-xs sm:text-sm font-bold uppercase tracking-[0.2em] shadow-[0_14px_34px_rgba(143,36,66,0.3)] cursor-pointer"
            >
              <Sparkles className="w-4 h-4" />
              <span className="font-editorial italic text-base">{enterLabel}</span>
            </motion.button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
