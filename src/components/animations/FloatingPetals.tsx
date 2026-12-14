"use client";

import React from "react";
import { motion } from "framer-motion";
import { useExperience } from "@/context/ExperienceContext";

interface PetalSpec {
  id: number;
  left: string;
  size: number;
  delay: number;
  duration: number;
  drift: number;
  rotate: number;
}

const PETALS: PetalSpec[] = [
  { id: 1, left: "6%", size: 15, delay: 0, duration: 13, drift: 30, rotate: 45 },
  { id: 2, left: "16%", size: 12, delay: 2.5, duration: 15, drift: -24, rotate: -30 },
  { id: 3, left: "28%", size: 16, delay: 1.2, duration: 14, drift: 36, rotate: 60 },
  { id: 4, left: "44%", size: 13, delay: 4.4, duration: 16, drift: -26, rotate: -45 },
  { id: 5, left: "58%", size: 15, delay: 1.8, duration: 13.5, drift: 22, rotate: 35 },
  { id: 6, left: "72%", size: 14, delay: 3.9, duration: 15.5, drift: -32, rotate: -55 },
  { id: 7, left: "86%", size: 13, delay: 0.9, duration: 14.5, drift: -20, rotate: 25 },
  { id: 8, left: "94%", size: 12, delay: 5.2, duration: 16, drift: -28, rotate: -15 },
];

export function FloatingPetals({
  intensity = "subtle",
}: {
  intensity?: "subtle" | "celebration";
}) {
  const { animationsPaused, skipAnimations, calmMode } = useExperience();

  if (animationsPaused || skipAnimations || calmMode) {
    return null;
  }

  const activePetals =
    intensity === "celebration" ? PETALS : PETALS.slice(0, 5);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 overflow-hidden z-10"
    >
      {activePetals.map((petal) => (
        <motion.div
          key={petal.id}
          initial={{ y: -40, x: 0, opacity: 0, rotate: petal.rotate }}
          animate={{
            y: ["0vh", "108vh"],
            x: [0, petal.drift, -petal.drift / 2, petal.drift / 3],
            opacity: [0, 0.72, 0.55, 0],
            rotate: [petal.rotate, petal.rotate + 210],
          }}
          transition={{
            duration: petal.duration,
            delay: petal.delay,
            repeat: Infinity,
            ease: "linear",
          }}
          style={{ left: petal.left, position: "absolute", top: "-24px" }}
        >
          <svg
            width={petal.size}
            height={petal.size * 1.3}
            viewBox="0 0 20 26"
            fill="none"
          >
            <path
              d="M10 1C15.5 5 19 11.5 17 18.5C15.5 23.5 11.5 25 10 25C8.5 25 4.5 23.5 3 18.5C1 11.5 4.5 5 10 1Z"
              fill={petal.id % 2 === 0 ? "#D65E7D" : "#EA8FA6"}
              fillOpacity={0.75}
            />
          </svg>
        </motion.div>
      ))}
    </div>
  );
}
