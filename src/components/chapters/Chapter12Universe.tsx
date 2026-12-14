"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Heart, Sparkles, X } from "lucide-react";
import { MEDIA_ASSETS, getAsset } from "@/data/assets";
import {
  LITTLE_THINGS,
  RELATIONSHIP_STATS,
  TIMELINE_MOMENTS,
} from "@/data/memories";
import { MediaAsset } from "@/types";
import { useExperience } from "@/context/ExperienceContext";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { FunnyMemory } from "@/components/videos/FunnyMemory";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";
import { GiftBox } from "@/components/shared/GiftBox";
import { InteractiveRose } from "@/components/shared/InteractiveRose";
import { HiddenStar } from "@/components/shared/HiddenStar";
import { TypewriterText } from "@/components/animations/TypewriterText";

const GALLERY_IMAGES = MEDIA_ASSETS.filter((a) => a.kind === "image");

const FUNNY_MEMORIES_SHOWCASE = [
  {
    assetId: "funny-sleep-kiss-video",
    caption: "Romantic banne gaya tha aur comedy ho gayi.",
    badge: "Funny Video Clip",
  },
  {
    assetId: "late-night-intezaar-video",
    caption: "12:17 AM, Jab raat ko sirf tera khayal aur ye gaana chalta hai.",
    badge: "Late-Night Video",
  },
  {
    assetId: "maff-karde-motti",
    caption: "Madam ki court mein Vandan hamesha suspect hota hai.",
    badge: "Courtroom Drama",
  },
  {
    assetId: "madam-gussa-pleading",
    caption: "Madam ka gussa aur meri overthinking.",
    badge: "Mood Alert",
  },
  {
    assetId: "sorry-hug-pout",
    caption: "Serious baat karte karte hasi nikal jaana.",
    badge: "Cute Chaos",
  },
  {
    assetId: "folded-hands-apology",
    caption: "Is bande ki harkatein kabhi khatam nahi hongi.",
    badge: "Daily Episode",
  },
];

export function Chapter12Universe() {
  const { animationsPaused } = useExperience();
  const [lightboxAsset, setLightboxAsset] = useState<MediaAsset | null>(null);
  const [littleFilter, setLittleFilter] = useState<string>("all");
  const [selectedTimelineId, setSelectedTimelineId] = useState<string>(
    TIMELINE_MOMENTS[0].id
  );

  const filteredLittleThings =
    littleFilter === "all"
      ? LITTLE_THINGS
      : LITTLE_THINGS.filter((item) => item.category === littleFilter);

  const activeTimeline =
    TIMELINE_MOMENTS.find((m) => m.id === selectedTimelineId) ??
    TIMELINE_MOMENTS[0];

  const openLightboxAt = (offset: number) => {
    if (!lightboxAsset) return;
    const idx = GALLERY_IMAGES.findIndex((i) => i.id === lightboxAsset.id);
    if (idx === -1) return;
    const nextIdx = (idx + offset + GALLERY_IMAGES.length) % GALLERY_IMAGES.length;
    setLightboxAsset(GALLERY_IMAGES[nextIdx]);
  };

  return (
    <div className="space-y-16">
      {/* 1001 Reasons Portal */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-7 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 border border-[#C96B84]/50">
          <div className="space-y-2 max-w-xl text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.25em] text-[#9E2546] font-semibold">
              <Sparkles className="w-3.5 h-3.5" />
              Special Interactive Collection
            </span>
            <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424]">
              1001 Reasons Why You&apos;re My Favourite Person
            </h2>
            <TypewriterText
              text="Har ek reason apne alag glass card mein, swipe & keyboard navigation, favourites, milestones, aur aakhir mein Reason #1001 ka surprise envelope."
              speedMs={16}
              className="text-sm sm:text-base text-[#6E263A] leading-relaxed"
            />
          </div>
          <Link
            href="/1001-reasons"
            className="shrink-0 inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-6 py-3.5 text-xs sm:text-sm font-bold uppercase tracking-[0.14em] hover:brightness-110 transition-all shadow-[0_0_28px_rgba(214,183,122,0.45)]"
          >
            <Heart className="w-4 h-4 fill-[#571F35]/20" />
            <span>Open 1001 Reasons</span>
          </Link>
        </div>
      </ScrollReveal>

      {/* Hidden Star & Blooming Rose */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
        <InteractiveRose
          title="Tap Rose For A Universe Note"
          hiddenNote="Is poore universe mein sabse zyada chamak teri muskurahat aur teri saadgi ki hai."
        />
        <div className="flex flex-col items-center justify-center gap-4">
          <HiddenStar
            label="Hidden Star • Tap To Discover"
            secretMessage="Kabhi-kabhi humari silly ladaiyan bhi mujhe sabse zyada yaad aati hain, kyunki unmein bhi humara apna pan tha."
          />
        </div>
      </div>

      {/* Floating Polaroid Wall */}
      <section className="space-y-6">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold">
            Interactive Polaroid Wall • Tap Any Photo To Expand
          </p>
          <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424] mt-1">
            Our Memory Gallery
          </h2>
        </div>

        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {GALLERY_IMAGES.map((asset, idx) => (
            <motion.div
              key={asset.id}
              animate={
                animationsPaused
                  ? {}
                  : { y: idx % 2 === 0 ? [0, -6, 0] : [0, 6, 0] }
              }
              transition={{
                duration: 5 + idx * 0.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="break-inside-avoid"
            >
              <PolaroidCard
                asset={asset}
                tilt={idx % 2 === 0 ? "left" : "right"}
                onClick={() => setLightboxAsset(asset)}
              />
            </motion.div>
          ))}
        </div>
      </section>

      <BotanicalDivider label="Funny Videos & Clips" />

      {/* Funny Memories & Videos */}
      <section className="space-y-8">
        <div className="text-center max-w-2xl mx-auto">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold">
            Muted By Default • Tap Play &amp; Sound Anytime
          </p>
          <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424] mt-1">
            Funny Memories &amp; Clips
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {FUNNY_MEMORIES_SHOWCASE.map((item) => (
            <FunnyMemory
              key={item.assetId}
              asset={getAsset(item.assetId)}
              caption={item.caption}
              badge={item.badge}
            />
          ))}
        </div>
      </section>

      <BotanicalDivider label="Our Little Things" />

      {/* Our Little Things */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold">
              Inside Jokes &amp; Habits
            </p>
            <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424] mt-1">
              Our Little Things
            </h2>
          </div>

          <div className="flex flex-wrap gap-2">
            {["all", "joke", "habit", "conversation", "moment"].map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setLittleFilter(cat)}
                className={`rounded-full px-3.5 py-1.5 text-xs capitalize transition-colors cursor-pointer ${
                  littleFilter === cat
                    ? "bg-[#8F2442] text-[#FBF0E2] font-semibold"
                    : "glass-soft text-[#6E263A] hover:border-[#C96B84]"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredLittleThings.map((item) => (
            <article
              key={item.id}
              className="glass-romantic rounded-2xl p-6 flex flex-col justify-between"
            >
              <div>
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#9E2546] font-semibold">
                  {item.category}
                </span>
                <h3 className="font-editorial italic text-2xl font-semibold text-[#4B1424] mt-1">
                  {item.title}
                </h3>
                <TypewriterText
                  text={item.detail}
                  speedMs={15}
                  className="mt-2.5 text-sm leading-relaxed text-[#6E263A]"
                />
              </div>
              <p className="mt-4 pt-3 border-t border-[#C96B84]/20 font-handwriting text-xl text-[#6B1830]">
                {item.note}
              </p>
            </article>
          ))}
        </div>
      </section>

      <BotanicalDivider label="Secret Gift Box" />

      {/* Interactive Gift Box */}
      <section className="space-y-4">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold">
            Untie The Ribbon
          </p>
          <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424] mt-1">
            A Secret Surprise For You
          </h2>
        </div>
        <GiftBox />
      </section>

      {/* Interactive Memory Timeline Explorer */}
      <section className="space-y-6">
        <div className="text-center">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold">
            Interactive Milestones
          </p>
          <h2 className="font-editorial italic text-3xl sm:text-4xl font-semibold text-[#4B1424] mt-1">
            Memory Timeline Explorer
          </h2>
        </div>

        <div className="flex flex-wrap justify-center gap-2">
          {TIMELINE_MOMENTS.map((m, idx) => (
            <button
              key={m.id}
              type="button"
              onClick={() => setSelectedTimelineId(m.id)}
              className={`rounded-full px-4 py-2 text-xs font-medium transition-colors cursor-pointer ${
                m.id === activeTimeline.id
                  ? "bg-[#8F2442] text-[#FBF0E2] font-semibold"
                  : "glass-soft text-[#6E263A] hover:border-[#C96B84]"
              }`}
            >
              0{idx + 1}. {m.title}
            </button>
          ))}
        </div>

        <div className="glass-romantic rounded-3xl p-6 sm:p-9 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
          <div className="md:col-span-5">
            <PolaroidCard
              asset={getAsset(activeTimeline.assetId)}
              caption={activeTimeline.handwrittenNote}
            />
          </div>
          <div className="md:col-span-7 space-y-3">
            <span className="text-[11px] uppercase tracking-[0.22em] text-[#9E2546] font-semibold">
              {activeTimeline.phase} • {activeTimeline.dateLabel}
            </span>
            <h3 className="font-editorial italic text-3xl font-semibold text-[#4B1424]">
              {activeTimeline.title}
            </h3>
            <TypewriterText
              text={activeTimeline.description}
              speedMs={14}
              className="text-base leading-[1.85] text-[#4B1424]"
            />
          </div>
        </div>
      </section>

      {/* Real Stats */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {RELATIONSHIP_STATS.map((stat) => (
          <div
            key={stat.label}
            className="glass-romantic rounded-2xl p-6 text-center"
          >
            <p className="font-editorial italic text-4xl font-semibold text-[#9E2546]">
              {stat.value}
            </p>
            <p className="mt-1 text-xs uppercase tracking-[0.18em] text-[#6E263A] font-semibold">
              {stat.label}
            </p>
            <p className="mt-2 text-sm text-[#6E263A]">{stat.detail}</p>
          </div>
        ))}
      </section>

      {/* Lightbox */}
      <AnimatePresence>
        {lightboxAsset && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#4B1424]/85 backdrop-blur-md">
            <button
              type="button"
              onClick={() => setLightboxAsset(null)}
              aria-label="Close lightbox"
              className="absolute top-4 right-4 p-2.5 rounded-full bg-[#FBF0E2]/90 text-[#4B1424] hover:bg-[#FADCE4] cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <button
              type="button"
              onClick={() => openLightboxAt(-1)}
              aria-label="Previous image"
              className="p-2.5 rounded-full bg-[#FBF0E2]/90 text-[#4B1424] hover:bg-[#FADCE4] mr-2 sm:mr-4 cursor-pointer"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            <motion.div
              key={lightboxAsset.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="max-w-xl w-full letter-paper rounded-3xl p-4 sm:p-6 shadow-2xl text-center"
            >
              <div className="max-h-[65vh] w-full flex items-center justify-center overflow-hidden rounded-lg">
                <img
                  src={lightboxAsset.src}
                  alt={lightboxAsset.alt}
                  className="max-h-[65vh] w-auto object-contain"
                />
              </div>
              <p className="mt-4 font-handwriting text-2xl sm:text-3xl text-[#6B1830]">
                {lightboxAsset.caption}
              </p>
            </motion.div>

            <button
              type="button"
              onClick={() => openLightboxAt(1)}
              aria-label="Next image"
              className="p-2.5 rounded-full bg-[#FBF0E2]/90 text-[#4B1424] hover:bg-[#FADCE4] ml-2 sm:ml-4 cursor-pointer"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
