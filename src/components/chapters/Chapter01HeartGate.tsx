"use client";

import React from "react";
import { useRouter } from "next/navigation";
import { HeartGate } from "@/components/opening/HeartGate";
import { HiddenStar } from "@/components/shared/HiddenStar";

export function Chapter01HeartGate() {
  const router = useRouter();

  return (
    <div className="space-y-10">
      <div className="glass-romantic rounded-3xl p-6 sm:p-10">
        <HeartGate
          enterLabel="STEP INTO CHAPTER 02: MEMORY GARDEN"
          onEnter={() => router.push("/chapters/two-years-one-story")}
        />
      </div>

      <div className="flex justify-center">
        <HiddenStar
          label="Hidden Star • Tap To Read"
          secretMessage="Koi pressure nahi hai Muskaan, har chapter tumhare sukoon aur tumhari pace ke hisaab se bana hai."
        />
      </div>
    </div>
  );
}
