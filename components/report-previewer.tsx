"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FileText, Download, TrendingUp, Compass, ShoppingBag, BarChart3, ListChecks, CalendarDays } from "lucide-react";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

interface ReportSection {
  id: string;
  title: string;
  icon: React.ElementType;
  content: React.ReactNode;
}

const REPORT_SECTIONS: ReportSection[] = [
  {
    id: "exec_summary",
    title: "1. Executive Summary",
    icon: FileText,
    content: (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed font-semibold text-primary">
          Furniture Marketplace Experience Intelligence Report — Area Rugs Category
        </p>
        <p className="text-sm leading-relaxed text-text-muted-light dark:text-text-muted-dark">
          This report presents automated intelligence covering consumer preference shifts, competitive positioning gaps, and prioritised commercial opportunities in the Area Rugs category across UK, DE, and IE markets.
        </p>
        <div className="p-4 rounded-md bg-primary-soft border border-primary-border/20">
          <span className="text-xs font-bold font-display uppercase text-primary block mb-1">Top-line Strategic Recommendation</span>
          <p className="text-xs text-text-primary-light dark:text-text-primary-dark leading-relaxed">
            Deploy a vulcanized anti-slip rubber backing runner line targeting micro-living segments — the highest-confidence opportunity identified across 200+ market signals.
          </p>
        </div>
      </div>
    )
  },
  {
    id: "customer_insights",
    title: "2. Customer Insights",
    icon: Compass,
    content: (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-text-muted-light dark:text-text-muted-dark">
          Segment analysis reveals acute traction problems for customers with hardwood and polished tile flooring — driving negative sentiment and repeat returns in runner categories.
        </p>
        <div className="grid grid-cols-2 gap-3">
          <div className="p-3 rounded border border-border-light dark:border-border-dark bg-canvas-light/30 dark:bg-canvas-dark/30">
            <span className="text-[10px] uppercase font-bold text-primary block mb-0.5">Primary Cohort</span>
            <span className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark">Micro-Living Owners</span>
          </div>
          <div className="p-3 rounded border border-border-light dark:border-border-dark bg-canvas-light/30 dark:bg-canvas-dark/30">
            <span className="text-[10px] uppercase font-bold text-primary block mb-0.5">Core Trigger</span>
            <span className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark">Visual Space Expansion</span>
          </div>
          <div className="p-3 rounded border border-border-light dark:border-border-dark bg-canvas-light/30 dark:bg-canvas-dark/30">
            <span className="text-[10px] uppercase font-bold text-primary block mb-0.5">Pain Point</span>
            <span className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark">Backing Slip on Hard Floors</span>
          </div>
          <div className="p-3 rounded border border-border-light dark:border-border-dark bg-canvas-light/30 dark:bg-canvas-dark/30">
            <span className="text-[10px] uppercase font-bold text-primary block mb-0.5">Sentiment Score</span>
            <span className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark">−0.85 (Backing)</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "market_trends",
    title: "3. Market Trends",
    icon: TrendingUp,
    content: (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-text-muted-light dark:text-text-muted-dark font-semibold">
          Ranked Aesthetic Trends (Signal Confidence &gt; 80%)
        </p>
        <ul className="space-y-2.5 text-xs text-text-muted-light dark:text-text-muted-dark">
          <li className="flex justify-between items-center p-2 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40">
            <span>Terracotta Geometric Borders</span>
            <span className="font-bold text-primary font-display">+42.1% signal rise</span>
          </li>
          <li className="flex justify-between items-center p-2 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40">
            <span>Low-Profile Performance Runners</span>
            <span className="font-bold text-primary font-display">+31.8% signal rise</span>
          </li>
          <li className="flex justify-between items-center p-2 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40">
            <span>Distressed High-Pile Shag</span>
            <span className="font-bold text-primary font-display">+24.5% signal rise</span>
          </li>
        </ul>
      </div>
    )
  },
  {
    id: "opp_analysis",
    title: "4. Opportunity Analysis",
    icon: ShoppingBag,
    content: (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-text-muted-light dark:text-text-muted-dark">
          Scoring opportunity impact against production feasibility surfaces a critical market gap: competitors lack integrated non-slip backing, forcing customers to purchase auxiliary pads and reducing conversion rates.
        </p>
        <div className="p-3 rounded-md bg-amber-500/10 border border-amber-500/20 text-xs text-amber-800 dark:text-amber-400">
          <strong>Top Opportunity:</strong> Non-slip rubber backing runners — confidence 0.89, impact: High. Competitor catalogs show no comparable offering at accessible price points.
        </div>
      </div>
    )
  },
  {
    id: "strat_recommendations",
    title: "5. Strategic Recs",
    icon: ListChecks,
    content: (
      <div className="space-y-3">
        <div className="p-3 border border-border-light dark:border-border-dark rounded-md bg-canvas-light/20 dark:bg-canvas-dark/20">
          <h4 className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
            Initiative 1 — Vulcanized Anti-Slip Runner Line
          </h4>
          <p className="text-xs text-text-muted-light dark:text-text-muted-dark leading-relaxed">
            Integrate vulcanized rubber mesh backing directly at the tufting phase. Estimated margin lift: +4.2%. Priority: Immediate.
          </p>
        </div>
        <div className="p-3 border border-border-light dark:border-border-dark rounded-md bg-canvas-light/20 dark:bg-canvas-dark/20">
          <h4 className="text-xs font-bold text-text-primary-light dark:text-text-primary-dark mb-1">
            Initiative 2 — Terracotta Geometric Collection
          </h4>
          <p className="text-xs text-text-muted-light dark:text-text-muted-dark leading-relaxed">
            Launch a curated terracotta geometric line aligned with the strongest trending aesthetic signal (+42.1%). Priority: Mid-term.
          </p>
        </div>
      </div>
    )
  },
  {
    id: "biz_impact",
    title: "6. Business Impact",
    icon: BarChart3,
    content: (
      <div className="space-y-4">
        <p className="text-sm leading-relaxed text-text-muted-light dark:text-text-muted-dark">
          Projected KPI improvements from implementing the top-ranked strategic recommendations:
        </p>
        <div className="grid grid-cols-3 gap-2 text-center">
          <div className="p-2.5 rounded bg-primary-soft border border-primary-border/20">
            <span className="text-[10px] block text-primary font-semibold">Margin Lift</span>
            <span className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">+4.2%</span>
          </div>
          <div className="p-2.5 rounded bg-primary-soft border border-primary-border/20">
            <span className="text-[10px] block text-primary font-semibold">Productivity</span>
            <span className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">+35–50%</span>
          </div>
          <div className="p-2.5 rounded bg-primary-soft border border-primary-border/20">
            <span className="text-[10px] block text-primary font-semibold">Cycle Time</span>
            <span className="text-sm font-bold text-text-primary-light dark:text-text-primary-dark">↓ 95%</span>
          </div>
        </div>
      </div>
    )
  },
  {
    id: "action_plan",
    title: "7. Action Plan",
    icon: CalendarDays,
    content: (
      <div className="space-y-3">
        <p className="text-sm leading-relaxed text-text-muted-light dark:text-text-muted-dark">
          Sequenced implementation roadmap aligned to estimated business impact:
        </p>
        <div className="space-y-2 text-xs">
          <div className="flex gap-3 items-start p-2.5 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40">
            <span className="font-bold text-primary shrink-0">Q1</span>
            <span className="text-text-muted-light dark:text-text-muted-dark">Launch anti-slip runner pilot — partner with vulcanized backing manufacturer. Owner: Commercial team.</span>
          </div>
          <div className="flex gap-3 items-start p-2.5 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40">
            <span className="font-bold text-primary shrink-0">Q2</span>
            <span className="text-text-muted-light dark:text-text-muted-dark">Introduce terracotta geometric collection to align with trend signal peak. Owner: Product team.</span>
          </div>
          <div className="flex gap-3 items-start p-2.5 rounded bg-canvas-light/50 dark:bg-canvas-dark/50 border border-border-light/40 dark:border-border-dark/40">
            <span className="font-bold text-primary shrink-0">Q3</span>
            <span className="text-text-muted-light dark:text-text-muted-dark">Integrate commercial performance data into platform to enable closed-loop recommendation refinement. Owner: Analytics.</span>
          </div>
        </div>
      </div>
    )
  },
];

export function ReportPreviewer() {
  const [selectedSection, setSelectedSection] = useState("exec_summary");
  const isReducedMotion = useReducedMotion();

  const activeSection = REPORT_SECTIONS.find((s) => s.id === selectedSection) || REPORT_SECTIONS[0];

  return (
    <Card className="border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark overflow-hidden w-full">
      <div className="bg-canvas-light dark:bg-canvas-dark border-b border-border-light/40 dark:border-border-dark/40 px-5 py-3 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="flex gap-1">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-amber-400 inline-block" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-400 inline-block" />
          </div>
          <span className="text-xs text-text-muted-light/70 dark:text-text-muted-dark/70 font-mono pl-3">
            file://furniture_marketplace_area_rugs_intelligence_brief.html
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] uppercase font-bold text-primary font-display bg-primary-soft px-2 py-0.5 rounded border border-primary-border/25">
            Stage 7 output
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3">
        <div className="md:col-span-1 border-r border-border-light/40 dark:border-border-dark/40 p-4 flex flex-col gap-1.5 bg-canvas-light/20 dark:bg-canvas-dark/20">
          {REPORT_SECTIONS.map((section) => {
            const isActive = section.id === selectedSection;
            const IconComp = section.icon;

            return (
              <button
                key={section.id}
                onClick={() => setSelectedSection(section.id)}
                className={`text-left p-2.5 rounded text-xs font-semibold flex items-center gap-2.5 transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary ${
                  isActive
                    ? "bg-primary text-white"
                    : "text-text-muted-light dark:text-text-muted-dark hover:bg-primary-soft hover:text-primary"
                }`}
                aria-current={isActive ? "true" : undefined}
                aria-label={`Show ${section.title}`}
              >
                <IconComp className="w-4 h-4 shrink-0" />
                <span className="truncate">{section.title}</span>
              </button>
            );
          })}
        </div>

        <div className="md:col-span-2 p-6 flex flex-col justify-between h-[340px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={selectedSection}
              initial={{ opacity: 0, y: isReducedMotion ? 0 : 5 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: isReducedMotion ? 0 : -5 }}
              transition={{ duration: 0.15 }}
              className="h-full overflow-y-auto scrollbar-thin"
            >
              <div className="flex flex-col gap-4">
                <span className="text-[10px] uppercase font-bold tracking-wider text-text-muted-light/60 dark:text-text-muted-dark/60 font-display">
                  Live Rendered Document Section
                </span>
                {activeSection.content}
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="pt-4 border-t border-border-light/40 dark:border-border-dark/40 flex justify-between items-center">
            <span className="text-[10px] text-text-muted-light/60 dark:text-text-muted-dark/60">
              Format: Portable HTML/CSS · 7 Sections
            </span>
            <Button size="sm" variant="ghost" className="h-7 px-2 text-[10px] flex items-center gap-1.5">
              <Download className="w-3.5 h-3.5" />
              <span>Export PDF</span>
            </Button>
          </div>
        </div>
      </div>
    </Card>
  );
}
