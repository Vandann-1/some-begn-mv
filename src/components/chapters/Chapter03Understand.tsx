"use client";

import React from "react";
import { CHAPTER_3_LETTER } from "@/data/letters";
import { getAsset } from "@/data/assets";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";
import { AutoTypedLetter } from "@/components/animations/TypewriterText";

export function Chapter03Understand() {
  const watercolorArt = getAsset("listen-to-me-watercolor");

  return (
    <div className="space-y-12">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <ScrollReveal className="lg:col-span-8">
          <article className="letter-paper rounded-3xl p-6 sm:p-11 relative">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-6 pb-4 border-b border-[#D88C9A]/30">
              <span className="border border-[#571F35]/35 px-3 py-1 text-[10px] uppercase tracking-[0.24em] text-[#6B1830] font-semibold">
                {CHAPTER_3_LETTER.dateStamp}
              </span>
              <span className="font-handwriting text-xl text-[#9E2546]">
                Auto-Typing Letter
              </span>
            </div>

            <h2 className="font-handwriting text-4xl sm:text-5xl text-[#6B1830] mb-6">
              {CHAPTER_3_LETTER.salutation}
            </h2>

            <AutoTypedLetter
              paragraphs={CHAPTER_3_LETTER.paragraphs}
              speedMs={11}
              paragraphClassName="text-base sm:text-[17.5px] leading-[1.92] text-[#4B1424]"
              signature="Vandan"
              signatureClassName="mt-10 pt-6 border-t border-[#D88C9A]/30 font-handwriting text-3xl text-[#6B1830]"
            />
          </article>
        </ScrollReveal>

        <div className="lg:col-span-4 space-y-8">
          <ScrollReveal delay={0.1}>
            <PolaroidCard
              asset={watercolorArt}
              caption="“Please naaa... is baar bina defend kiye sun lena chahta hu.”"
              tilt="right"
            />
          </ScrollReveal>

          <ScrollReveal delay={0.2}>
            <HandwrittenNote stamp="Realization" tilt="left">
              {CHAPTER_3_LETTER.handwrittenNote}
            </HandwrittenNote>
          </ScrollReveal>
        </div>
      </div>
    </div>
  );
}
