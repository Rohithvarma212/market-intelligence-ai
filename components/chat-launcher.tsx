"use client";

import React, { useState } from "react";
import { MessageSquare, X, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { StatusPulse } from "./status-pulse";

interface ChatMessage {
  id: string;
  sender: "user" | "system";
  text: string;
}

const SEED_MESSAGES: ChatMessage[] = [
  {
    id: "init_1",
    sender: "system",
    text: "Welcome to the Experience Intelligence Pipeline simulator. Enter a product category to begin automated trend discovery.",
  },
];

export function ChatLauncher() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(SEED_MESSAGES);
  const [inputText, setInputText] = useState("");
  const [simState, setSimState] = useState<"idle" | "running" | "done">("idle");

  const runSimulationPipeline = async (category: string) => {
    setSimState("running");
    
    await new Promise((res) => setTimeout(res, 800));
    setMessages((prev) => [
      ...prev,
      {
        id: `sys_${Date.now()}_1`,
        sender: "system",
        text: `[Stage 1–2 Complete] Initialising trend discovery for: "${category}". Processed 200+ market signals across aesthetic, behavioural, and competitive dimensions.`,
      },
    ]);

    await new Promise((res) => setTimeout(res, 900));
    setMessages((prev) => [
      ...prev,
      {
        id: `sys_${Date.now()}_2`,
        sender: "system",
        text: "[Stage 3–4 Complete] Parallel execution finished. Customer preference map and sentiment matrix generated. High-impact negative signal detected: backing performance (score: −0.85).",
      },
    ]);

    await new Promise((res) => setTimeout(res, 900));
    setMessages((prev) => [
      ...prev,
      {
        id: `sys_${Date.now()}_3`,
        sender: "system",
        text: "[Stage 5–7 Complete] Top opportunity identified: 'Non-slip rubber backing runners' (confidence: 0.89). Executive HTML report assembled and delivered. Full cycle completed in < 5 minutes.",
      },
    ]);

    setSimState("done");
  };

  const handleSend = () => {
    if (!inputText.trim()) return;

    const userMsg: ChatMessage = {
      id: `usr_${Date.now()}`,
      sender: "user",
      text: inputText,
    };

    setMessages((prev) => [...prev, userMsg]);
    const requestedCategory = inputText;
    setInputText("");

    runSimulationPipeline(requestedCategory);
  };

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {!isOpen && (
        <button
          onClick={() => setIsOpen(true)}
          className="w-14 h-14 rounded-full bg-primary text-white shadow-lg flex items-center justify-center hover:scale-105 active:scale-95 transition-all hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 relative"
          aria-label="Open Interactive Pipeline Simulator"
        >
          <MessageSquare className="w-6 h-6" />
          <span className="absolute bottom-1 right-1 flex h-3 w-3 rounded-full bg-canvas-light dark:bg-canvas-dark items-center justify-center">
            <StatusPulse />
          </span>
        </button>
      )}

      {isOpen && (
        <Card className="w-[320px] sm:w-[360px] h-[440px] border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark shadow-xl flex flex-col justify-between overflow-hidden">
          <div className="bg-canvas-light dark:bg-canvas-dark border-b border-border-light/40 dark:border-border-dark/40 px-4 py-3 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="relative flex h-2 w-2">
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-sm font-bold font-display text-text-primary-light dark:text-text-primary-dark">
                Pipeline Simulator
              </span>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="p-1 rounded hover:bg-canvas-light dark:hover:bg-canvas-dark text-text-muted-light dark:text-text-muted-dark transition-colors"
              aria-label="Close Simulator Panel"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="flex-1 p-4 overflow-y-auto flex flex-col gap-3 scrollbar-thin">
            {messages.map((msg) => {
              const isSys = msg.sender === "system";
              return (
                <div
                  key={msg.id}
                  className={`max-w-[85%] rounded-md px-3.5 py-2.5 text-xs leading-relaxed ${
                    isSys
                      ? "bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40 text-text-primary-light dark:text-text-primary-dark self-start"
                      : "bg-primary text-white self-end font-semibold"
                  }`}
                >
                  {isSys && (
                    <span className="text-[9px] uppercase font-bold text-primary block mb-1 font-display tracking-wider">
                      Experience Intelligence AI
                    </span>
                  )}
                  <p>{msg.text}</p>
                </div>
              );
            })}
            
            {simState === "running" && (
              <div className="max-w-[85%] rounded-md px-3.5 py-2.5 text-xs bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40 self-start">
                <span className="text-[9px] uppercase font-bold text-primary block mb-1 font-display animate-pulse">
                  Pipeline Running...
                </span>
                <div className="flex gap-1.5 items-center mt-1">
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce delay-75" />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce delay-150" />
                  <span className="w-2 h-2 rounded-full bg-primary animate-bounce delay-300" />
                </div>
              </div>
            )}
          </div>

          <div className="p-3 bg-canvas-light/20 dark:bg-canvas-dark/20 border-t border-border-light/40 dark:border-border-dark/40 flex items-center gap-2">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && handleSend()}
              placeholder="e.g. Area Rugs, Travel, Wellness..."
              disabled={simState === "running"}
              className="flex-1 bg-canvas-light dark:bg-canvas-dark border border-border-light dark:border-border-dark rounded px-3 py-1.5 text-xs focus:outline-none focus:ring-1 focus:ring-primary text-text-primary-light dark:text-text-primary-dark disabled:opacity-50"
              aria-label="Enter product category to simulate pipeline"
            />
            <Button
              size="icon"
              onClick={handleSend}
              disabled={simState === "running"}
              className="h-8 w-8 rounded shrink-0 bg-primary text-white flex items-center justify-center"
              aria-label="Run pipeline simulation"
            >
              <Send className="w-3.5 h-3.5" />
            </Button>
          </div>
        </Card>
      )}
    </div>
  );
}
