"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, RotateCw } from "lucide-react";
import { PROMISES_LIST } from "@/data/memories";
import { getAsset } from "@/data/assets";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { TypewriterText } from "@/components/animations/TypewriterText";

export function Chapter08Promises() {
  const [flippedIds, setFlippedIds] = useState<string[]>(["p1"]);
  const { sfxEnabled } = useExperience();
  const heartAsset = getAsset("heart-offering");

  const toggleFlip = (id: string) => {
    playSoftChime("sparkle", sfxEnabled);
    setFlippedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-12">
      <ScrollReveal>
        <HandwrittenNote
          stamp="Commitments To Demonstrate"
          tilt="none"
          className="max-w-2xl mx-auto text-center"
        >
          <TypewriterText
            as="span"
            speedMs={18}
            text="“Me perfect banne ka promise nahi kar raha. Me apne behaviour ko better banane ki responsibility le raha hu, aur ye sirf lafz nahi, roz ke actions se dikhana hai.”"
          />
        </HandwrittenNote>
      </ScrollReveal>

      <div className="space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <p className="text-xs uppercase tracking-[0.22em] text-[#9E2546] font-semibold">
            Tap any golden card to flip &amp; see how it must be lived daily
          </p>
          <button
            type="button"
            onClick={() =>
              setFlippedIds(
                flippedIds.length === PROMISES_LIST.length
                  ? []
                  : PROMISES_LIST.map((p) => p.id)
              )
            }
            className="text-xs text-[#6E263A] underline underline-offset-4 cursor-pointer"
          >
            {flippedIds.length === PROMISES_LIST.length
              ? "Flip all to front"
              : "Flip all 8 cards"}
          </button>
        </div>

        {/* 3D Flip Promise Board */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {PROMISES_LIST.map((promise, idx) => {
            const isFlipped = flippedIds.includes(promise.id);
            return (
              <ScrollReveal key={promise.id} delay={idx * 0.04}>
                <div
                  onClick={() => toggleFlip(promise.id)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      toggleFlip(promise.id);
                    }
                  }}
                  aria-pressed={isFlipped}
                  className="perspective-1000 h-64 sm:h-60 cursor-pointer"
                >
                  <motion.div
                    animate={{ rotateY: isFlipped ? 180 : 0 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-full preserve-3d"
                  >
                    {/* FRONT */}
                    <div className="absolute inset-0 backface-hidden glass-romantic rounded-3xl p-6 flex flex-col justify-between border border-[#C96B84]/45">
                      <div className="flex items-center justify-between">
                        <span className="w-9 h-9 rounded-full bg-[#8F2442] text-[#FBF0E2] flex items-center justify-center text-xs font-bold">
                          {promise.number}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase tracking-[0.2em] text-[#9E2546]">
                          <RotateCw className="w-3 h-3" /> Tap To Flip
                        </span>
                      </div>

                      <div>
                        <h3 className="font-editorial italic text-2xl sm:text-[26px] font-semibold text-[#4B1424] leading-snug">
                          {promise.title}
                        </h3>
                        <TypewriterText
                          text={promise.commitment}
                          speedMs={15}
                          showCursor={false}
                          className="mt-2 text-sm text-[#6E263A] line-clamp-2"
                        />
                      </div>

                      <p className="font-handwriting text-xl text-[#9E2546]">
                        Commitment #{promise.number}
                      </p>
                    </div>

                    {/* BACK */}
                    <div className="absolute inset-0 backface-hidden rotate-y-180 letter-paper rounded-3xl p-6 flex flex-col justify-between border-2 border-[#C96B84]/70">
                      <div className="flex items-center justify-between">
                        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#6B1830] font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#6B1830]" />
                          How I Must Demonstrate This
                        </span>
                        <RotateCw className="w-3.5 h-3.5 text-[#6B1830]/60" />
                      </div>

                      <div className="space-y-2">
                        <TypewriterText
                          text={promise.commitment}
                          speedMs={14}
                          className="text-sm sm:text-[15px] leading-relaxed text-[#4B1424]"
                        />
                        <div className="rounded-xl bg-[#FFF1DC] p-3 border border-[#C96B84]/40">
                          <TypewriterText
                            text={`Daily Practice: ${promise.actionExample}`}
                            speedMs={14}
                            delayMs={350}
                            className="text-xs sm:text-sm text-[#6B1830] leading-relaxed"
                          />
                        </div>
                      </div>

                      <p className="font-handwriting text-2xl text-[#9E2546] text-right">
                        “{promise.handwrittenMargin}”
                      </p>
                    </div>
                  </motion.div>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </div>

      <ScrollReveal>
        <div className="max-w-xs mx-auto pt-2">
          <PolaroidCard
            asset={heartAsset}
            caption="Vaade sirf tab sachche hote hain jab woh roz ke behaviour mein dikhein."
            tilt="left"
          />
        </div>
      </ScrollReveal>
    </div>
  );
}
