"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Gift, Sparkles } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";
import { playSoftChime } from "@/lib/soundEffects";
import { AutoTypedLetter } from "@/components/animations/TypewriterText";

export function GiftBox() {
  const [stage, setStage] = useState<"wrapped" | "untying" | "opened">("wrapped");
  const { sfxEnabled } = useExperience();

  const handleOpen = () => {
    if (stage !== "wrapped") return;
    setStage("untying");
    playSoftChime("milestone", sfxEnabled);
    setTimeout(() => {
      setStage("opened");
    }, 900);
  };

  return (
    <div className="text-center">
      <AnimatePresence mode="wait">
        {stage !== "opened" ? (
          <motion.div
            key="box-closed"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 1.05 }}
            className="flex flex-col items-center"
          >
            <motion.button
              type="button"
              onClick={handleOpen}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              className="relative w-64 h-60 rounded-3xl glass-romantic flex flex-col items-center justify-center p-6 cursor-pointer overflow-hidden"
            >
              {/* Ribbon cross */}
              <motion.div
                animate={
                  stage === "untying"
                    ? { scaleX: 1.6, opacity: 0 }
                    : { scaleX: 1, opacity: 1 }
                }
                transition={{ duration: 0.6 }}
                className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-3 bg-gradient-to-r from-[#D6B77A]/50 via-[#D6B77A] to-[#D6B77A]/50"
              />
              <motion.div
                animate={
                  stage === "untying"
                    ? { scaleY: 1.6, opacity: 0 }
                    : { scaleY: 1, opacity: 1 }
                }
                transition={{ duration: 0.6 }}
                className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-3 bg-gradient-to-b from-[#D6B77A]/50 via-[#D6B77A] to-[#D6B77A]/50"
              />

              {/* Lid / Icon */}
              <motion.div
                animate={
                  stage === "untying"
                    ? { y: -26, rotate: -10, scale: 1.15 }
                    : { y: 0, rotate: 0, scale: 1 }
                }
                transition={{ duration: 0.7 }}
                className="relative z-10 w-20 h-20 rounded-2xl wax-seal border-2 border-[#F9D6B5] flex items-center justify-center"
              >
                <Gift className="w-9 h-9 text-[#FBF0E2]" />
              </motion.div>

              <p className="relative z-10 mt-5 font-editorial italic text-2xl font-semibold text-[#6B1830]">
                {stage === "untying" ? "Untying Ribbon..." : "Tap To Untie Ribbon"}
              </p>
              <p className="relative z-10 font-handwriting text-xl text-[#8F2442]">
                Andar ek secret surprise hai
              </p>
            </motion.button>
          </motion.div>
        ) : (
          <motion.div
            key="box-opened"
            initial={{ opacity: 0, scale: 0.92, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-2xl mx-auto letter-paper rounded-3xl p-7 sm:p-10 text-left relative overflow-hidden"
          >
            <div className="flex flex-wrap items-center justify-between gap-2 mb-5 pb-4 border-b border-[#D88C9A]/30">
              <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.24em] text-[#571F35] font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-[#D6B77A]" />
                Gift Unwrapped • Secret Keepsake
              </span>
              <button
                type="button"
                onClick={() => setStage("wrapped")}
                className="text-xs text-[#571F35]/70 underline cursor-pointer"
              >
                Wrap gift again
              </button>
            </div>

            <p className="font-handwriting text-3xl text-[#571F35] mb-4">
              Sun Muskaan,
            </p>
            <AutoTypedLetter
              paragraphs={[
                "Agar tu yahan tak padhte hue pahunchi hai, toh sabse pehle, dil se thank you.\nYe chhota sa secret sirf tere liye hai: jab bhi tu bina kisi tension ke muskuraati hai, tab lagta hai is duniya ki saari thakan chhoti ho jaati hai.",
                "Chahe kal humara safar kisi bhi mod par jaaye, meri dua hamesha yahi rahegi ki teri zindagi mein sukoon, izzat, aur woh saari khushiyan rahein jinki tu haqdaar hai.",
              ]}
              speedMs={12}
              paragraphClassName="text-base leading-[1.9] text-[#30232B]"
              signature="Always cheering for your smile, Vandan"
              signatureClassName="mt-6 font-handwriting text-3xl text-[#571F35]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
