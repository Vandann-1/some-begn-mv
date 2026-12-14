"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import { DESERVED_PILLARS } from "@/data/memories";
import { getAsset } from "@/data/assets";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { HiddenStar } from "@/components/shared/HiddenStar";
import { AutoTypedLetter, TypewriterText } from "@/components/animations/TypewriterText";

const EXTRA_SPACE_PILLAR = {
  id: "space-independence",
  title: "Space & Independence",
  subtitle: "Teri apni azaadi aur apni pehchaan",
  paragraphs: [
    "Pyaar ka matlab kisi ko apni insecurity ke hisaab se bandhna nahi hota. Tu ek azaad, khoobsurat soch wali insaan hai, aur tujhe hamesha apni space, apne friends, apne dreams aur apne decisions ki poori azaadi milni chahiye.",
    "Kisi bhi insaan ko rishte mein suffocated nahi, balki aur zyada confident aur free mehsoos karna chahiye.",
  ],
  reflectionNote: "Saccha pyaar hamesha space aur freedom ka honour karta hai.",
};

const ALL_PILLARS = [...DESERVED_PILLARS.slice(0, 7), EXTRA_SPACE_PILLAR];

export function Chapter07Deserved() {
  const [selectedId, setSelectedId] = useState<string>("all");
  const foldedHands = getAsset("folded-hands-apology");

  const visiblePillars =
    selectedId === "all"
      ? ALL_PILLARS
      : ALL_PILLARS.filter((p) => p.id === selectedId);

  return (
    <div className="space-y-10">
      {/* Hidden Star */}
      <div className="flex justify-center">
        <HiddenStar
          label="Tap Hidden Star"
          secretMessage="Respect, trust, patience aur space, ye koi extra demands nahi thin, ye har din tera basic right tha."
        />
      </div>

      {/* Filter Pills */}
      <ScrollReveal>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setSelectedId("all")}
            className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
              selectedId === "all"
                ? "bg-[#8F2442] text-[#FBF0E2] font-semibold shadow-[0_0_20px_rgba(214,183,122,0.35)]"
                : "glass-soft text-[#6E263A] hover:border-[#C96B84]"
            }`}
          >
            All 8 Pillars
          </button>
          {ALL_PILLARS.map((pillar) => (
            <button
              key={pillar.id}
              type="button"
              onClick={() => setSelectedId(pillar.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-all cursor-pointer ${
                selectedId === pillar.id
                  ? "bg-[#8F2442] text-[#FBF0E2] font-semibold shadow-[0_0_20px_rgba(214,183,122,0.35)]"
                  : "glass-soft text-[#6E263A] hover:border-[#C96B84]"
              }`}
            >
              {pillar.title}
            </button>
          ))}
        </div>
      </ScrollReveal>

      {/* Glowing Glassmorphic Pillars Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {visiblePillars.map((pillar, idx) => (
          <motion.article
            key={pillar.id}
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: idx * 0.05 }}
            className="h-full glass-romantic rounded-3xl p-6 sm:p-8 flex flex-col justify-between hover:border-[#C96B84]/60 transition-colors"
          >
            <div>
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E2546] font-semibold">
                  Always Your Right
                </span>
                <span className="font-editorial italic text-xl text-[#9E2546]">
                  0{ALL_PILLARS.findIndex((p) => p.id === pillar.id) + 1}
                </span>
              </div>

              <h2 className="font-editorial italic text-3xl font-semibold text-[#4B1424]">
                {pillar.title}
              </h2>
              <p className="font-handwriting text-2xl text-[#6E263A] mt-0.5 mb-4">
                {pillar.subtitle}
              </p>

              <AutoTypedLetter
                paragraphs={pillar.paragraphs}
                speedMs={13}
                showControls={false}
                paragraphClassName="text-[15px] sm:text-base leading-[1.82] text-[#4B1424]"
              />
            </div>

            <div className="mt-6 pt-4 border-t border-[#C96B84]/25">
              <TypewriterText
                text={`“${pillar.reflectionNote}”`}
                speedMs={20}
                className="font-handwriting text-xl text-[#6B1830]"
              />
            </div>
          </motion.article>
        ))}
      </div>

      {/* Companion Artwork */}
      <ScrollReveal>
        <div className="max-w-sm mx-auto pt-4">
          <PolaroidCard
            asset={foldedHands}
            caption="“Ye saari cheezein koi favour nahi thin, ye har din tera haq tha.”"
            tilt="right"
          />
        </div>
      </ScrollReveal>
    </div>
  );
}
