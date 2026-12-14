"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, MailOpen } from "lucide-react";
import { CHAPTER_4_CONTENT } from "@/data/letters";
import { WHAT_I_WISH_DIFFERENTLY } from "@/data/memories";
import { getAsset } from "@/data/assets";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";
import { TypewriterText } from "@/components/animations/TypewriterText";

const MISTAKE_ENVELOPES = [
  {
    id: "m1",
    title: CHAPTER_4_CONTENT.sections[0].heading,
    whatHappened: CHAPTER_4_CONTENT.sections[0].body,
    whyItHurt: "Overthinking aur unwarranted doubts insaan ko thaka dete hain aur safe feel nahi hone dete.",
    understoodNow: "Meri anxieties ka bojh tum par nahi padna chahiye tha, unhe sambhalna meri zimmedari hai.",
    needsToChange: "Pause karna, bharosa rakhna, aur bina assumptions ke shaanti se poochhna.",
  },
  {
    id: "m2",
    title: CHAPTER_4_CONTENT.sections[1].heading,
    whatHappened: CHAPTER_4_CONTENT.sections[1].body,
    whyItHurt: "Galat tone ya beech baat mein chup ho jaana kisi bhi insaan ko akela aur unheard feel karwata hai.",
    understoodNow: "Baat ki sachchai ke saath baat karne ka tareeka aur sabr utna hi zaroori hota hai.",
    needsToChange: "Awaaz aur tone ko calm rakhna, aur uncomfortable baaton se kabhi bhaagna nahi.",
  },
  {
    id: "m3",
    title: CHAPTER_4_CONTENT.sections[2].heading,
    whatHappened: CHAPTER_4_CONTENT.sections[2].body,
    whyItHurt: "Ek hi pattern baar-baar repeat hone se lagta hai ki meri feelings ki value nahi hai.",
    understoodNow: "Tumne sirf basic care, dhyaan aur consistency maangi thi, kuch extra nahi.",
    needsToChange: "Words ke bajaye roz ke chhote habits mein dhyan aur improvement dikhana.",
  },
  {
    id: "m4",
    title: CHAPTER_4_CONTENT.sections[3].heading,
    whatHappened: CHAPTER_4_CONTENT.sections[3].body,
    whyItHurt: "Blame shift karne se saamne wale ko lagta hai ki uske dard ki koi jagah nahi hai.",
    understoodNow: "Meri har galat reaction ke liye sirf me khud zimmedar hu, tum nahi.",
    needsToChange: "Bina kisi 'agar-magar' ke seedhi accountability lena.",
  },
];

export function Chapter04Accountability() {
  const pleadingArt = getAsset("madam-gussa-pleading");
  const { sfxEnabled } = useExperience();
  const [unfoldedIds, setUnfoldedIds] = useState<string[]>(["m1"]);

  const toggleEnvelope = (id: string) => {
    playSoftChime("envelope", sfxEnabled);
    setUnfoldedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-12">
      {/* Intro & Illustration */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-7 space-y-4">
            <span className="inline-block text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold">
              Folded Letters of Accountability
            </span>
            <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424]">
              Meri Galtiyan, Meri Zimmedari
            </h2>
            <TypewriterText
              text={CHAPTER_4_CONTENT.intro}
              speedMs={14}
              className="text-base sm:text-lg leading-[1.85] text-[#4B1424]"
            />
          </div>
          <div className="md:col-span-5">
            <PolaroidCard
              asset={pleadingArt}
              caption="“Jab galti meri hoti thi aur phir bhi mujhe pehle samajhna chahiye tha.”"
              tilt="left"
              className="max-w-xs mx-auto"
            />
          </div>
        </div>
      </ScrollReveal>

      {/* Folded-Letter Envelopes */}
      <div className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <p className="text-xs uppercase tracking-[0.22em] text-[#9E2546] font-semibold">
            Tap any folded letter to unfold what happened &amp; what changes
          </p>
          <button
            type="button"
            onClick={() =>
              setUnfoldedIds(
                unfoldedIds.length === MISTAKE_ENVELOPES.length
                  ? []
                  : MISTAKE_ENVELOPES.map((m) => m.id)
              )
            }
            className="text-xs text-[#6E263A] underline underline-offset-4 cursor-pointer"
          >
            {unfoldedIds.length === MISTAKE_ENVELOPES.length
              ? "Fold all"
              : "Unfold all 4"}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {MISTAKE_ENVELOPES.map((item) => {
            const isOpen = unfoldedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="glass-romantic rounded-3xl overflow-hidden transition-all"
              >
                <button
                  type="button"
                  onClick={() => toggleEnvelope(item.id)}
                  className="w-full text-left p-6 flex items-center justify-between gap-4 hover:bg-[#FADCE4]/85 transition-colors cursor-pointer"
                >
                  <div>
                    <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.22em] text-[#9E2546] font-semibold mb-1">
                      {isOpen ? (
                        <>
                          <MailOpen className="w-3.5 h-3.5" /> Letter Unfolded
                        </>
                      ) : (
                        <>
                          <Mail className="w-3.5 h-3.5" /> Tap To Unfold
                        </>
                      )}
                    </span>
                    <h3 className="font-editorial italic text-2xl font-semibold text-[#4B1424]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="w-10 h-10 rounded-full wax-seal flex items-center justify-center text-[#FBF0E2] text-xs font-bold shrink-0">
                    {item.id.toUpperCase()}
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: "auto" }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.35 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-2 space-y-4 border-t border-[#C96B84]/20">
                        <div>
                          <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E2546] font-semibold">
                            What Happened
                          </p>
                          <TypewriterText
                            text={item.whatHappened}
                            speedMs={12}
                            className="mt-1 text-sm leading-relaxed text-[#4B1424]"
                          />
                        </div>

                        <div className="grid grid-cols-1 gap-3 pt-2">
                          <div className="rounded-xl bg-[#FADCE4]/85 p-3.5 border border-[#D88C9A]/25">
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E2546]">
                              Why It Could Have Hurt You
                            </span>
                            <TypewriterText
                              text={item.whyItHurt}
                              speedMs={14}
                              delayMs={350}
                              className="mt-1 text-xs sm:text-sm text-[#6E263A]"
                            />
                          </div>

                          <div className="rounded-xl bg-[#FADCE4]/85 p-3.5 border border-[#C96B84]/25">
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E2546]">
                              What Vandan Understands Now
                            </span>
                            <TypewriterText
                              text={item.understoodNow}
                              speedMs={14}
                              delayMs={700}
                              className="mt-1 text-xs sm:text-sm text-[#6B1830]"
                            />
                          </div>

                          <div className="rounded-xl bg-[#FFF1DC]/12 p-3.5 border border-[#C96B84]/45">
                            <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E2546]">
                              What Needs To Change
                            </span>
                            <TypewriterText
                              text={item.needsToChange}
                              speedMs={14}
                              delayMs={1000}
                              className="mt-1 text-xs sm:text-sm text-[#4B1424]"
                            />
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>

      <BotanicalDivider label="Looking Back Honestly" />

      {/* Things I Wish I Had Done Differently */}
      <ScrollReveal>
        <section className="glass-romantic rounded-3xl p-6 sm:p-10">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <p className="text-[11px] uppercase tracking-[0.26em] text-[#9E2546] mb-2">
              Honest Reflection
            </p>
            <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424]">
              Things I Wish I Had Done Differently
            </h2>
          </div>

          <div className="space-y-4">
            {WHAT_I_WISH_DIFFERENTLY.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl bg-[#F9E6D2]/88 border border-[#C96B84]/25 p-5 sm:p-6"
              >
                <h3 className="font-editorial italic text-xl sm:text-2xl font-semibold text-[#6B1830] mb-4">
                  {item.title}
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-11 gap-4 items-center">
                  <div className="md:col-span-5 rounded-xl bg-[#FBF0E2]/90 p-4 border border-[#D88C9A]/20">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E2546] mb-1">
                      What I Did
                    </span>
                    <p className="text-sm leading-relaxed text-[#6E263A]">
                      {item.before}
                    </p>
                  </div>
                  <div className="md:col-span-1 flex justify-center">
                    <ArrowRight className="w-5 h-5 text-[#9E2546] rotate-90 md:rotate-0" />
                  </div>
                  <div className="md:col-span-5 rounded-xl bg-[#FADCE4]/85 p-4 border border-[#C96B84]/40">
                    <span className="block text-[10px] uppercase tracking-[0.2em] text-[#9E2546] mb-1">
                      What You Deserved
                    </span>
                    <p className="text-sm leading-relaxed text-[#4B1424]">
                      {item.after}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      </ScrollReveal>

      <ScrollReveal>
        <HandwrittenNote stamp="Accountability" tilt="right" className="max-w-2xl mx-auto">
          {CHAPTER_4_CONTENT.handwrittenNote}
        </HandwrittenNote>
      </ScrollReveal>
    </div>
  );
}
