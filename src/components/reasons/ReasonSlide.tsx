"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Eye,
  Heart,
  Share2,
  Sparkles,
} from "lucide-react";
import { ReasonItem } from "@/data/reasons";
import { TypewriterText } from "@/components/animations/TypewriterText";

interface ReasonSlideProps {
  reason: ReasonItem;
  isFavourite: boolean;
  onToggleFavourite: (id: number) => void;
  onPrev: () => void;
  onNext: () => void;
  hasPrev: boolean;
  hasNext: boolean;
  direction: number;
}

export function ReasonSlide({
  reason,
  isFavourite,
  onToggleFavourite,
  onPrev,
  onNext,
  hasPrev,
  hasNext,
  direction,
}: ReasonSlideProps) {
  const [copied, setCopied] = useState(false);
  const [sharedMsg, setSharedMsg] = useState(false);
  const [concealed, setConcealed] = useState(false);

  const paddedId = String(reason.id).padStart(3, "0");
  const isTenMilestone = reason.id % 10 === 0;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`Reason #${paddedId}: ${reason.text}`);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Ignore clipboard failure
    }
  };

  const handleShare = async () => {
    const shareText = `Reason #${paddedId} for Muskaan: "${reason.text}"`;
    if (typeof navigator !== "undefined" && navigator.share) {
      try {
        await navigator.share({
          title: `Reason #${paddedId} • Muskaan`,
          text: shareText,
        });
        return;
      } catch {
        // Fallback to copy
      }
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setSharedMsg(true);
      setTimeout(() => setSharedMsg(false), 1800);
    } catch {
      // Ignore
    }
  };

  return (
    <motion.div
      key={reason.id}
      initial={{ opacity: 0, x: direction >= 0 ? 55 : -55, scale: 0.97 }}
      animate={{ opacity: 1, x: 0, scale: 1 }}
      exit={{ opacity: 0, x: direction >= 0 ? -55 : 55, scale: 0.97 }}
      transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
      className={`relative w-full max-w-2xl mx-auto rounded-[2rem] glass-romantic p-7 sm:p-12 border ${
        isTenMilestone
          ? "border-[#B83B5E]/60 shadow-[0_20px_55px_rgba(184,59,94,0.2)]"
          : "border-[#C96B84]/40"
      }`}
    >
      {/* Subtle 10-reason accent badge */}
      {isTenMilestone && (
        <div className="mb-4 flex justify-center">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FADCE4] border border-[#C96B84]/55 px-3 py-1 text-[10px] uppercase tracking-[0.22em] text-[#8F2442] font-semibold">
            <Sparkles className="w-3 h-3" />
            Every 10th Note Shimmer
          </span>
        </div>
      )}

      {/* Top row: Reason Number + Heart */}
      <div className="flex items-center justify-between gap-3 mb-8">
        <span className="inline-flex items-center gap-2 rounded-full bg-[#FADCE4]/90 border border-[#C96B84]/45 px-4 py-1.5 text-xs uppercase tracking-[0.24em] text-[#6B1830] font-semibold">
          REASON {paddedId}
        </span>

        <motion.button
          type="button"
          onClick={() => onToggleFavourite(reason.id)}
          whileTap={{ scale: 0.85 }}
          aria-label={isFavourite ? "Remove from favourites" : "Add to favourites"}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs border transition-all cursor-pointer ${
            isFavourite
              ? "bg-[#B83B5E] border-[#8F2442] text-[#FBF0E2] shadow-sm"
              : "bg-[#FBF0E2]/85 border-[#C96B84]/35 text-[#6E2238] hover:border-[#8F2442]"
          }`}
        >
          <motion.span
            animate={isFavourite ? { scale: [1, 1.35, 1] } : {}}
            transition={{ duration: 0.35 }}
          >
            <Heart
              className={`w-4 h-4 ${
                isFavourite ? "fill-[#F7C2D0] text-[#FBF0E2]" : "text-[#9E2546]"
              }`}
            />
          </motion.span>
          <span>{isFavourite ? "Favourited" : "Favourite"}</span>
        </motion.button>
      </div>

      {/* Main Reason Text */}
      <div className="min-h-[150px] sm:min-h-[175px] flex flex-col items-center justify-center text-center px-2">
        {concealed ? (
          <button
            type="button"
            onClick={() => setConcealed(false)}
            className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-6 py-3 text-xs font-bold uppercase tracking-[0.18em] cursor-pointer"
          >
            <Eye className="w-4 h-4" />
            <span>Tap To Reveal Reason #{paddedId}</span>
          </button>
        ) : (
          <TypewriterText
            as="h2"
            text={`“${reason.text}”`}
            speedMs={14}
            className="font-editorial italic text-3xl sm:text-5xl font-semibold text-[#4B1424] leading-[1.24] gold-glow-text"
          />
        )}
      </div>

      {/* Delicate Divider */}
      <div className="my-7 flex items-center justify-center gap-3">
        <span className="h-px w-14 bg-[#C96B84]/40" />
        <Heart className="w-3.5 h-3.5 text-[#B83B5E] fill-[#D96B88]/45" />
        <span className="h-px w-14 bg-[#C96B84]/40" />
      </div>

      {/* Card Actions + Prev / Next */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-1.5 text-xs text-[#6E2238] hover:border-[#8F2442] transition-colors cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-[#9E2546]" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5 text-[#9E2546]" />
                <span>Copy</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-1.5 text-xs text-[#6E2238] hover:border-[#8F2442] transition-colors cursor-pointer"
          >
            <Share2 className="w-3.5 h-3.5 text-[#9E2546]" />
            <span>{sharedMsg ? "Copied To Share" : "Share"}</span>
          </button>

          <button
            type="button"
            onClick={() => setConcealed((c) => !c)}
            className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-1.5 text-xs text-[#6E2238] hover:border-[#8F2442] transition-colors cursor-pointer"
          >
            <Eye className="w-3.5 h-3.5 text-[#9E2546]" />
            <span>{concealed ? "Show" : "Hide"}</span>
          </button>
        </div>

        <div className="flex items-center gap-2.5 w-full sm:w-auto justify-center">
          <button
            type="button"
            disabled={!hasPrev}
            onClick={onPrev}
            aria-label="Previous reason"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full glass-soft px-5 py-2.5 text-xs font-semibold text-[#6B1830] hover:border-[#8F2442] disabled:opacity-35 transition-all cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Previous</span>
          </button>

          <button
            type="button"
            disabled={!hasNext}
            onClick={onNext}
            aria-label="Next reason"
            className="flex-1 sm:flex-none inline-flex items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-5 py-2.5 text-xs font-bold hover:brightness-110 disabled:opacity-35 transition-all shadow-md cursor-pointer"
          >
            <span>Next</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
