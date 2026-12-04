"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Layers, Database, ShieldAlert, Cpu, Share2 } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface ArchLayer {
  id: string;
  name: string;
  tech: string;
  description: string;
  icon: React.ElementType;
  validationContract: string;
  errorCorrection: string;
}

const ARCHITECTURE_LAYERS: ArchLayer[] = [
  {
    id: "trigger",
    name: "Trigger & Integration Layer",
    tech: "REST APIs / n8n Webhooks",
    description: "Accepts business context inputs via webhook triggers, scheduled cron runs, or manual invocation. Configurable entry points allow the same pipeline to serve multiple categories, markets, or business units without code changes.",
    icon: Share2,
    validationContract: "Payload strictly validated against the Category Scoping JSON schema before pipeline progression is enabled.",
    errorCorrection: "Invalid or incomplete parameters are rejected with explicit schema validation errors routed back to the requester — no silent failures.",
  },
  {
    id: "orchestration",
    name: "Orchestration & Workflow Control",
    tech: "n8n Routing Nodes",
    description: "Manages stateful node routing, parallel execution paths, conditional branching, and scheduled triggers across all seven pipeline stages. Provides full execution logging for debugging, optimisation, and audit compliance.",
    icon: Layers,
    validationContract: "Enforces complete mapping states between all pipeline nodes before enabling stage transitions.",
    errorCorrection: "API timeouts and execution failures trigger automatic retry with exponential back-off. Graceful degradation with fallback logic and stakeholder notification on persistent failure.",
  },
  {
    id: "intelligence",
    name: "AI Reasoning & Inference",
    tech: "Google Gemini",
    description: "Executes trend analysis, customer sentiment evaluation, opportunity scoring, and recommendation generation. All AI interactions use structured, versioned prompt templates with explicit JSON output schemas ensuring consistency across every pipeline run.",
    icon: Cpu,
    validationContract: "Responses must conform to predefined JSON structures enforced via Gemini's native schema parameter — eliminating parsing failures at handoff boundaries.",
    errorCorrection: "If schema validation fails, the node triggers an automatic re-inference attempt. Falls back to a deterministic extraction script if consecutive retries are exhausted.",
  },
  {
    id: "transformation",
    name: "Data Processing & Transformation",
    tech: "JavaScript Function Nodes",
    description: "Transforms unstructured AI outputs into typed, validated structures. Normalises sentiment indexes, scores opportunity signals, and resolves conflicting data points before report assembly.",
    icon: Database,
    validationContract: "Output constraints checked and values sanitised at every transformation step before compilation into the report assembly stage.",
    errorCorrection: "Array anomalies and malformed strings are handled gracefully — removing invalid entries rather than propagating structural failures downstream.",
  },
];

export function InteractiveArchitecture() {
  const [selectedLayerId, setSelectedLayerId] = useState("orchestration");
  const isReducedMotion = useReducedMotion();

  const activeLayer = ARCHITECTURE_LAYERS.find((l) => l.id === selectedLayerId) || ARCHITECTURE_LAYERS[1];

  return (
    <div className="w-full grid grid-cols-1 md:grid-cols-3 gap-6" role="region" aria-label="Interactive architecture model">
      <div className="md:col-span-1 flex flex-col gap-2">
        <span className="text-[10px] uppercase font-bold tracking-wider text-primary font-display block mb-1">
          Select System Layer
        </span>
        {ARCHITECTURE_LAYERS.map((layer) => {
          const isActive = layer.id === selectedLayerId;
          const IconComponent = layer.icon;

          return (
            <button
              key={layer.id}
              onClick={() => setSelectedLayerId(layer.id)}
              className={`text-left p-4 rounded-lg border flex items-center gap-3 transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                isActive
                  ? "bg-primary-soft border-primary text-primary"
                  : "border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark text-text-muted-light dark:text-text-muted-dark hover:border-primary-border"
              }`}
              aria-label={`Select layer: ${layer.name}`}
              aria-current={isActive ? "true" : undefined}
            >
              <div className={`p-2 rounded ${isActive ? "bg-primary text-white" : "bg-primary-soft text-primary border border-primary-border/20"}`}>
                <IconComponent className="w-4 h-4" />
              </div>
              <div className="overflow-hidden">
                <span className="text-xs block font-bold font-display leading-tight truncate">
                  {layer.name}
                </span>
                <span className="text-[10px] text-text-muted-light/70 dark:text-text-muted-dark/70 font-mono">
                  {layer.tech}
                </span>
              </div>
            </button>
          );
        })}
      </div>

      <div className="md:col-span-2">
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedLayerId}
            initial={{ opacity: 0, x: isReducedMotion ? 0 : 15 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: isReducedMotion ? 0 : -15 }}
            transition={{ duration: 0.2 }}
            className="h-full"
          >
            <Card className="p-6 border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark h-full flex flex-col gap-5 justify-between">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs uppercase font-bold tracking-wider text-primary font-display">
                    Selected Component Specification
                  </span>
                </div>
                <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-2">
                  {activeLayer.name}
                </h3>
                <p className="text-sm text-text-muted-light dark:text-text-muted-dark leading-relaxed mb-4">
                  {activeLayer.description}
                </p>

                <div className="grid grid-cols-1 gap-3 pt-2">
                  <div className="p-3.5 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/60 dark:border-border-dark/60 flex gap-2.5">
                    <Database className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark block leading-none mb-1">
                        Strict Validation Constraint
                      </span>
                      <p className="text-xs text-text-muted-light dark:text-text-muted-dark">
                        {activeLayer.validationContract}
                      </p>
                    </div>
                  </div>

                  <div className="p-3.5 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/60 dark:border-border-dark/60 flex gap-2.5">
                    <ShieldAlert className="w-4.5 h-4.5 text-primary shrink-0 mt-0.5" />
                    <div>
                      <span className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark block leading-none mb-1">
                        Automated Failure Correction
                      </span>
                      <p className="text-xs text-text-muted-light dark:text-text-muted-dark">
                        {activeLayer.errorCorrection}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-[11px] text-text-muted-light/70 dark:text-text-muted-dark/70 font-mono pt-4 border-t border-border-light/40 dark:border-border-dark/40 flex justify-between">
                <span>Layer ID: arch_{activeLayer.id}</span>
                <span>Type: State-enforced System Node</span>
              </div>
            </Card>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
