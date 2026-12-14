"use client";

import React from "react";
import { motion } from "framer-motion";
import { useExperience } from "@/context/ExperienceContext";

const GOLD_DUST = [
  { id: 1, x: "8%", y: "18%", size: 4, delay: 0, dur: 7 },
  { id: 2, x: "19%", y: "62%", size: 4.5, delay: 1.2, dur: 9 },
  { id: 3, x: "27%", y: "31%", size: 3.5, delay: 2.4, dur: 8 },
  { id: 4, x: "42%", y: "74%", size: 4, delay: 0.7, dur: 10 },
  { id: 5, x: "55%", y: "22%", size: 4, delay: 3.1, dur: 7.5 },
  { id: 6, x: "68%", y: "58%", size: 4.5, delay: 1.8, dur: 8.5 },
  { id: 7, x: "78%", y: "16%", size: 3.5, delay: 2.9, dur: 9.2 },
  { id: 8, x: "89%", y: "44%", size: 4, delay: 0.5, dur: 7.8 },
  { id: 9, x: "14%", y: "84%", size: 3.5, delay: 3.6, dur: 8.8 },
  { id: 10, x: "63%", y: "88%", size: 4, delay: 1.1, dur: 9.6 },
  { id: 11, x: "93%", y: "78%", size: 3.5, delay: 2.1, dur: 7.4 },
  { id: 12, x: "35%", y: "14%", size: 4, delay: 4.0, dur: 8.2 },
];

export function EnchantedBackdrop() {
  const { animationsPaused, skipAnimations, calmMode } = useExperience();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-0"
    >
      {/* Warm blush-pink and cream sunlight halos (zero purple) */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[900px] h-[520px] rounded-full bg-[#F5B5C5]/28 blur-[120px]" />
      <div className="absolute bottom-[-180px] right-[-120px] w-[620px] h-[620px] rounded-full bg-[#F5D6B3]/35 blur-[130px]" />
      <div className="absolute top-1/3 left-[-150px] w-[520px] h-[520px] rounded-full bg-[#F7C7D4]/25 blur-[130px]" />

      {/* Floating warm rose-gold sparkles */}
      {!animationsPaused &&
        !skipAnimations &&
        !calmMode &&
        GOLD_DUST.map((dot) => (
          <motion.span
            key={dot.id}
            style={{
              left: dot.x,
              top: dot.y,
              width: dot.size,
              height: dot.size,
            }}
            animate={{
              y: [0, -24, 0],
              opacity: [0.25, 0.85, 0.25],
              scale: [0.9, 1.35, 0.9],
            }}
            transition={{
              duration: dot.dur,
              delay: dot.delay,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute rounded-full bg-[#C98A4B] shadow-[0_0_10px_rgba(201,138,75,0.55)]"
          />
        ))}
    </div>
  );
}
