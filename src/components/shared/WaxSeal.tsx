"use client";

import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";

interface WaxSealProps {
  label?: string;
  monogram?: string;
  onBreak: () => void;
}

export function WaxSeal({
  label = "Click Wax Seal To Break & Read",
  monogram = "V ♥ M",
  onBreak,
}: WaxSealProps) {
  return (
    <div className="flex flex-col items-center justify-center py-6">
      <motion.button
        type="button"
        onClick={onBreak}
        whileHover={{ scale: 1.07, rotate: -3 }}
        whileTap={{ scale: 0.92 }}
        className="relative w-24 h-24 rounded-full wax-seal flex flex-col items-center justify-center text-[#FFF1DC] cursor-pointer group border-2 border-[#D6B77A]/50"
      >
        <span className="font-editorial text-lg font-semibold tracking-wider">
          {monogram}
        </span>
        <Sparkles className="w-3.5 h-3.5 text-[#D6B77A] mt-0.5 opacity-80 group-hover:opacity-100" />
        <span
          aria-hidden="true"
          className="absolute -inset-2 rounded-full border border-[#D6B77A]/30 animate-ping opacity-25 pointer-events-none"
        />
      </motion.button>
      <p className="mt-4 font-editorial italic text-xs uppercase tracking-[0.24em] text-[#8F2442] font-semibold">
        {label}
      </p>
    </div>
  );
}
