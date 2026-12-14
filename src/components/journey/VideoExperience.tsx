"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  Captions,
  Heart,
  Maximize2,
  Minimize2,
  Music,
  Pause,
  Play,
  RotateCcw,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  EMOTIONAL_VIDEOS,
  FINAL_VIDEO_TRANSITION,
  VIDEO_EXPERIENCE_HEADER,
  VideoSceneConfig,
} from "@/data/videoExperience";
import { useExperience } from "@/context/ExperienceContext";

type ScenePhase = "prelude" | "playing" | "final_fade";

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return "0:00";
  const mins = Math.floor(sec / 60);
  const secs = Math.floor(sec % 60);
  return `${mins}:${String(secs).padStart(2, "0")}`;
}

export function VideoExperience() {
  const router = useRouter();
  const {
    isMusicPlaying,
    toggleMusicPlay,
    pauseMusicForVideo,
    setCalmMode,
  } = useExperience();

  const currentVideo: VideoSceneConfig = useMemo(
    () => EMOTIONAL_VIDEOS[0],
    []
  );

  const [phase, setPhase] = useState<ScenePhase>("prelude");
  const [isPlaying, setIsPlaying] = useState(false);
  // Video always starts muted until Muskaan explicitly enables sound
  const [isMuted, setIsMuted] = useState(true);
  const [soundEnabledByUser, setSoundEnabledByUser] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [captionsPaused, setCaptionsPaused] = useState(false);
  const [frozenCaptionText, setFrozenCaptionText] = useState<string | null>(null);
  const [hasStartedOnce, setHasStartedOnce] = useState(false);
  const [isFadingOutVideo, setIsFadingOutVideo] = useState(false);
  const [showMomentsDrawer, setShowMomentsDrawer] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const stageRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    setCalmMode(false);
  }, [setCalmMode]);

  useEffect(() => {
    const onFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener("fullscreenchange", onFsChange);
    return () => document.removeEventListener("fullscreenchange", onFsChange);
  }, []);

  useEffect(() => {
    if (
      phase === "playing" &&
      currentVideo.hasImportantOriginalAudio &&
      !isMuted &&
      isMusicPlaying
    ) {
      pauseMusicForVideo();
    }
  }, [
    phase,
    currentVideo.hasImportantOriginalAudio,
    isMuted,
    isMusicPlaying,
    pauseMusicForVideo,
  ]);

  useEffect(() => {
    const syncTime = () => {
      const vid = videoRef.current;
      if (vid) {
        setCurrentTime(vid.currentTime);
        if (vid.duration && Number.isFinite(vid.duration)) {
          setDuration(vid.duration);
        }
      }
      if (isPlaying) {
        rafRef.current = requestAnimationFrame(syncTime);
      }
    };

    if (isPlaying) {
      rafRef.current = requestAnimationFrame(syncTime);
    }

    return () => {
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [isPlaying]);

  const activeCaptionObj = useMemo(() => {
    return (
      currentVideo.captions.find(
        (cap) => currentTime >= cap.startTime && currentTime <= cap.endTime
      ) ?? null
    );
  }, [currentVideo.captions, currentTime]);

  const displayedCaption = useMemo(() => {
    if (captionsPaused) {
      return frozenCaptionText ?? activeCaptionObj?.text ?? null;
    }
    return activeCaptionObj?.text ?? null;
  }, [captionsPaused, frozenCaptionText, activeCaptionObj]);

  const handleToggleCaptionsPause = () => {
    setCaptionsPaused((prev) => {
      const next = !prev;
      if (next) {
        const latestPassed =
          activeCaptionObj ??
          [...currentVideo.captions]
            .reverse()
            .find((c) => currentTime >= c.startTime) ??
          currentVideo.captions[0] ??
          null;
        setFrozenCaptionText(latestPassed?.text ?? null);
      } else {
        setFrozenCaptionText(null);
      }
      return next;
    });
  };

  const toggleBrowserFullscreen = useCallback(async () => {
    try {
      if (!document.fullscreenElement && stageRef.current) {
        await stageRef.current.requestFullscreen();
      } else if (document.fullscreenElement) {
        await document.exitFullscreen();
      }
    } catch {
      // Ignore if fullscreen API is restricted
    }
  }, []);

  const startVideo = () => {
    setPhase("playing");
    setHasStartedOnce(true);
    setTimeout(() => {
      const vid = videoRef.current;
      if (!vid) return;
      const shouldBeMuted = !soundEnabledByUser;
      vid.muted = shouldBeMuted;
      setIsMuted(shouldBeMuted);
      if (!shouldBeMuted && currentVideo.hasImportantOriginalAudio) {
        pauseMusicForVideo();
      }
      vid
        .play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
    }, 80);
  };

  const togglePlayPause = () => {
    const vid = videoRef.current;
    if (!vid) return;
    if (vid.paused) {
      if (!vid.muted && currentVideo.hasImportantOriginalAudio) {
        pauseMusicForVideo();
      }
      vid
        .play()
        .then(() => {
          setIsPlaying(true);
          setHasStartedOnce(true);
        })
        .catch(() => setIsPlaying(false));
    } else {
      vid.pause();
      setIsPlaying(false);
    }
  };

  const toggleMute = () => {
    const vid = videoRef.current;
    if (!vid) return;
    const nextMuted = !vid.muted;
    vid.muted = nextMuted;
    setIsMuted(nextMuted);
    setSoundEnabledByUser(!nextMuted);
    if (!nextMuted && currentVideo.hasImportantOriginalAudio) {
      pauseMusicForVideo();
    }
  };

  const handleSeek = (targetSeconds: number) => {
    const vid = videoRef.current;
    if (!vid) return;
    const clamped = Math.max(
      0,
      Math.min(duration || currentVideo.durationSeconds, targetSeconds)
    );
    vid.currentTime = clamped;
    setCurrentTime(clamped);
    if (captionsPaused) {
      const matched = currentVideo.captions.find(
        (c) => clamped >= c.startTime && clamped <= c.endTime
      );
      setFrozenCaptionText(matched?.text ?? null);
    }
  };

  const handleReplay = () => {
    const vid = videoRef.current;
    setIsFadingOutVideo(false);
    setCaptionsPaused(false);
    setFrozenCaptionText(null);
    if (phase !== "playing") {
      setPhase("playing");
      setTimeout(() => {
        const v = videoRef.current;
        if (!v) return;
        v.currentTime = 0;
        v.muted = isMuted;
        v.play()
          .then(() => setIsPlaying(true))
          .catch(() => setIsPlaying(false));
      }, 80);
      return;
    }
    if (!vid) return;
    vid.currentTime = 0;
    setCurrentTime(0);
    vid
      .play()
      .then(() => setIsPlaying(true))
      .catch(() => setIsPlaying(false));
  };

  const handleVideoEnded = () => {
    setIsPlaying(false);
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    setIsFadingOutVideo(true);
    setTimeout(() => {
      setPhase("final_fade");
      setIsFadingOutVideo(false);
    }, 1150);
  };

  const handleOptionalBackgroundMusic = () => {
    if (
      phase === "playing" &&
      currentVideo.hasImportantOriginalAudio &&
      !isMuted
    ) {
      const vid = videoRef.current;
      if (vid) {
        vid.muted = true;
        setIsMuted(true);
        setSoundEnabledByUser(false);
      }
    }
    toggleMusicPlay();
  };

  const totalDuration = duration > 0 ? duration : currentVideo.durationSeconds;
  const progressPct =
    totalDuration > 0 ? Math.min(100, (currentTime / totalDuration) * 100) : 0;

  return (
    <main
      ref={stageRef}
      className="relative min-h-screen w-full overflow-hidden bg-[radial-gradient(circle_at_50%_15%,#FAD8E2_0%,#FBF0E1_50%,#F6CED9_100%)] text-[#4B1424]"
    >
      <AnimatePresence mode="wait">
        {/* PRELUDE BEFORE FULL-SCREEN VIDEO */}
        {phase === "prelude" && (
          <motion.div
            key="prelude-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.55 }}
            className="relative z-20 min-h-screen flex flex-col justify-between px-4 sm:px-8 pt-5 pb-12"
          >
            <header className="max-w-4xl w-full mx-auto flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => router.push("/")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C96B84]/35 bg-[#FBF0E2]/85 px-3.5 py-1.5 text-xs text-[#6E2238] hover:text-[#4B1424] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#9E2546]" />
                <span className="font-editorial italic text-sm">Back</span>
              </button>

              <button
                type="button"
                onClick={handleOptionalBackgroundMusic}
                className="inline-flex items-center gap-2 rounded-full border border-[#C96B84]/35 bg-[#FBF0E2]/90 px-3.5 py-1.5 text-xs text-[#4B1424] transition-colors cursor-pointer"
              >
                <Music className="w-3.5 h-3.5 text-[#9E2546]" />
                <span className="font-editorial italic text-sm">
                  {isMusicPlaying ? "Pause Song" : "Music: Off"}
                </span>
              </button>
            </header>

            <div className="max-w-2xl w-full mx-auto text-center my-auto py-8">
              <p className="font-editorial italic text-xs uppercase tracking-[0.26em] text-[#9E2546] font-semibold mb-2">
                {VIDEO_EXPERIENCE_HEADER.eyebrow}
              </p>
              <h1 className="font-editorial italic text-4xl sm:text-5xl font-semibold text-[#6B1830] tracking-wide gold-glow-text mb-7">
                {VIDEO_EXPERIENCE_HEADER.title}
              </h1>

              <div className="rounded-3xl border border-[#C96B84]/30 bg-gradient-to-br from-[#FBF0E2]/92 to-[#FADCE4]/88 backdrop-blur-md px-7 py-11 sm:px-12 sm:py-14 shadow-[0_24px_65px_rgba(143,36,66,0.16)]">
                <div className="mx-auto mb-6 w-12 h-12 rounded-full wax-seal border border-[#D894A5]/50 flex items-center justify-center">
                  <Heart className="w-5 h-5 text-[#FBF0E2] fill-[#F7C2D0]/45" />
                </div>

                {currentVideo.openingCaption && (
                  <p className="font-editorial italic text-2xl sm:text-3xl leading-[1.55] text-[#4B1424] whitespace-pre-line mb-9">
                    “{currentVideo.openingCaption}”
                  </p>
                )}

                <div className="flex flex-col items-center gap-3">
                  <button
                    type="button"
                    onClick={startVideo}
                    className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#B83B5E] via-[#9E294A] to-[#8F2442] text-[#FBF0E2] px-8 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.18em] shadow-[0_12px_30px_rgba(143,36,66,0.28)] hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Play className="w-4 h-4 fill-current" />
                    <span className="font-editorial italic text-base">
                      Watch Full Video
                    </span>
                  </button>
                  <span className="font-editorial italic text-sm text-[#7A3246]">
                    Starts muted — tap Video Audio On anytime inside the player 🥺
                  </span>
                </div>
              </div>
            </div>

            <div className="h-4" />
          </motion.div>
        )}

        {/* FULL-SCREEN VIDEO STAGE WITH ON-SCREEN REALISATION CAPTIONS & EMOJIS */}
        {phase === "playing" && (
          <motion.section
            key="fullscreen-video-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: isFadingOutVideo ? 0 : 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: isFadingOutVideo ? 1.05 : 0.55 }}
            className="fixed inset-0 z-30 flex flex-col justify-between bg-[radial-gradient(circle_at_50%_15%,#FAD8E2_0%,#FBF0E1_50%,#F6CED9_100%)]"
          >
            {/* Top Floating Bar */}
            <header className="relative z-30 w-full max-w-5xl mx-auto px-3 sm:px-6 pt-3 pb-1 flex items-center justify-between gap-2 shrink-0">
              <button
                type="button"
                onClick={() => setPhase("prelude")}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C96B84]/35 bg-[#FBF0E2]/90 px-3 py-1.5 text-xs text-[#6E2238] hover:text-[#4B1424] transition-colors cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-[#9E2546]" />
                <span className="font-editorial italic text-sm">Back</span>
              </button>

              <p className="font-editorial italic text-sm sm:text-base font-semibold text-[#6B1830] truncate">
                Kuch Baatein Dil Se... ❤️
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={handleOptionalBackgroundMusic}
                  title="Optional background music"
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#C96B84]/35 bg-[#FBF0E2]/90 px-3 py-1.5 text-xs text-[#4B1424] cursor-pointer"
                >
                  <Music className="w-3.5 h-3.5 text-[#9E2546]" />
                  <span className="hidden sm:inline font-editorial italic text-sm">
                    {isMusicPlaying ? "Pause Song" : "Music: Off"}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={toggleBrowserFullscreen}
                  aria-label={isFullscreen ? "Exit fullscreen" : "Enter fullscreen"}
                  className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[#C96B84]/35 bg-[#FBF0E2]/90 text-[#6B1830] hover:bg-[#FADCE4] cursor-pointer"
                >
                  {isFullscreen ? (
                    <Minimize2 className="w-3.5 h-3.5" />
                  ) : (
                    <Maximize2 className="w-3.5 h-3.5" />
                  )}
                </button>
              </div>
            </header>

            {/* Full-Viewport Video Container with On-Screen Captions */}
            <div className="relative flex-1 min-h-0 w-full flex items-center justify-center px-2 sm:px-6 py-1">
              <div className="relative h-full w-full max-w-4xl flex items-center justify-center rounded-3xl overflow-hidden border border-[#C96B84]/40 bg-[#3A111D] shadow-[0_24px_75px_rgba(143,36,66,0.22)]">
                <video
                  ref={videoRef}
                  src={currentVideo.src}
                  playsInline
                  muted={isMuted}
                  preload="metadata"
                  onLoadedMetadata={(e) => {
                    const dur = e.currentTarget.duration;
                    if (dur && Number.isFinite(dur)) setDuration(dur);
                  }}
                  onPlay={() => setIsPlaying(true)}
                  onPause={() => setIsPlaying(false)}
                  onEnded={handleVideoEnded}
                  onClick={togglePlayPause}
                  className="h-full w-full object-contain cursor-pointer"
                />

                {/* Tap to Play Overlay when paused at 0 */}
                {!isPlaying && currentTime === 0 && (
                  <button
                    type="button"
                    onClick={togglePlayPause}
                    aria-label="Play video"
                    className="absolute inset-0 flex items-center justify-center bg-[#3A111D]/35 hover:bg-[#3A111D]/20 transition-colors cursor-pointer"
                  >
                    <span className="w-16 h-16 rounded-full bg-[#B83B5E]/92 text-[#FBF0E2] flex items-center justify-center shadow-[0_0_30px_rgba(184,59,94,0.45)]">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </span>
                  </button>
                )}

                {/* ON-SCREEN REALISATION TEXT & CRYING/EMOTIONAL EMOJIS OVER VIDEO */}
                <div className="pointer-events-none absolute inset-x-3 sm:inset-x-8 bottom-3 sm:bottom-5 z-20 flex justify-center">
                  <AnimatePresence mode="wait">
                    {displayedCaption && (
                      <motion.div
                        key={displayedCaption}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -6, scale: 0.98 }}
                        transition={{ duration: 0.45 }}
                        className="max-w-xl w-full rounded-2xl border border-[#C96B84]/50 bg-[#FBF0E2]/90 backdrop-blur-md px-4 py-3 sm:px-6 sm:py-3.5 text-center shadow-[0_12px_32px_rgba(75,20,36,0.28)]"
                      >
                        <p className="font-editorial italic text-lg sm:text-2xl leading-snug text-[#4B1424] font-semibold">
                          “{displayedCaption}”
                        </p>
                        {captionsPaused && (
                          <span className="mt-1 block text-[10px] uppercase tracking-[0.2em] text-[#9E2546] font-semibold">
                            Pinned • Tap Resume Captions
                          </span>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>

                {/* Collapsible Moments Revisit Drawer inside video area */}
                <AnimatePresence>
                  {showMomentsDrawer && (
                    <motion.div
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 14 }}
                      className="absolute inset-x-3 bottom-3 z-30 max-h-[55%] overflow-y-auto rounded-2xl border border-[#C96B84]/50 bg-[#FBF0E2]/95 backdrop-blur-md p-3.5 shadow-2xl"
                    >
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-editorial italic text-xs uppercase tracking-[0.2em] text-[#8F2442] font-semibold">
                          Tap any realisation moment to revisit
                        </span>
                        <button
                          type="button"
                          onClick={() => setShowMomentsDrawer(false)}
                          className="text-xs text-[#8F2442] underline cursor-pointer"
                        >
                          Close
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                        {currentVideo.captions.map((cap, idx) => {
                          const isCurrentCap =
                            currentTime >= cap.startTime &&
                            currentTime <= cap.endTime;
                          return (
                            <button
                              key={cap.id}
                              type="button"
                              onClick={() => {
                                handleSeek(cap.startTime + 0.05);
                                setShowMomentsDrawer(false);
                              }}
                              className={`text-left rounded-xl border px-3 py-2 text-xs transition-all cursor-pointer font-editorial italic ${
                                isCurrentCap
                                  ? "border-[#8F2442] bg-[#8F2442] text-[#FBF0E2]"
                                  : "border-[#C96B84]/30 bg-[#FADCE4]/70 text-[#4B1424] hover:border-[#8F2442]"
                              }`}
                            >
                              <span
                                className={`font-semibold mr-1.5 ${
                                  isCurrentCap ? "text-[#F9D6B5]" : "text-[#9E2546]"
                                }`}
                              >
                                {formatTime(cap.startTime)}
                              </span>
                              <span>
                                {idx + 1}. {cap.text}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* Compact Full-Screen Bottom Controls */}
            <footer className="relative z-30 w-full max-w-4xl mx-auto px-3 sm:px-6 pb-3 pt-1 shrink-0">
              <div className="rounded-2xl border border-[#C96B84]/35 bg-[#FBF0E2]/92 backdrop-blur-md px-3.5 py-2.5 shadow-md">
                {/* Progress Bar */}
                <div className="flex items-center gap-2.5">
                  <span className="font-editorial italic text-xs text-[#6E263A] w-9">
                    {formatTime(currentTime)}
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={totalDuration}
                    step={0.1}
                    value={currentTime}
                    onChange={(e) => handleSeek(parseFloat(e.target.value))}
                    aria-label="Video timeline"
                    className="flex-1 accent-[#B83B5E] cursor-pointer h-1.5"
                  />
                  <span className="font-editorial italic text-xs text-[#6E263A] w-16 text-right">
                    {Math.round(progressPct)}% • {formatTime(totalDuration)}
                  </span>
                </div>

                {/* Action Buttons */}
                <div className="mt-2 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={togglePlayPause}
                      className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] px-3.5 py-1.5 text-xs font-semibold hover:brightness-110 transition-all cursor-pointer"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Play</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={toggleMute}
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                        isMuted
                          ? "border-[#C96B84]/45 bg-[#FADCE4]/85 text-[#6E2238] hover:bg-[#F7CED9]"
                          : "border-[#8F2442] bg-[#8F2442] text-[#FBF0E2]"
                      }`}
                    >
                      {isMuted ? (
                        <>
                          <VolumeX className="w-3.5 h-3.5 text-[#9E2546]" />
                          <span>Sound Off — Tap for Audio</span>
                        </>
                      ) : (
                        <>
                          <Volume2 className="w-3.5 h-3.5 text-[#FBF0E2]" />
                          <span>Video Sound On</span>
                        </>
                      )}
                    </button>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleToggleCaptionsPause}
                      className={`inline-flex items-center gap-1 rounded-full border px-2.5 py-1.5 text-xs transition-colors cursor-pointer ${
                        captionsPaused
                          ? "border-[#8F2442] bg-[#8F2442] text-[#FBF0E2]"
                          : "border-[#C96B84]/35 bg-[#FADCE4]/60 text-[#6E2238] hover:text-[#4B1424]"
                      }`}
                    >
                      <Captions className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">
                        {captionsPaused ? "Resume Text" : "Pause Text"}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowMomentsDrawer((s) => !s)}
                      className="inline-flex items-center gap-1 rounded-full border border-[#C96B84]/35 bg-[#FADCE4]/60 px-2.5 py-1.5 text-xs text-[#6E2238] hover:text-[#4B1424] cursor-pointer"
                    >
                      <Bookmark className="w-3.5 h-3.5 text-[#9E2546]" />
                      <span>Moments</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleReplay}
                      className="inline-flex items-center gap-1 rounded-full border border-[#C96B84]/35 bg-[#FADCE4]/60 px-2.5 py-1.5 text-xs text-[#6E2238] hover:text-[#4B1424] cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5 text-[#9E2546]" />
                      <span className="hidden sm:inline">Replay</span>
                    </button>

                    {hasStartedOnce && (
                      <button
                        type="button"
                        onClick={() => {
                          const vid = videoRef.current;
                          if (vid && !vid.paused) vid.pause();
                          setIsPlaying(false);
                          if (document.fullscreenElement) {
                            document.exitFullscreen().catch(() => {});
                          }
                          setPhase("final_fade");
                        }}
                        className="inline-flex items-center gap-1 rounded-full border border-[#8F2442]/45 px-3 py-1.5 text-xs font-semibold text-[#6B1830] hover:bg-[#FADCE4] cursor-pointer"
                      >
                        <span>Continue</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </footer>
          </motion.section>
        )}

        {/* FINAL VIDEO FADE & TRANSITION TO APOLOGY PAGE */}
        {phase === "final_fade" && (
          <motion.section
            key="final-video-fade"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.0 }}
            className="relative z-20 min-h-screen flex items-center justify-center px-5 py-12"
          >
            <div className="w-full max-w-xl rounded-3xl border border-[#C96B84]/35 bg-gradient-to-br from-[#FBF0E2]/95 to-[#FADCE4]/92 px-7 py-14 sm:px-12 sm:py-20 text-center shadow-[0_30px_85px_rgba(143,36,66,0.2)]">
              <motion.div
                animate={{ scale: [1, 1.08, 1] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut" }}
                className="mx-auto mb-7 w-14 h-14 rounded-full wax-seal border border-[#D894A5]/50 flex items-center justify-center"
              >
                <Heart className="w-6 h-6 text-[#FBF0E2] fill-[#F7C2D0]/50" />
              </motion.div>

              <div className="space-y-4 mb-10">
                {FINAL_VIDEO_TRANSITION.lines.map((line, i) => (
                  <motion.p
                    key={line}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.3 + i * 0.45, duration: 0.7 }}
                    className={`font-editorial italic ${
                      i === 0
                        ? "text-4xl sm:text-5xl text-[#7A1B36] gold-glow-text"
                        : "text-xl sm:text-2xl leading-relaxed text-[#4B1424]"
                    }`}
                  >
                    {line}
                  </motion.p>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.4, duration: 0.65 }}
                className="flex flex-col sm:flex-row items-center justify-center gap-4"
              >
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-2 rounded-full border border-[#C96B84]/45 bg-[#FADCE4]/80 px-6 py-3.5 text-xs text-[#5C1A2D] hover:bg-[#F7CED9] transition-colors cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#9E2546]" />
                  <span>Replay Video</span>
                </button>

                <button
                  type="button"
                  onClick={() => router.push("/apology")}
                  className="inline-flex items-center gap-2.5 rounded-full bg-gradient-to-r from-[#B83B5E] via-[#9E294A] to-[#8F2442] text-[#FBF0E2] px-9 py-4 text-xs sm:text-sm font-semibold uppercase tracking-[0.2em] shadow-[0_12px_32px_rgba(143,36,66,0.3)] hover:brightness-110 transition-all cursor-pointer"
                >
                  <span className="font-editorial italic text-base">
                    {FINAL_VIDEO_TRANSITION.buttonLabel}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </motion.div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
}
