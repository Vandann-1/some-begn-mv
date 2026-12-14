"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { MotionConfig } from "framer-motion";
import { CHAPTERS } from "@/data/chapters";

interface ExperienceContextValue {
  visitedChapters: number[];
  lastVisitedChapter: number;
  markChapterVisited: (chapterNumber: number) => void;
  introCompleted: boolean;
  completeIntro: () => void;
  resetIntro: () => void;
  animationsPaused: boolean;
  toggleAnimationsPaused: () => void;
  calmMode: boolean;
  setCalmMode: (calm: boolean) => void;
  skipAnimations: boolean;
  setSkipAnimations: (skip: boolean) => void;
  isDrawerOpen: boolean;
  setIsDrawerOpen: (open: boolean) => void;
  // Audio / music & SFX controls
  isMusicPlaying: boolean;
  isMusicMuted: boolean;
  musicVolume: number;
  musicDisabled: boolean;
  sfxEnabled: boolean;
  toggleMusicPlay: () => void;
  toggleMusicMute: () => void;
  setMusicVolume: (vol: number) => void;
  setMusicDisabled: (disabled: boolean) => void;
  pauseMusicForVideo: () => void;
  toggleSfx: () => void;
  progressPercent: number;
}

const ExperienceContext = createContext<ExperienceContextValue | null>(null);

export function ExperienceProvider({ children }: { children: React.ReactNode }) {
  const [visitedChapters, setVisitedChapters] = useState<number[]>([1]);
  const [lastVisitedChapter, setLastVisitedChapter] = useState<number>(1);
  const [introCompleted, setIntroCompleted] = useState<boolean>(false);
  const [animationsPaused, setAnimationsPaused] = useState(false);
  const [calmMode, setCalmMode] = useState(false);
  const [skipAnimations, setSkipAnimations] = useState(false);
  const [isDrawerOpen, setIsDrawerOpen] = useState(false);

  // Audio state (strictly off until Muskaan explicitly chooses to play it)
  const [isMusicPlaying, setIsMusicPlaying] = useState(false);
  const [isMusicMuted, setIsMusicMuted] = useState(false);
  const [musicVolume, setMusicVolumeState] = useState(0.42);
  const [musicDisabled, setMusicDisabledState] = useState(false);
  const [sfxEnabled, setSfxEnabled] = useState(true);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    try {
      const savedChapters = localStorage.getItem("muskaan-visited-chapters");
      if (savedChapters) {
        const parsed = JSON.parse(savedChapters);
        if (Array.isArray(parsed)) setVisitedChapters(parsed);
      }
      const savedLast = localStorage.getItem("muskaan-last-chapter");
      if (savedLast) {
        const num = Number(savedLast);
        if (num >= 1 && num <= CHAPTERS.length) setLastVisitedChapter(num);
      }
      const savedIntro = localStorage.getItem("muskaan-intro-completed");
      if (savedIntro === "true") {
        setIntroCompleted(true);
      }
      const savedSfx = localStorage.getItem("muskaan-sfx-enabled");
      if (savedSfx === "false") {
        setSfxEnabled(false);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (animationsPaused) {
      document.documentElement.classList.add("animations-paused");
    } else {
      document.documentElement.classList.remove("animations-paused");
    }
  }, [animationsPaused]);

  useEffect(() => {
    let savedDisabled = false;
    try {
      savedDisabled = localStorage.getItem("muskaan-music-disabled") === "true";
      if (savedDisabled) setMusicDisabledState(true);
    } catch {
      // Ignore storage errors
    }

    const audio = new Audio("/audio/muskaan-song.mp3");
    audio.loop = true;
    audio.preload = "none";
    audio.volume = musicVolume;
    audio.muted = isMusicMuted || savedDisabled;
    audioRef.current = audio;

    // Background music stays strictly OFF until the user explicitly chooses to play it.
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = musicVolume;
    audio.muted = isMusicMuted || musicDisabled;
    if (musicDisabled && isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
    }
  }, [musicVolume, isMusicMuted, musicDisabled, isMusicPlaying]);

  const toggleMusicPlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio || musicDisabled) return;
    if (isMusicPlaying) {
      audio.pause();
      setIsMusicPlaying(false);
      try {
        localStorage.setItem("muskaan-music-paused", "true");
      } catch {
        // Ignore
      }
    } else {
      try {
        localStorage.setItem("muskaan-music-paused", "false");
      } catch {
        // Ignore
      }
      audio
        .play()
        .then(() => setIsMusicPlaying(true))
        .catch(() => setIsMusicPlaying(false));
    }
  }, [isMusicPlaying, musicDisabled]);

  const pauseMusicForVideo = useCallback(() => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
      setIsMusicPlaying(false);
    }
  }, []);

  const toggleMusicMute = useCallback(() => {
    setIsMusicMuted((prev) => !prev);
  }, []);

  const setMusicVolume = useCallback((vol: number) => {
    setMusicVolumeState(Math.max(0, Math.min(1, vol)));
  }, []);

  const setMusicDisabled = useCallback((disabled: boolean) => {
    setMusicDisabledState(disabled);
    try {
      localStorage.setItem("muskaan-music-disabled", String(disabled));
    } catch {
      // Ignore
    }
    if (disabled && audioRef.current) {
      audioRef.current.pause();
      setIsMusicPlaying(false);
    }
  }, []);

  const toggleSfx = useCallback(() => {
    setSfxEnabled((prev) => {
      const next = !prev;
      try {
        localStorage.setItem("muskaan-sfx-enabled", String(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const completeIntro = useCallback(() => {
    setIntroCompleted(true);
    try {
      localStorage.setItem("muskaan-intro-completed", "true");
    } catch {
      // Ignore
    }
  }, []);

  const resetIntro = useCallback(() => {
    setIntroCompleted(false);
    try {
      localStorage.setItem("muskaan-intro-completed", "false");
    } catch {
      // Ignore
    }
  }, []);

  const markChapterVisited = useCallback((chapterNumber: number) => {
    setLastVisitedChapter(chapterNumber);
    try {
      localStorage.setItem("muskaan-last-chapter", String(chapterNumber));
    } catch {
      // Ignore
    }
    setVisitedChapters((prev) => {
      if (prev.includes(chapterNumber)) return prev;
      const next = [...prev, chapterNumber].sort((a, b) => a - b);
      try {
        localStorage.setItem("muskaan-visited-chapters", JSON.stringify(next));
      } catch {
        // Ignore
      }
      return next;
    });
  }, []);

  const toggleAnimationsPaused = useCallback(() => {
    setAnimationsPaused((prev) => !prev);
  }, []);

  const progressPercent = useMemo(() => {
    return Math.round((visitedChapters.length / CHAPTERS.length) * 100);
  }, [visitedChapters]);

  const value = useMemo<ExperienceContextValue>(
    () => ({
      visitedChapters,
      lastVisitedChapter,
      markChapterVisited,
      introCompleted,
      completeIntro,
      resetIntro,
      animationsPaused,
      toggleAnimationsPaused,
      calmMode,
      setCalmMode,
      skipAnimations,
      setSkipAnimations,
      isDrawerOpen,
      setIsDrawerOpen,
      isMusicPlaying,
      isMusicMuted,
      musicVolume,
      musicDisabled,
      sfxEnabled,
      toggleMusicPlay,
      toggleMusicMute,
      setMusicVolume,
      setMusicDisabled,
      pauseMusicForVideo,
      toggleSfx,
      progressPercent,
    }),
    [
      visitedChapters,
      lastVisitedChapter,
      markChapterVisited,
      introCompleted,
      completeIntro,
      resetIntro,
      animationsPaused,
      toggleAnimationsPaused,
      calmMode,
      setCalmMode,
      skipAnimations,
      isDrawerOpen,
      isMusicPlaying,
      isMusicMuted,
      musicVolume,
      musicDisabled,
      sfxEnabled,
      toggleMusicPlay,
      toggleMusicMute,
      setMusicVolume,
      setMusicDisabled,
      pauseMusicForVideo,
      toggleSfx,
      progressPercent,
    ]
  );

  return (
    <ExperienceContext.Provider value={value}>
      <MotionConfig
        reducedMotion={
          animationsPaused || skipAnimations ? "always" : "user"
        }
      >
        {children}
      </MotionConfig>
    </ExperienceContext.Provider>
  );
}

export function useExperience(): ExperienceContextValue {
  const ctx = useContext(ExperienceContext);
  if (!ctx) {
    throw new Error("useExperience must be used inside ExperienceProvider");
  }
  return ctx;
}
