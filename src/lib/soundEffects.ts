"use client";

// Subtle synthesized Web Audio chimes for interactions (never autoplays; respects sound toggle)
let audioCtx: AudioContext | null = null;

function getCtx(): AudioContext | null {
  if (typeof window === "undefined") return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) {
      audioCtx = new Ctx();
    }
  }
  if (audioCtx && audioCtx.state === "suspended") {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playSoftChime(
  kind: "unlock" | "envelope" | "milestone" | "sparkle",
  enabled: boolean
) {
  if (!enabled) return;
  try {
    const ctx = getCtx();
    if (!ctx) return;

    const now = ctx.currentTime;
    const notes =
      kind === "unlock"
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === "milestone"
          ? [440, 554.37, 659.25, 880]
          : kind === "envelope"
            ? [392, 493.88, 587.33]
            : [659.25, 880];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.0001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.045, now + idx * 0.08 + 0.03);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + idx * 0.08 + 0.48);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.52);
    });
  } catch {
    // Ignore audio errors if blocked by browser policy
  }
}
