"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Pause, Play, Sparkles, X } from "lucide-react";
import { TIMELINE_MOMENTS } from "@/data/memories";
import { MEDIA_ASSETS, getAsset } from "@/data/assets";
import { MediaAsset } from "@/types";
import { useExperience } from "@/context/ExperienceContext";
import { ScrollReveal } from "@/components/animations/ScrollReveal";
import { PolaroidCard } from "@/components/shared/PolaroidCard";
import { HandwrittenNote } from "@/components/shared/HandwrittenNote";
import { BotanicalDivider } from "@/components/shared/BotanicalDivider";
import { FunnyMemory } from "@/components/videos/FunnyMemory";
import { InteractiveRose } from "@/components/shared/InteractiveRose";
import { AutoTypedLetter } from "@/components/animations/TypewriterText";

const GARDEN_IMAGES = MEDIA_ASSETS.filter((a) => a.kind === "image");

export function Chapter02Timeline() {
  const { animationsPaused, skipAnimations } = useExperience();
  const [albumPage, setAlbumPage] = useState(0);
  const [slideshowPlaying, setSlideshowPlaying] = useState(true);
  const [lightboxAsset, setLightboxAsset] = useState<MediaAsset | null>(null);

  const funnySleepVideo = getAsset("funny-sleep-kiss-video");

  useEffect(() => {
    if (!slideshowPlaying || animationsPaused || skipAnimations) return;
    const timer = setInterval(() => {
      setAlbumPage((prev) => (prev + 1) % GARDEN_IMAGES.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [slideshowPlaying, animationsPaused, skipAnimations]);

  const currentAlbumAsset = GARDEN_IMAGES[albumPage];

  return (
    <div className="space-y-14">
      {/* Intro Prose */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-10">
          <p className="text-xs uppercase tracking-[0.26em] text-[#9E2546] font-semibold mb-3">
            18 December 2024 to 18 December 2026 • Memory Garden
          </p>
          <AutoTypedLetter
            paragraphs={[
              "Do saal sunne mein sirf ek number lagta hai, Muskaan.\nLekin jab peeche mud kar dekhta hu toh ismein hazaar baatein, an-ginat raatein, chhoti-chhoti khushiyan, aur hum dono ke badalne ki poori kahani dikhti hai.",
              "Pehli baar jab humari baatein lambi hone lagi thin, tab kisi ko pata nahi tha ki ek aam si pehchaan dil ke itne kareeb aa jaayegi.\nYe Memory Garden unhi yaadon ka ek chhota sa bagicha hai. Click karke har photo aur album page dekh sakti ho.",
            ]}
            speedMs={13}
            paragraphClassName="text-base sm:text-lg leading-[1.9] text-[#4B1424]"
          />
        </div>
      </ScrollReveal>

      {/* Interactive Photo Album Page-Flipper */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
            <div>
              <p className="text-[11px] uppercase tracking-[0.24em] text-[#9E2546] font-semibold">
                Interactive Photo Album • Page {albumPage + 1} of {GARDEN_IMAGES.length}
              </p>
              <h2 className="font-editorial italic text-3xl font-semibold text-[#4B1424]">
                Turn The Album Pages
              </h2>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setSlideshowPlaying((p) => !p)}
                className="inline-flex items-center gap-1.5 rounded-full glass-soft px-3.5 py-1.5 text-xs font-medium text-[#6B1830] hover:border-[#C96B84] cursor-pointer"
              >
                {slideshowPlaying && !animationsPaused ? (
                  <>
                    <Pause className="w-3.5 h-3.5 text-[#9E2546]" />
                    <span>Pause Flip</span>
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5 text-[#9E2546]" />
                    <span>Auto Flip</span>
                  </>
                )}
              </button>
              <button
                type="button"
                aria-label="Previous album page"
                onClick={() =>
                  setAlbumPage(
                    (prev) => (prev - 1 + GARDEN_IMAGES.length) % GARDEN_IMAGES.length
                  )
                }
                className="p-2 rounded-full glass-soft text-[#6B1830] hover:border-[#C96B84] cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                aria-label="Next album page"
                onClick={() =>
                  setAlbumPage((prev) => (prev + 1) % GARDEN_IMAGES.length)
                }
                className="p-2 rounded-full glass-soft text-[#6B1830] hover:border-[#C96B84] cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          <div className="max-w-md mx-auto perspective-1000">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentAlbumAsset.id}
                initial={{ opacity: 0, rotateY: -14, x: 24 }}
                animate={{ opacity: 1, rotateY: 0, x: 0 }}
                exit={{ opacity: 0, rotateY: 14, x: -24 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                <PolaroidCard
                  asset={currentAlbumAsset}
                  onClick={() => setLightboxAsset(currentAlbumAsset)}
                />
              </motion.div>
            </AnimatePresence>

            <div className="mt-5 flex justify-center gap-2">
              {GARDEN_IMAGES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`View album page ${idx + 1}`}
                  onClick={() => setAlbumPage(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === albumPage
                      ? "w-7 bg-[#D6B77A]"
                      : "w-2 bg-[#D88C9A]/45 hover:bg-[#D88C9A]"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </ScrollReveal>

      {/* Floating Polaroid Garden + Blooming Rose */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6">
          {GARDEN_IMAGES.slice(0, 4).map((asset, idx) => (
            <motion.div
              key={asset.id}
              animate={
                animationsPaused
                  ? {}
                  : { y: idx % 2 === 0 ? [0, -8, 0] : [0, 8, 0] }
              }
              transition={{
                duration: 4.5 + idx * 0.6,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            >
              <PolaroidCard
                asset={asset}
                tilt={idx % 2 === 0 ? "left" : "right"}
                onClick={() => setLightboxAsset(asset)}
              />
            </motion.div>
          ))}
        </div>

        <div className="lg:col-span-5 space-y-6">
          <InteractiveRose
            title="Tap Rose For A Hidden Note"
            hiddenNote="Chahe waqt kitna bhi aage badh jaaye, woh pehle din wali warmth mere dil mein hamesha mehfooz rahegi."
          />
          <HandwrittenNote stamp="Two Years" tilt="left">
            “Har chhote pal, har random hasi, aur har mushkil seekh ke saath, ye do saal sirf time nahi the, ye humari kahani thi.”
          </HandwrittenNote>
        </div>
      </div>

      <BotanicalDivider label="Animated Timeline" />

      {/* Horizontal Scrolling Relationship Timeline */}
      <ScrollReveal>
        <div>
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-editorial italic text-3xl font-semibold text-[#4B1424]">
              Our Story Timeline
            </h2>
            <span className="text-xs text-[#9E2546]">Scroll sideways →</span>
          </div>

          <div className="flex gap-6 overflow-x-auto pb-6 snap-x snap-mandatory">
            {TIMELINE_MOMENTS.map((moment, idx) => {
              const asset = getAsset(moment.assetId);
              return (
                <article
                  key={moment.id}
                  className="snap-start shrink-0 w-[85vw] sm:w-[360px] glass-romantic rounded-2xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] uppercase tracking-[0.2em] text-[#9E2546] font-semibold">
                        {moment.phase}
                      </span>
                      <span className="text-[11px] text-[#6E263A]">
                        0{idx + 1}
                      </span>
                    </div>

                    <div
                      className="w-full rounded-xl overflow-hidden bg-[#FBF0E2]/95 mb-4 max-h-52 flex items-center justify-center p-2"
                      style={{ aspectRatio: asset.aspectRatio }}
                    >
                      <img
                        src={asset.src}
                        alt={asset.alt}
                        loading="lazy"
                        className="w-full h-full max-h-48 object-contain"
                      />
                    </div>

                    <p className="text-[11px] uppercase tracking-[0.16em] text-[#9E2546] font-semibold">
                      {moment.dateLabel}
                    </p>
                    <h3 className="font-editorial italic text-2xl font-semibold text-[#4B1424] mt-1">
                      {moment.title}
                    </h3>
                    <AutoTypedLetter
                      paragraphs={[moment.description]}
                      speedMs={13}
                      showControls={false}
                      paragraphClassName="mt-2.5 text-sm leading-relaxed text-[#4B1424]"
                    />
                  </div>

                  <p className="mt-4 pt-3 border-t border-[#C96B84]/20 font-handwriting text-xl text-[#6B1830]">
                    {moment.handwrittenNote}
                  </p>
                </article>
              );
            })}
          </div>
        </div>
      </ScrollReveal>

      {/* Cute Funny Interlude */}
      <ScrollReveal>
        <div className="glass-romantic rounded-3xl p-6 sm:p-10 text-center">
          <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.22em] text-[#9E2546] mb-3">
            <Sparkles className="w-3.5 h-3.5" />
            <span>And Because We Weren&apos;t Always Serious...</span>
          </div>
          <h3 className="font-editorial italic text-3xl font-semibold text-[#4B1424] mb-6">
            Me Trying To Be Romantic At Night
          </h3>
          <FunnyMemory
            asset={funnySleepVideo}
            caption="Romantic banne gaya tha aur comedy ho gayi."
            badge="Funny Video Clip"
          />
        </div>
      </ScrollReveal>

      {/* Lightbox Modal */}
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
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.94 }}
              className="max-w-lg w-full letter-paper rounded-3xl p-5 text-center"
            >
              <img
                src={lightboxAsset.src}
                alt={lightboxAsset.alt}
                className="max-h-[65vh] mx-auto object-contain rounded-lg"
              />
              <p className="mt-4 font-handwriting text-3xl text-[#6B1830]">
                {lightboxAsset.caption}
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
