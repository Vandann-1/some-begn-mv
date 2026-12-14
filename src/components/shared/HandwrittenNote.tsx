"use client";

import React from "react";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface HandwrittenNoteProps {
  children: React.ReactNode;
  stamp?: string;
  tilt?: "left" | "right" | "none";
  className?: string;
}

export function HandwrittenNote({
  children,
  stamp,
  tilt = "left",
  className = "",
}: HandwrittenNoteProps) {
  const rotateClass =
    tilt === "left"
      ? "-rotate-1"
      : tilt === "right"
        ? "rotate-1"
        : "";

  return (
    <aside
      className={`relative cream-card rounded-md px-6 py-5 sm:px-8 sm:py-6 ${rotateClass} ${className}`}
    >
      <span
        aria-hidden="true"
        className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-16 h-4 bg-[#D88C9A]/45 border border-[#D6B77A]/50 rounded-[1px] shadow-xs"
      />
      {stamp && (
        <div className="mb-2 inline-block border border-[#571F35]/35 px-2.5 py-0.5 text-[10px] tracking-[0.22em] uppercase text-[#571F35] rounded-xs font-semibold">
          {stamp}
        </div>
      )}
      {typeof children === "string" ? (
        <TypewriterText
          text={children}
          speedMs={20}
          className="font-handwriting text-2xl sm:text-[27px] leading-snug text-[#571F35]"
        />
      ) : (
        <p className="font-handwriting text-2xl sm:text-[27px] leading-snug text-[#571F35]">
          {children}
        </p>
      )}
    </aside>
  );
}
