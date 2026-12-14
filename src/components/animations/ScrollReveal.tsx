"use client";

import React from "react";
import { motion } from "framer-motion";
import { useExperience } from "@/context/ExperienceContext";

interface ScrollRevealProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  yOffset?: number;
}

export function ScrollReveal({
  children,
  delay = 0,
  className = "",
  yOffset = 18,
}: ScrollRevealProps) {
  const { animationsPaused, skipAnimations } = useExperience();

  if (animationsPaused || skipAnimations) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      initial={{ opacity: 0.05, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: "some" }}
      transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
