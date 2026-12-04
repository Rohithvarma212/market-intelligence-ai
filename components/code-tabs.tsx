"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code, Terminal, FileText, Check, Copy } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface CodePayload {
  id: string;
  label: string;
  icon: React.ElementType;
  fileName: string;
  content: string;
}

const CODE_PAYLOADS: CodePayload[] = [
  {
    id: "prompt",
    label: "Google Gemini Prompt Template",
    icon: Terminal,
    fileName: "gemini_trend_extractor.txt",
    content: `System Instructions:
- You are a senior market intelligence analyst specialising in the experience economy.
- Analyse only the data provided in the input — do not hallucinate or infer beyond the supplied signals.
- Output must conform strictly to the response schema defined below.

User Instructions:
- Analyse the following market signal payload for the category: {{category}}
- Geographic scope: {{markets}}
- Identify emerging consumer preference trends, ranked by signal confidence.
- Responses MUST conform to the schema:
{
  "trends": [
    {
      "name": string,
      "strength_score": float,
      "dimension": "aesthetic" | "behavioural" | "competitive",
      "cited_signals": string[]
    }
  ]
}`,
  },
  {
    id: "js_transform",
    label: "JavaScript Normalisation Script",
    icon: Code,
    fileName: "n8n_sentiment_normaliser.js",
    content: `// Normalise sentiment scores and resolve concurrent metric merges
// Runs in n8n Function node after Stage 4 Sentiment Analysis
const items = $input.all();

const normalizedItems = items.map(item => {
  const rawSentiment = item.json.sentiment || 0.0;
  
  // Convert raw -5 to +5 scales into unified -1 to +1 model
  const mappedSentiment = Number((rawSentiment / 5.0).toFixed(3));
  
  // Flag high-impact negative signals for opportunity detection
  const isOpportunitySignal = mappedSentiment < -0.6;

  return {
    json: {
      ...item.json,
      normalized_sentiment: mappedSentiment,
      opportunity_flag: isOpportunitySignal,
      relevance_verified: mappedSentiment !== 0,
      processed_at: new Date().toISOString()
    }
  };
});

return normalizedItems;`,
  },
];

export function CodeTabs() {
  const [selectedTab, setSelectedTab] = useState("prompt");
  const [copied, setCopied] = useState(false);
  const isReducedMotion = useReducedMotion();

  const currentPayload = CODE_PAYLOADS.find((p) => p.id === selectedTab) || CODE_PAYLOADS[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentPayload.content);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      // Fail gracefully
    }
  };

  return (
    <Card className="border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden w-full">
      <div className="bg-canvas-light dark:bg-canvas-dark border-b border-border-light/40 dark:border-border-dark/40 px-4 py-2 flex justify-between items-center overflow-x-auto scrollbar-none">
        <div className="flex items-center gap-1.5 min-w-[320px]">
          {CODE_PAYLOADS.map((tab) => {
            const isActive = tab.id === selectedTab;
            const TabIcon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setSelectedTab(tab.id)}
                className={`px-3 py-1.5 rounded text-xs font-semibold flex items-center gap-2 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                  isActive
                    ? "bg-primary-soft text-primary border border-primary-border/20"
                    : "text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                }`}
                aria-current={isActive ? "true" : undefined}
                aria-label={`View ${tab.label}`}
              >
                <TabIcon className="w-3.5 h-3.5" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        <button
          onClick={handleCopy}
          className="p-1.5 rounded hover:bg-canvas-light dark:hover:bg-canvas-dark border border-transparent hover:border-border-light dark:hover:border-border-dark text-text-muted-light dark:text-text-muted-dark transition-all focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary"
          aria-label={copied ? "Copied" : "Copy code to clipboard"}
        >
          {copied ? (
            <Check className="w-4 h-4 text-emerald-500" />
          ) : (
            <Copy className="w-4 h-4 text-text-muted-light dark:text-text-muted-dark" />
          )}
        </button>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedTab}
          initial={{ opacity: 0, y: isReducedMotion ? 0 : 5 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: isReducedMotion ? 0 : -5 }}
          transition={{ duration: 0.15 }}
          className="relative"
        >
          <div className="bg-canvas-light/20 dark:bg-canvas-dark/20 px-5 py-2.5 border-b border-border-light/40 dark:border-border-dark/40 flex items-center gap-1.5">
            <FileText className="w-3.5 h-3.5 text-text-muted-light/60 dark:text-text-muted-dark/60" />
            <span className="text-[10px] font-mono text-text-muted-light/60 dark:text-text-muted-dark/60 font-medium">
              {currentPayload.fileName}
            </span>
          </div>
          <pre className="p-5 text-xs font-mono overflow-x-auto text-text-primary-light dark:text-text-primary-dark max-h-[280px] scrollbar-thin leading-relaxed">
            <code>{currentPayload.content}</code>
          </pre>
        </motion.div>
      </AnimatePresence>
    </Card>
  );
}
