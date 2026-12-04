"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, FileJson, ClipboardCheck, Code2 } from "lucide-react";
import { WORKFLOW_STAGES } from "@/constants/market-signal-data";
import { Card } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function WorkflowVisualizer() {
  const [selectedStage, setSelectedStage] = useState(1);
  const isReducedMotion = useReducedMotion();

  const currentStageData = WORKFLOW_STAGES.find((s) => s.stage === selectedStage) || WORKFLOW_STAGES[0];

  return (
    <div className="w-full flex flex-col gap-6" role="region" aria-label="Pipeline workflow interactive visualizer">
      <div className="w-full overflow-x-auto pb-4 scrollbar-thin">
        <div className="flex items-center gap-2 min-w-[650px] px-1">
          {WORKFLOW_STAGES.map((stage) => {
            const isActive = stage.stage === selectedStage;
            const isParallel = stage.stage === 3 || stage.stage === 4;

            return (
              <React.Fragment key={stage.stage}>
                <button
                  onClick={() => setSelectedStage(stage.stage)}
                  className={`flex flex-col items-center gap-1.5 p-3 rounded-lg border text-center transition-all duration-200 relative focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                    isActive
                      ? "bg-primary-soft border-primary text-primary shadow-sm min-w-[96px]"
                      : "border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-muted-light dark:text-text-muted-dark hover:border-primary-border min-w-[96px]"
                  }`}
                  aria-label={`View stage ${stage.stage}: ${stage.name}`}
                  aria-current={isActive ? "true" : undefined}
                >
                  <span className={`text-[10px] uppercase font-bold px-1.5 py-0.5 rounded-full font-display ${
                    isActive ? "bg-primary text-white" : "bg-primary-soft text-primary border border-primary-border/20"
                  }`}>
                    {stage.stage}
                  </span>
                  <span className="text-xs font-bold font-display truncate max-w-[80px]">
                    {stage.name.split(" ")[0]}
                  </span>
                  
                  {isParallel && (
                    <span className="absolute -top-1.5 right-1 text-[8px] font-bold bg-accent text-white px-1 rounded-full uppercase scale-90">
                      PAR
                    </span>
                  )}
                </button>
                {stage.stage < 7 && (
                  <ArrowRight className="w-3.5 h-3.5 text-border-light dark:text-border-dark shrink-0" />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={selectedStage}
          initial={{ opacity: 0, y: isReducedMotion ? 0 : 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: isReducedMotion ? 0 : -10 }}
          transition={{ duration: 0.2 }}
        >
          <Card className="border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden">
            <div className="border-b border-border-light/40 dark:border-border-dark/40 p-5 bg-canvas-light/30 dark:bg-canvas-dark/30 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div className="flex items-center gap-3">
                <span className="text-xs font-bold font-display w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center">
                  {currentStageData.stage}
                </span>
                <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark">
                  {currentStageData.name}
                </h3>
              </div>
              <span className="text-xs font-semibold px-2.5 py-1 rounded bg-primary-soft text-primary font-display border border-primary-border/25">
                Latency Limit: &lt; 45s
              </span>
            </div>

            <div className="p-5 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="flex flex-col gap-4">
                <div>
                  <span className="text-[10px] uppercase font-bold tracking-wider text-primary font-display block mb-1">
                    What Happens at this Node
                  </span>
                  <p className="text-sm text-text-muted-light dark:text-text-muted-dark leading-relaxed">
                    {currentStageData.description}
                  </p>
                </div>

                <div className="grid grid-cols-1 gap-3 pt-2">
                  <div className="p-3.5 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/60 dark:border-border-dark/60 flex items-start gap-2.5">
                    <FileJson className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[11px] font-bold text-text-primary-light dark:text-text-primary-dark block leading-none mb-1">
                        Input Payload Interface
                      </span>
                      <span className="text-xs text-text-muted-light dark:text-text-muted-dark font-mono break-all">
                        {currentStageData.input}
                      </span>
                    </div>
                  </div>

                  <div className="p-3.5 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/60 dark:border-border-dark/60 flex items-start gap-2.5">
                    <ClipboardCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="text-[11px] font-bold text-text-primary-light dark:text-text-primary-dark block leading-none mb-1">
                        Produced Output Contract
                      </span>
                      <span className="text-xs text-text-muted-light dark:text-text-muted-dark font-mono break-all">
                        {currentStageData.output}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-2">
                <span className="text-[10px] uppercase font-bold tracking-wider text-primary font-display block">
                  Intermediate Payload Structures
                </span>
                <div className="rounded-md border border-border-light dark:border-border-dark bg-canvas-light/40 dark:bg-canvas-dark/40 overflow-hidden">
                  <div className="bg-canvas-light dark:bg-canvas-dark border-b border-border-light/50 dark:border-border-dark/50 px-4 py-2 flex items-center gap-1.5">
                    <Code2 className="w-3.5 h-3.5 text-text-muted-light dark:text-text-muted-dark" />
                    <span className="text-xs font-mono text-text-muted-light dark:text-text-muted-dark font-medium">
                      stage_{currentStageData.stage}_data_contract.json
                    </span>
                  </div>
                  <pre className="p-4 text-xs font-mono overflow-x-auto text-text-primary-light dark:text-text-primary-dark max-h-[220px] scrollbar-thin">
                    <code>{currentStageData.codeExample.outputJson}</code>
                  </pre>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
