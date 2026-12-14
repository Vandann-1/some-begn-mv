"use client";

import React, { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft, ArrowRight, BookOpen, Heart, Search, Sparkles } from "lucide-react";
import {
  ALL_1001_THINGS,
  FINAL_1001_APOLOGY_PARAGRAPH,
  THINGS_PAGES,
  getThingsForPage,
} from "@/data/thousandThings";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";

export function ThousandThingsReader() {
  const searchParams = useSearchParams();
  const initialPageParam = Number(searchParams.get("page") ?? "1");
  const initialPage =
    initialPageParam >= 1 && initialPageParam <= THINGS_PAGES.length
      ? initialPageParam
      : 1;

  const [currentPage, setCurrentPage] = useState<number>(initialPage);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    if (initialPageParam >= 1 && initialPageParam <= THINGS_PAGES.length) {
      setCurrentPage(initialPageParam);
    }
  }, [initialPageParam]);

  const pageMeta =
    THINGS_PAGES.find((p) => p.pageNumber === currentPage) ?? THINGS_PAGES[0];

  const pageItems = useMemo(() => {
    const trimmed = searchQuery.trim().toLowerCase();
    if (trimmed) {
      return ALL_1001_THINGS.filter(
        (item) =>
          item.text.toLowerCase().includes(trimmed) ||
          String(item.number) === trimmed
      );
    }
    return getThingsForPage(currentPage);
  }, [currentPage, searchQuery]);

  const goToPage = (page: number) => {
    setSearchQuery("");
    setCurrentPage(page);
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-[calc(100vh-3.5rem)] bg-gradient-to-b from-[#FADCE4]/70 via-[#FBF0E1]/85 to-[#F9DCE4] pb-20">
      <div className="max-w-4xl mx-auto px-4 sm:px-8 pt-10 sm:pt-14">
        {/* Header */}
        <header className="text-center max-w-2xl mx-auto mb-10">
          <div className="inline-flex items-center gap-2 rounded-full bg-[#F5DDE2]/75 px-4 py-1.5 text-[11px] uppercase tracking-[0.24em] text-[#6B1830] font-semibold mb-4">
            <Sparkles className="w-3.5 h-3.5 text-[#C7A16A]" />
            <span>7-Page Keepsake Edition • All 1001 Lines</span>
          </div>

          <h1 className="font-editorial italic text-4xl sm:text-5xl md:text-[54px] font-semibold text-[#6B1830] leading-tight">
            1001 Things You Are to Me, Muskaan
          </h1>

          <p className="mt-3 font-handwriting text-2xl sm:text-3xl text-[#9E2546]">
            7 pages taaki tu aaram se har ek line padh sake, aur #1001 par ek dil se maafi
          </p>
        </header>

        {/* 7-Page Navigation Bar + Search */}
        <div className="rounded-3xl bg-[#FBF0E2]/92 border border-[#C96B84]/35 p-4 sm:p-6 shadow-sm mb-10 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-[#6B1830] font-medium">
              <BookOpen className="w-4 h-4 text-[#9E2546]" />
              <span>
                Page {currentPage} of {THINGS_PAGES.length}:{" "}
                <strong>{pageMeta.title}</strong> ({pageMeta.rangeLabel})
              </span>
            </div>

            <div className="relative w-full sm:w-64">
              <Search className="w-3.5 h-3.5 text-[#6B1830]/55 absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search number or word..."
                className="w-full rounded-full border border-[#C7A16A]/40 bg-[#FBF0E2] pl-8 pr-4 py-1.5 text-xs text-[#4B1424] focus:outline-none focus:border-[#571F35]"
              />
            </div>
          </div>

          {/* 7 Page Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-7 gap-2">
            {THINGS_PAGES.map((p) => {
              const active = p.pageNumber === currentPage && !searchQuery.trim();
              return (
                <button
                  key={p.pageNumber}
                  type="button"
                  onClick={() => goToPage(p.pageNumber)}
                  className={`rounded-xl px-3 py-2 text-center border transition-all cursor-pointer ${
                    active
                      ? "bg-[#8F2442] text-[#FBF0E2] border-[#571F35] shadow-sm"
                      : "bg-[#FBF0E2] text-[#6B1830] border-[#C7A16A]/30 hover:bg-[#FADCE4]"
                  }`}
                >
                  <span className="block text-[10px] uppercase tracking-[0.16em] opacity-75">
                    Page {p.pageNumber}
                  </span>
                  <span className="block text-xs font-semibold mt-0.5">
                    {p.rangeLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Page Intro Banner */}
        {!searchQuery.trim() && (
          <div className="text-center mb-8">
            <p className="text-xs uppercase tracking-[0.22em] text-[#9E2546] font-semibold">
              Page {pageMeta.pageNumber} • Numbers {pageMeta.rangeLabel}
            </p>
            <h2 className="font-editorial italic text-2xl sm:text-3xl font-semibold text-[#6B1830] mt-1">
              {pageMeta.title}
            </h2>
            <p className="mt-1 text-sm text-[#4B1424]/75">{pageMeta.subtitle}</p>
          </div>
        )}

        {/* List of Items */}
        <div className="space-y-3">
          {pageItems.map((item) => {
            if (item.isFinalApologyParagraph) {
              return (
                <article
                  key={item.number}
                  id="thing-1001"
                  className="mt-10 letter-paper rounded-3xl p-7 sm:p-11 border-2 border-[#571F35]/30 shadow-xl"
                >
                  <div className="flex items-center justify-between gap-2 mb-5 pb-4 border-b border-[#D88C9A]/30">
                    <span className="inline-flex items-center gap-2 rounded-full bg-[#8F2442] text-[#FBF0E2] px-4 py-1 text-xs font-semibold tracking-[0.16em] uppercase">
                      <Heart className="w-3.5 h-3.5 fill-[#F5DDE2]" />
                      Thing #1001 • From My Heart
                    </span>
                    <span className="font-handwriting text-2xl text-[#9E2546]">
                      The Most Honest One
                    </span>
                  </div>
                  <p className="text-base sm:text-[18px] leading-[1.95] text-[#4B1424] font-normal">
                    {FINAL_1001_APOLOGY_PARAGRAPH.replace(/^1001\.\s*/, "")}
                  </p>
                  <p className="mt-6 font-handwriting text-3xl text-[#6B1830]">
                   , With all my heart &amp; genuine apology, Vandan
                  </p>
                </article>
              );
            }

            return (
              <div
                key={item.number}
                className="flex items-baseline gap-4 rounded-xl bg-[#FBF0E2]/90 border border-[#C96B84]/25 px-4 py-3 sm:px-6 sm:py-3.5 hover:border-[#8F2442]/50 transition-colors"
              >
                <span className="shrink-0 w-12 font-editorial italic text-lg font-semibold text-[#9E2546]">
                  #{item.number}
                </span>
                <p className="font-editorial italic text-lg sm:text-xl text-[#4B1424] leading-relaxed">
                  {item.text}
                </p>
              </div>
            );
          })}

          {pageItems.length === 0 && (
            <div className="text-center py-12 rounded-2xl bg-[#FBF0E2]/90 border border-[#C96B84]/30">
              <p className="text-sm text-[#4B1424]/75">
                No matching line found for &ldquo;{searchQuery}&rdquo;.
              </p>
            </div>
          )}
        </div>

        <BotanicalDivider />

        {/* Page Pagination Footer */}
        {!searchQuery.trim() && (
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <button
              type="button"
              disabled={currentPage <= 1}
              onClick={() => goToPage(currentPage - 1)}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full border border-[#C7A16A]/45 bg-[#FFFDF9] px-6 py-3 text-xs font-semibold text-[#6B1830] hover:bg-[#FADCE4] disabled:opacity-35 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Previous Page</span>
            </button>

            <span className="text-xs text-[#6B1830]/80 font-medium">
              Page {currentPage} of {THINGS_PAGES.length}
            </span>

            {currentPage < THINGS_PAGES.length ? (
              <button
                type="button"
                onClick={() => goToPage(currentPage + 1)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#8F2442] text-[#FBF0E2] px-6 py-3 text-xs font-semibold hover:bg-[#731B34] transition-colors shadow-md cursor-pointer"
              >
                <span>Next Page ({currentPage + 1} of {THINGS_PAGES.length})</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <Link
                href="/chapters/december-18-our-anniversary"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full bg-[#8F2442] text-[#FBF0E2] px-6 py-3 text-xs font-semibold hover:bg-[#731B34] transition-colors shadow-md"
              >
                <span>Go to Chapter 13 Finale</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
