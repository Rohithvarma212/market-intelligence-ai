"use client";

import React, { useState, useRef, useEffect } from "react";
import { Pause, Volume2, Headset } from "lucide-react";
import { AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

export function AudioPlayer() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  const initAudio = () => {
    if (audioCtxRef.current) return;
    
    const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
    const ctx = new AudioContextClass();
    audioCtxRef.current = ctx;

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0, ctx.currentTime);
    gain.connect(ctx.destination);
    gainNodeRef.current = gain;
  };

  const startTone = () => {
    if (!audioCtxRef.current || !gainNodeRef.current) return;

    const osc = audioCtxRef.current.createOscillator();
    osc.type = "sine";
    osc.frequency.setValueAtTime(142.0, audioCtxRef.current.currentTime);
    osc.connect(gainNodeRef.current);
    osc.start();
    oscillatorRef.current = osc;

    gainNodeRef.current.gain.linearRampToValueAtTime(0.08, audioCtxRef.current.currentTime + 1.5);
  };

  const stopTone = () => {
    if (!gainNodeRef.current || !audioCtxRef.current) return;
    
    gainNodeRef.current.gain.linearRampToValueAtTime(0, audioCtxRef.current.currentTime + 0.5);
    setTimeout(() => {
      if (oscillatorRef.current) {
        oscillatorRef.current.stop();
        oscillatorRef.current.disconnect();
        oscillatorRef.current = null;
      }
    }, 600);
  };

  const handleToggle = () => {
    initAudio();

    if (isPlaying) {
      stopTone();
      setIsPlaying(false);
    } else {
      if (audioCtxRef.current?.state === "suspended") {
        audioCtxRef.current.resume();
      }
      startTone();
      setIsPlaying(true);
    }
  };

  useEffect(() => {
    return () => {
      if (oscillatorRef.current) {
        try {
          oscillatorRef.current.stop();
        } catch {
          // Fail silently
        }
      }
    };
  }, []);

  return (
    <div 
      className="fixed bottom-6 left-6 z-50 flex items-center gap-2"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <button
        onClick={handleToggle}
        className={cn(
          "w-10 h-10 rounded-full bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark text-text-primary-light dark:text-text-primary-dark shadow-md flex items-center justify-center hover:scale-105 active:scale-95 transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
          isPlaying && "border-primary text-primary"
        )}
        aria-label={isPlaying ? "Mute ambient synthesizer audio narration walkthrough" : "Play ambient synthesizer audio narration walkthrough"}
      >
        {isPlaying ? (
          <Pause className="w-4 h-4 text-primary animate-pulse" />
        ) : (
          <Volume2 className="w-4 h-4 text-text-muted-light dark:text-text-muted-dark" />
        )}
      </button>

      <AnimatePresence>
        {isHovered && (
          <div className="bg-surface-light dark:bg-surface-dark border border-border-light dark:border-border-dark px-3 py-1.5 rounded-md shadow-md text-xs font-display flex items-center gap-2.5 max-w-[210px]">
            <Headset className="w-4 h-4 text-primary shrink-0" />
            <div className="overflow-hidden">
              <span className="font-semibold text-text-primary-light dark:text-text-primary-dark block leading-none mb-0.5">
                Focus Soundscape
              </span>
              <span className="text-[10px] text-text-muted-light dark:text-text-muted-dark/80 block leading-tight">
                {isPlaying ? "Ambient synthesizer is playing" : "Soothing 142Hz ambient tone"}
              </span>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
