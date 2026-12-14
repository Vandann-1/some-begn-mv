"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { TypewriterText } from "@/components/animations/TypewriterText";

const STARS = [
  { id: 1, x: 18, y: 62, word: "Patience" },
  { id: 2, x: 34, y: 32, word: "Listening" },
  { id: 3, x: 52, y: 54, word: "Respect" },
  { id: 4, x: 68, y: 26, word: "Maturity" },
  { id: 5, x: 84, y: 58, word: "Consistency" },
];

export function ConstellationMap() {
  const [connectedCount, setConnectedCount] = useState(1);
  const { sfxEnabled } = useExperience();

  const allConnected = connectedCount >= STARS.length;

  const handleStarClick = (idx: number) => {
    if (idx === connectedCount) {
      setConnectedCount(idx + 1);
      playSoftChime(idx + 1 === STARS.length ? "milestone" : "sparkle", sfxEnabled);
    } else if (idx < connectedCount) {
      return;
    } else {
      // Allow easy tap-next so there's never a frustrating puzzle
      setConnectedCount(connectedCount + 1);
      playSoftChime("sparkle", sfxEnabled);
    }
  };

  return (
    <div className="glass-romantic rounded-3xl p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <div>
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#9E2546] font-semibold">
            Interactive Constellation
          </p>
          <h3 className="font-editorial italic text-2xl font-semibold text-[#6B1830]">
            Connect The Stars of Change
          </h3>
        </div>
        <button
          type="button"
          onClick={() => setConnectedCount(allConnected ? 1 : STARS.length)}
          className="text-xs text-[#8F2442] hover:text-[#4B1424] underline underline-offset-4 cursor-pointer"
        >
          {allConnected ? "Reset stars" : "Connect all"}
        </button>
      </div>

      <div className="relative w-full h-52 rounded-2xl bg-gradient-to-br from-[#F9DCE4] to-[#F9E6D2] border border-[#C96B84]/35 overflow-hidden">
        <svg viewBox="0 0 100 80" className="w-full h-full">
          {/* Lines between connected stars */}
          {STARS.slice(0, connectedCount - 1).map((star, idx) => {
            const next = STARS[idx + 1];
            return (
              <motion.path
                key={`${star.id}-${next.id}`}
                d={`M ${star.x} ${star.y} L ${next.x} ${next.y}`}
                stroke="#9E2546"
                strokeWidth="0.7"
                strokeDasharray="2 1.5"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.45 }}
              />
            );
          })}

          {STARS.map((star, idx) => {
            const isLit = idx < connectedCount;
            const isNext = idx === connectedCount;
            return (
              <g
                key={star.id}
                onClick={() => handleStarClick(idx)}
                className="cursor-pointer"
              >
                <circle
                  cx={star.x}
                  cy={star.y}
                  r={isLit ? 3.2 : isNext ? 3 : 2.3}
                  fill={isLit ? "#9E2546" : isNext ? "#D96B88" : "#F3B6C6"}
                  stroke="#FBF0E2"
                  strokeWidth={isNext ? "0.6" : "0.3"}
                />
                <text
                  x={star.x}
                  y={star.y + 8}
                  textAnchor="middle"
                  fill={isLit ? "#4B1424" : "#8F2442"}
                  fontSize="3.8"
                >
                  {star.word}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div className="mt-4 text-center">
        {allConnected ? (
          <div className="inline-flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#9E2546] shrink-0" />
            <TypewriterText
              as="span"
              text="“Patience + Listening + Respect + Maturity + Consistency = The Vandan you deserve.”"
              speedMs={18}
              className="font-handwriting text-2xl text-[#6B1830]"
            />
          </div>
        ) : (
          <p className="font-editorial italic text-sm text-[#6E263A]">
            Tap the glowing stars ({connectedCount}/{STARS.length} connected) to reveal the constellation message.
          </p>
        )}
      </div>
    </div>
  );
}
