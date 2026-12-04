"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { type MetricItem } from "@/constants/market-signal-data";
import { cn } from "@/lib/utils";

interface MetricGridProps {
  metrics: MetricItem[];
}

export function MetricGrid({ metrics }: MetricGridProps) {
  const isReducedMotion = useReducedMotion();

  const containerVariants = {
    hidden: {},
    visible: {
      transition: {
        staggerChildren: isReducedMotion ? 0 : 0.05,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: isReducedMotion ? 0 : 15 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { type: "spring", stiffness: 100, damping: 15 }
    },
  };

  return (
    <motion.div 
      className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 w-full"
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: "-50px" }}
      role="region"
      aria-label="Key Performance Indicators"
    >
      {metrics.map((item) => {
        const isReduction = item.improvement.startsWith("↓");
        return (
          <motion.div key={item.id} variants={cardVariants}>
            <Card className="p-5 border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark relative overflow-hidden group hover:border-primary-border/40 transition-colors duration-200">
              <div className="absolute right-4 top-4 w-7 h-7 rounded-full bg-primary-soft border border-primary-border/10 flex items-center justify-center">
                {isReduction ? (
                  <ArrowDownRight className="w-3.5 h-3.5 text-primary" />
                ) : (
                  <ArrowUpRight className="w-3.5 h-3.5 text-primary" />
                )}
              </div>

              <span className="text-xs font-semibold text-text-muted-light dark:text-text-muted-dark block mb-2 font-display uppercase tracking-wider">
                {item.metric}
              </span>

              <div className="flex flex-col gap-1">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold font-display text-primary leading-none">
                    {item.postImplementation}
                  </span>
                  <span className="text-xs text-text-muted-light/70 dark:text-text-muted-dark/70">
                    post-impl
                  </span>
                </div>
                <div className="text-xs text-text-muted-light dark:text-text-muted-dark/80 flex items-center gap-1 mt-1">
                  <span className="font-semibold text-text-primary-light dark:text-text-primary-dark">
                    Baseline:
                  </span>
                  <span>{item.baseline}</span>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-border-light/40 dark:border-border-dark/40 flex items-center justify-between">
                <span className="text-xs font-medium text-text-muted-light dark:text-text-muted-dark">
                  Calculated Change
                </span>
                <span 
                  className={cn(
                    "text-xs font-bold px-2 py-0.5 rounded-full font-display border",
                    item.isPositive
                      ? "bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border-emerald-500/20"
                      : "bg-red-500/10 text-red-600 dark:text-red-400 border-red-500/20"
                  )}
                >
                  {item.improvement}
                </span>
              </div>
            </Card>
          </motion.div>
        );
      })}
    </motion.div>
  );
}
