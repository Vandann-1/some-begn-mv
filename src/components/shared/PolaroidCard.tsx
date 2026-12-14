"use client";

import React from "react";
import { MediaAsset } from "@/types";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface PolaroidCardProps {
  asset: MediaAsset;
  caption?: string;
  note?: string;
  tilt?: "left" | "right" | "none";
  onClick?: () => void;
  className?: string;
}

export function PolaroidCard({
  asset,
  caption,
  note,
  tilt = "none",
  onClick,
  className = "",
}: PolaroidCardProps) {
  const tiltClass =
    tilt === "left"
      ? "-rotate-1 hover:rotate-0"
      : tilt === "right"
        ? "rotate-1 hover:rotate-0"
        : "";

  return (
    <figure
      onClick={onClick}
      className={`polaroid-frame relative transition-transform duration-300 ${tiltClass} ${
        onClick ? "cursor-pointer" : ""
      } ${className}`}
    >
      {/* Masking tape corner */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 w-14 h-4 bg-[#FFF1DC]/90 border border-[#C7A16A]/30 shadow-2xs"
      />
      <div
        className="relative w-full overflow-hidden bg-[#F9E6D2] rounded-[2px] flex items-center justify-center"
        style={{ aspectRatio: asset.aspectRatio }}
      >
        <img
          src={asset.src}
          alt={asset.alt}
          loading="lazy"
          className="w-full h-full object-contain"
        />
      </div>
      <figcaption className="mt-3 px-1 text-center">
        <TypewriterText
          text={caption ?? asset.caption}
          speedMs={18}
          showCursor={false}
          className="font-handwriting text-xl sm:text-2xl text-[#571F35] leading-snug"
        />
        {(note ?? asset.handwrittenNote) && (
          <p className="mt-1 text-[11px] uppercase tracking-[0.18em] text-[#30232B]/55">
            {note ?? asset.handwrittenNote}
          </p>
        )}
      </figcaption>
    </figure>
  );
}
