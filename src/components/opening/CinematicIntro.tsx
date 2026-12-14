"use client";

import React from "react";
import { FastForward } from "lucide-react";
import { HeartGate } from "@/components/opening/HeartGate";

interface CinematicIntroProps {
  onComplete: () => void;
}

export function CinematicIntro({ onComplete }: CinematicIntroProps) {
  return (
    <section className="relative min-h-[calc(100vh-3.5rem)] flex flex-col items-center justify-center px-4 sm:px-8 py-10 overflow-hidden">
      {/* Skip Intro Button */}
      <button
        type="button"
        onClick={onComplete}
        aria-label="Skip intro"
        className="absolute top-4 right-4 sm:top-6 sm:right-6 z-30 inline-flex items-center gap-1.5 rounded-full glass-soft px-4 py-2 text-xs text-[#6E2238] hover:border-[#8F2442] hover:text-[#4B1424] transition-colors cursor-pointer"
      >
        <span className="font-editorial italic text-sm">Skip Intro</span>
        <FastForward className="w-3.5 h-3.5 text-[#9E2546]" />
      </button>

      <div className="max-w-3xl w-full mx-auto">
        <HeartGate onEnter={onComplete} />
      </div>
    </section>
  );
}
