"use client";

import React from "react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

export function StatusPulse() {
  const isReducedMotion = useReducedMotion();

  return (
    <span className="relative flex h-2 w-2" aria-hidden="true">
      <span 
        className={cn(
          "absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75",
          !isReducedMotion && "animate-ping-subtle"
        )}
      />
      <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
    </span>
  );
}
