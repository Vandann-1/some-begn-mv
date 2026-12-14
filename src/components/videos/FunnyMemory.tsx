"use client";

import React, { useEffect, useRef, useState } from "react";
import { Pause, Play, RotateCcw, Volume2, VolumeX, Sparkles } from "lucide-react";
import { MediaAsset } from "@/types";
import { useExperience } from "@/context/ExperienceContext";

interface FunnyMemoryProps {
  asset: MediaAsset;
  caption?: string;
  badge?: string;
  autoPlayMuted?: boolean;
  className?: string;
}

export function FunnyMemory({
  asset,
  caption,
  badge = "Funny & Cute Moment",
  autoPlayMuted = false,
  className = "",
}: FunnyMemoryProps) {
  const { animationsPaused, pauseMusicForVideo } = useExperience();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(true); // Never autoplay with sound

  // Respect visibility & paused animations for autoPlayMuted videos
  useEffect(() => {
    if (asset.kind !== "video" || !autoPlayMuted) return;
    const video = videoRef.current;
    const container = containerRef.current;
    if (!video || !container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!video) return;
        if (entry.isIntersecting && !animationsPaused) {
          video.muted = true;
          setIsMuted(true);
          video
            .play()
            .then(() => setIsPlaying(true))
            .catch(() => setIsPlaying(false));
        } else {
          video.pause();
          setIsPlaying(false);
        }
      },
      { threshold: 0.45 }
    );

    observer.observe(container);
    return () => observer.disconnect();
  }, [asset.kind, autoPlayMuted, animationsPaused]);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const video = videoRef.current;
    if (!video) return;
    const nextMuted = !video.muted;
    video.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted) {
      pauseMusicForVideo();
    }
  };

  const replay = () => {
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const displayCaption = caption ?? asset.funnyCaption ?? asset.caption;

  return (
    <div
      ref={containerRef}
      className={`polaroid-frame relative max-w-md mx-auto w-full ${className}`}
    >
      {/* Top stamp */}
      <div className="flex items-center justify-between mb-2.5 px-1">
        <span className="inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.2em] text-[#6B1830] font-semibold bg-[#F5DDE2]/70 px-2.5 py-1 rounded-full">
          <Sparkles className="w-3 h-3 text-[#C7A16A]" />
          {badge}
        </span>
        {asset.handwrittenNote && (
          <span className="font-handwriting text-base text-[#6B1830]/75">
            {asset.handwrittenNote}
          </span>
        )}
      </div>

      {/* Media container preserving original aspect ratio */}
      <div
        className="relative w-full overflow-hidden rounded-sm bg-[#30232B]/5 flex items-center justify-center max-h-[460px]"
        style={{ aspectRatio: asset.aspectRatio }}
      >
        {asset.kind === "video" ? (
          <video
            ref={videoRef}
            src={asset.src}
            playsInline
            muted={isMuted}
            loop
            preload="metadata"
            onPlay={() => setIsPlaying(true)}
            onPause={() => setIsPlaying(false)}
            onClick={togglePlay}
            className="w-full h-full max-h-[460px] object-contain cursor-pointer bg-[#1f161b]"
          />
        ) : (
          <img
            src={asset.src}
            alt={asset.alt}
            loading="lazy"
            className="w-full h-full max-h-[460px] object-contain"
          />
        )}
      </div>

      {/* Controls for video */}
      {asset.kind === "video" && (
        <div className="mt-3 flex items-center justify-between gap-2 px-1">
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={togglePlay}
              aria-label={isPlaying ? "Pause video" : "Play video"}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#8F2442] text-[#FBF0E2] text-xs font-medium hover:bg-[#731B34] transition-colors cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? "Pause" : "Play"}</span>
            </button>

            <button
              type="button"
              onClick={toggleMute}
              aria-label={isMuted ? "Unmute video" : "Mute video"}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#FADCE4] text-[#6B1830] border border-[#D88C9A]/40 text-xs font-medium hover:bg-[#F5DDE2] transition-colors cursor-pointer"
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isMuted ? "Muted" : "Sound On"}</span>
            </button>
          </div>

          <button
            type="button"
            onClick={replay}
            aria-label="Replay video"
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-[#6B1830]/80 hover:text-[#6B1830] hover:bg-[#FADCE4] text-xs transition-colors cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Replay</span>
          </button>
        </div>
      )}

      {/* Caption */}
      <div className="mt-3 px-1 text-center">
        <p className="font-handwriting text-xl sm:text-2xl text-[#6B1830] leading-snug">
          “{displayCaption}”
        </p>
      </div>
    </div>
  );
}
