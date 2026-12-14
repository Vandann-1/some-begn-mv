"use client";

import React from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BookOpen, Sparkles } from "lucide-react";
import { CHAPTERS } from "@/data/chapters";
import { useExperience } from "@/context/ExperienceContext";

interface ChapterFooterNavProps {
  currentNumber: number;
}

export function ChapterFooterNav({ currentNumber }: ChapterFooterNavProps) {
  const { setIsDrawerOpen } = useExperience();
  const prevChapter = CHAPTERS.find((c) => c.number === currentNumber - 1);
  const nextChapter = CHAPTERS.find((c) => c.number === currentNumber + 1);

  const prevHref = prevChapter
    ? `/chapters/${prevChapter.slug}`
    : "/anniversary";
  const nextHref = nextChapter
    ? `/chapters/${nextChapter.slug}`
    : "/1001-reasons";

  return (
    <nav
      aria-label="Chapter pagination"
      className="mt-16 pt-10 border-t border-[#C96B84]/30"
    >
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
        {prevChapter ? (
          <Link
            href={prevHref}
            className="group flex items-center gap-3 rounded-2xl glass-romantic px-5 py-4 hover:border-[#8F2442]/50 transition-all sm:max-w-[44%]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-[#9E2546] group-hover:-translate-x-1 transition-transform" />
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E2546] font-semibold">
                Previous • Chapter {String(prevChapter.number).padStart(2, "0")}
              </p>
              <p className="font-editorial italic text-lg font-semibold text-[#4B1424] truncate">
                {prevChapter.shortTitle}
              </p>
            </div>
          </Link>
        ) : (
          <Link
            href="/anniversary"
            className="group flex items-center gap-3 rounded-2xl glass-romantic px-5 py-4 hover:border-[#8F2442]/50 transition-all sm:max-w-[44%]"
          >
            <ArrowLeft className="w-4 h-4 shrink-0 text-[#9E2546] group-hover:-translate-x-1 transition-transform" />
            <div className="min-w-0">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#9E2546] font-semibold">
                Return
              </p>
              <p className="font-editorial italic text-lg font-semibold text-[#4B1424] truncate">
                Opening Invitation
              </p>
            </div>
          </Link>
        )}

        <button
          type="button"
          onClick={() => setIsDrawerOpen(true)}
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C96B84]/45 bg-[#FADCE4]/85 px-4 py-2.5 text-xs font-medium text-[#5C1A2D] hover:bg-[#F7CED9] transition-colors cursor-pointer"
        >
          <BookOpen className="w-3.5 h-3.5 text-[#9E2546]" />
          <span className="font-editorial italic text-sm">
            Chapter {String(currentNumber).padStart(2, "0")} of 13
          </span>
        </button>

        {nextChapter ? (
          <Link
            href={nextHref}
            className="group flex items-center justify-end gap-3 rounded-2xl bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-5 py-4 hover:brightness-110 transition-all shadow-lg sm:max-w-[44%]"
          >
            <div className="min-w-0 text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F9D6B5] font-semibold">
                Next • Chapter {String(nextChapter.number).padStart(2, "0")}
              </p>
              <p className="font-editorial italic text-lg font-semibold truncate">
                {nextChapter.shortTitle}
              </p>
            </div>
            <ArrowRight className="w-4 h-4 shrink-0 group-hover:translate-x-1 transition-transform" />
          </Link>
        ) : (
          <Link
            href="/1001-reasons"
            className="group flex items-center justify-end gap-3 rounded-2xl bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-5 py-4 hover:brightness-110 transition-all shadow-lg sm:max-w-[44%]"
          >
            <div className="min-w-0 text-right">
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#F9D6B5] font-semibold">
                Special Collection
              </p>
              <p className="font-editorial italic text-lg font-semibold truncate">
                1001 Reasons For You
              </p>
            </div>
            <Sparkles className="w-4 h-4 shrink-0" />
          </Link>
        )}
      </div>
    </nav>
  );
}
