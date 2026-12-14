"use client";

import React, { useState } from "react";
import { Music, Pause, Play, Volume2, VolumeX, Ban, Sparkles } from "lucide-react";
import { useExperience } from "@/context/ExperienceContext";

export function MusicPlayer() {
  const {
    isMusicPlaying,
    isMusicMuted,
    musicVolume,
    musicDisabled,
    sfxEnabled,
    toggleMusicPlay,
    toggleMusicMute,
    setMusicVolume,
    setMusicDisabled,
    toggleSfx,
  } = useExperience();

  const [expanded, setExpanded] = useState(false);

  return (
    <div className="relative">
      <div className="flex items-center gap-1 rounded-full bg-[#FBF0E2]/90 border border-[#C96B84]/40 px-2 py-1 shadow-sm backdrop-blur-md">
        <button
          type="button"
          onClick={toggleMusicPlay}
          disabled={musicDisabled}
          aria-label={isMusicPlaying ? "Pause background song" : "Play background song"}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full bg-gradient-to-r from-[#B83B5E] to-[#8F2442] text-[#FBF0E2] hover:brightness-110 disabled:opacity-40 transition-all cursor-pointer"
        >
          {isMusicPlaying ? (
            <Pause className="w-3.5 h-3.5" />
          ) : (
            <Play className="w-3.5 h-3.5 ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          className="hidden sm:inline-flex items-center gap-1.5 px-1.5 text-xs text-[#4B1424] hover:text-[#8F2442] cursor-pointer"
        >
          <Music className="w-3.5 h-3.5 text-[#9E2546]" />
          <span className="max-w-[96px] truncate font-editorial italic text-sm">
            {musicDisabled
              ? "Audio Off"
              : isMusicPlaying
                ? "Our Song"
                : "Play Song"}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleMusicMute}
          disabled={musicDisabled}
          aria-label={isMusicMuted ? "Unmute audio" : "Mute audio"}
          className="inline-flex items-center justify-center w-7 h-7 rounded-full hover:bg-[#FADCE4] text-[#6E2238] disabled:opacity-40 transition-colors cursor-pointer"
        >
          {isMusicMuted || musicDisabled ? (
            <VolumeX className="w-3.5 h-3.5" />
          ) : (
            <Volume2 className="w-3.5 h-3.5" />
          )}
        </button>
      </div>

      {expanded && (
        <div className="absolute right-0 mt-2 w-64 rounded-2xl glass-romantic p-4 shadow-2xl z-50 text-[#4B1424]">
          <div className="flex items-center justify-between mb-2">
            <span className="font-editorial italic text-xs font-semibold uppercase tracking-[0.18em] text-[#8F2442]">
              Sound &amp; Ambience
            </span>
            <button
              type="button"
              onClick={() => setExpanded(false)}
              className="text-xs text-[#7A3246] hover:text-[#4B1424] cursor-pointer"
            >
              Close
            </button>
          </div>
          <p className="font-editorial italic text-sm text-[#6E263A] mb-3">
            Music stays off until you choose to play it, and can be paused or muted anytime.
          </p>

          <label className="block text-xs text-[#6E263A] mb-1">
            Volume: {Math.round(musicVolume * 100)}%
          </label>
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={musicVolume}
            disabled={musicDisabled}
            onChange={(e) => setMusicVolume(parseFloat(e.target.value))}
            className="w-full accent-[#B83B5E] cursor-pointer mb-3"
          />

          <div className="space-y-2">
            <button
              type="button"
              onClick={toggleSfx}
              className="w-full inline-flex items-center justify-between rounded-lg border border-[#C96B84]/35 px-3 py-1.5 text-xs text-[#4B1424] hover:bg-[#FADCE4]/70 transition-colors cursor-pointer"
            >
              <span className="inline-flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#9E2546]" />
                <span>Interaction Chimes</span>
              </span>
              <span className="text-[#8F2442] font-semibold">
                {sfxEnabled ? "On" : "Off"}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMusicDisabled(!musicDisabled)}
              className="w-full inline-flex items-center justify-center gap-1.5 rounded-lg border border-[#C96B84]/40 px-3 py-1.5 text-xs text-[#6E2238] hover:bg-[#FADCE4]/70 transition-colors cursor-pointer"
            >
              <Ban className="w-3.5 h-3.5" />
              <span>{musicDisabled ? "Enable Music" : "Disable Music"}</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
