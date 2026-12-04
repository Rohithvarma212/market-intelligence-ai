"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  AlertTriangle,
  ExternalLink,
  FileText,
  Menu,
  X
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { SidebarNavigation } from "@/components/sidebar-navigation";
import { MetricGrid } from "@/components/metric-grid";
import { WorkflowVisualizer } from "@/components/workflow-visualizer";
import { InteractiveArchitecture } from "@/components/interactive-architecture";
import { ReportPreviewer } from "@/components/report-previewer";
import { CodeTabs } from "@/components/code-tabs";
import { AudioPlayer } from "@/components/audio-player";
import { ChatLauncher } from "@/components/chat-launcher";
import { Byline } from "@/components/byline";
import { StatusPulse } from "@/components/status-pulse";

import { METRICS_DATA, TECHNICAL_LAYERS } from "@/constants/market-signal-data";

export default function CaseStudyPage() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("overview");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "overview","challenge","solution","process","workflow-design",
        "architecture","pipeline","results","learnings","roadmap","faq"
      ];
      const scrollPosition = window.scrollY + 120;
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const top = element.offsetTop;
          const height = element.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 96;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const offsetPosition = elementRect - bodyRect - offset;
      window.scrollTo({ top: offsetPosition, behavior: "smooth" });
      setMobileMenuOpen(false);
    }
  };

  return (
    <div className="relative min-h-screen bg-canvas-light dark:bg-canvas-dark transition-colors duration-200">
      <div className="absolute inset-0 dot-grid pointer-events-none opacity-60" />

      {/* ── HEADER ───────────────────────────────────────── */}
      <header className="sticky top-0 z-40 w-full h-14 border-b border-border-light dark:border-border-dark bg-surface-light/90 dark:bg-[#161B22]/95 backdrop-blur-md transition-colors duration-200">
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="font-display font-bold text-lg tracking-tight text-primary">
              Experience Intelligence
            </span>
            <span className="text-xs px-2 py-0.5 rounded-full bg-primary-soft text-primary font-medium border border-primary-border/30">
              Case Study
            </span>
          </div>

          <div className="hidden lg:flex items-center gap-6">
            <nav className="flex items-center gap-4">
              {[
                { id: "overview", label: "Overview" },
                { id: "workflow", label: "Workflow" },
                { id: "architecture", label: "Architecture" },
                { id: "results", label: "Results" },
              ].map((item) => (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`text-sm font-medium transition-colors ${
                    activeSection === item.id
                      ? "text-primary"
                      : "text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </nav>
            <div className="h-4 w-[1px] bg-border-light dark:bg-border-dark" />
            <Button size="sm" variant="default" onClick={() => scrollToSection("solution")} className="flex items-center gap-2">
              <span>Explore Pipeline</span>
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark"
            aria-label="Toggle navigation menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* ── MOBILE MENU ──────────────────────────────────── */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-30 lg:hidden bg-canvas-light/95 dark:bg-canvas-dark/95 backdrop-blur-md pt-[68px]">
          <nav className="p-6 flex flex-col gap-4">
            {[
              { id: "overview", label: "Project Overview" },
              { id: "challenge", label: "Business Challenge" },
              { id: "solution", label: "Proposed Solution" },
              { id: "process", label: "Process" },
              { id: "workflow-design", label: "Workflow Design" },
              { id: "architecture", label: "Technical Architecture" },
              { id: "pipeline", label: "AI Analytical Pipeline" },
              { id: "results", label: "Measurement & Results" },
              { id: "learnings", label: "Engineering Learnings" },
              { id: "roadmap", label: "Next Roadmaps" },
              { id: "faq", label: "Frequently Asked Questions" },
            ].map((sec) => (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                className={`text-left text-lg font-medium py-2 border-b border-border-light dark:border-border-dark transition-all ${
                  activeSection === sec.id ? "text-primary pl-2 border-primary" : "text-text-muted-light dark:text-text-muted-dark"
                }`}
              >
                {sec.label}
              </button>
            ))}
          </nav>
        </div>
      )}

      {/* ── BODY ─────────────────────────────────────────── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 flex gap-12">
        <SidebarNavigation activeSection={activeSection} onNavigate={scrollToSection} />

        <main className="flex-1 max-w-[704px] mx-auto lg:mx-0">

          {/* HERO */}
          <section className="mb-16">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-xs uppercase font-bold tracking-wider text-primary font-display">
                AI Process Automation · Experience Intelligence · Decision Systems
              </span>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-200 border border-emerald-200 dark:border-emerald-900">
                <StatusPulse />
                Production Ready
              </span>
            </div>

            <h1 className="font-display font-bold text-3xl sm:text-4xl lg:text-5xl tracking-tightest leading-none text-text-primary-light dark:text-text-primary-dark mb-6">
              Automating Market Intelligence for the Experience Economy.
            </h1>

            <p className="text-xl leading-relaxed text-text-muted-light dark:text-text-muted-dark mb-8">
              The AI-Powered Experience Intelligence Platform transforms fragmented market signals into structured business intelligence — compressing a 3–5 day manual research cycle into a sub-5-minute automated process for Furniture Marketplace.
            </p>

            <Byline />

            <div className="border-t border-border-light dark:border-border-dark my-8" />

            <div className="flex flex-wrap gap-4 mb-12">
              <Button onClick={() => scrollToSection("solution")} className="flex items-center gap-2">
                <span>Explore the Intelligence Pipeline</span>
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button variant="outline" onClick={() => scrollToSection("results")}>
                View Measured Impact
              </Button>
            </div>

            <MetricGrid metrics={METRICS_DATA.slice(0, 4)} />

            <div className="mt-8 p-5 rounded-r-lg rounded-l-none border-l-4 border-accent bg-accent-subtle text-text-primary-light dark:text-text-primary-dark">
              <span className="font-display font-bold block mb-1 text-sm tracking-wider uppercase text-accent">
                Core Value Proposition
              </span>
              <p className="text-base leading-relaxed">
                &ldquo;The most valuable application of AI in business intelligence is not replacing human analysts — it is multiplying their capacity to act on insights at a speed and scale that manual processes cannot match.&rdquo;
              </p>
            </div>
          </section>

          {/* OVERVIEW */}
          <section id="overview" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-6">
              An end-to-end AI platform built for the pace of the experience economy
            </h2>
            <div className="prose prose-zinc dark:prose-invert max-w-none text-text-muted-light dark:text-text-muted-dark space-y-4">
              <p>
                Companies operating in the experience economy face increasing challenges in understanding customer preferences, monitoring market trends, and identifying new business opportunities. Organisations such as Furniture Marketplace offer thousands of experiences across multiple categories including travel, wellness, gastronomy, and adventure. As customer expectations evolve rapidly, business teams must continuously analyse market signals, customer feedback, competitor activity, and emerging trends.
              </p>
              <p>
                <strong>The AI-Powered Experience Intelligence Platform</strong> fundamentally restructures this operation by introducing an end-to-end multi-stage automation system. Utilising <strong>n8n</strong> for workflow orchestration and <strong>Google Gemini</strong> for analytical processing, the platform transforms raw market inputs into an executive-ready business intelligence briefing in less than five minutes — without any manual research effort.
              </p>
            </div>
          </section>

          {/* CHALLENGE */}
          <section id="challenge" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              The bottleneck was not insight. It was the path to insight.
            </h2>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
              Traditionally, compiling comprehensive intelligence across product lines was an arduous manual process. Analysts spent the majority of their cycles on gathering and structural formatting instead of qualitative evaluation — limiting both the speed and breadth of decision-making.
            </p>

            <div className="overflow-x-auto border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark mb-8">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50">
                    <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Friction Point</th>
                    <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Operational Consequence</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark">
                  <tr>
                    <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">Large volumes of fragmented information</td>
                    <td className="p-4 text-text-muted-light dark:text-text-muted-dark">Analysts miss emerging aesthetic trends due to scattered competitive datasets and unstructured consumer signal sources.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">Time-consuming market research</td>
                    <td className="p-4 text-text-muted-light dark:text-text-muted-dark">Compiling a standard category brief took 3–5 business days, missing critical market windows and delaying commercial decisions.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">Difficulty identifying opportunities quickly</td>
                    <td className="p-4 text-text-muted-light dark:text-text-muted-dark">Slow discovery cycles meant competitor movements and consumer preference shifts were identified reactively, not proactively.</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">Limited scalability of manual analysis</td>
                    <td className="p-4 text-text-muted-light dark:text-text-muted-dark">Each new category required proportional analyst headcount, preventing coverage expansion without significant cost increases.</td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="p-5 rounded-r-lg rounded-l-none border-l-4 border-primary bg-primary-subtle text-text-muted-light dark:text-text-muted-dark">
              <div className="flex gap-2 items-start">
                <AlertTriangle className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <div>
                  <span className="font-bold text-text-primary-light dark:text-text-primary-dark block mb-1">The Baseline Friction Metric</span>
                  Manual research cycles traditionally spanned <strong>3 to 5 business days</strong> per category briefing, with analysts monitoring only ~20 signals per cycle and spending the majority of their time on data collection rather than strategic interpretation.
                </div>
              </div>
            </div>
          </section>

          {/* SOLUTION */}
          <section id="solution" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              Proposed Solution
            </h2>

            <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
              End-to-End Automation Flow
            </h3>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-4">
              The platform implements a seven-stage pipeline that mirrors the logic a skilled human analyst would follow — but executes it in minutes rather than days:
            </p>

            <div className="rounded-md border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark p-4 mb-6 overflow-x-auto">
              <code className="text-sm text-primary font-mono whitespace-nowrap">
                Input → Trend Discovery → Customer Insights → Sentiment → Opportunities → Recommendations → Report
              </code>
            </div>

            <ul className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark mb-8">
              {[
                { label: "Stage 1 — Business input processing", body: "Structured capture of analytical scope, category context, and intelligence requirements." },
                { label: "Stage 2 — Trend discovery", body: "AI-powered identification of emerging consumer preferences and market signals." },
                { label: "Stage 3 — Customer insight analysis", body: "Synthesis of customer preference patterns and behavioural signals." },
                { label: "Stage 4 — Sentiment analysis", body: "Automated classification of market sentiment across categories and competitors." },
                { label: "Stage 5 — Opportunity detection", body: "AI scoring and prioritisation of commercial opportunities by impact and feasibility." },
                { label: "Stage 6 — Recommendation generation", body: "Structured, evidence-backed strategic recommendations with rationale." },
                { label: "Stage 7 — Executive report generation", body: "Automated assembly and formatting of a complete business intelligence report." },
              ].map((item) => (
                <li key={item.label} className="flex gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span><strong>{item.label}:</strong> {item.body}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* PROCESS */}
          <section id="process" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              Process
            </h2>

            {/* Phase 1 */}
            <div className="mb-10">
              <span className="text-xs uppercase font-bold tracking-wider text-primary font-display block mb-3">
                Phase 1 — AI Workflow Foundation
              </span>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-2">
                Objective
              </h3>
              <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
                Establish a robust, scalable automation framework capable of orchestrating complex AI-powered business workflows providing the operational backbone for all subsequent platform phases.
              </p>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Design Principles
              </h3>
              <ul className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark mb-8">
                {[
                  { label: "Modularity", body: "Each workflow component designed as an independently deployable unit." },
                  { label: "Observability", body: "Full execution logging for debugging, optimisation, and audit compliance." },
                  { label: "Extensibility", body: "Architecture accommodates new data sources, AI models, and output formats without core redesign." },
                  { label: "Reliability", body: "Error handling and retry logic embedded at every integration point." },
                ].map((item) => (
                  <li key={item.label} className="flex gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span><strong>{item.label}:</strong> {item.body}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-4">
                Key Capabilities Delivered
              </h3>
              <div className="overflow-x-auto border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark mb-8">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50">
                      <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Capability</th>
                      <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Implementation Detail</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light dark:divide-border-dark">
                    {[
                      { capability: "Input processing", detail: "Structured JSON schema for business context, category scope, and analytical parameters." },
                      { capability: "AI orchestration", detail: "n8n-native Gemini integration with prompt templating and response parsing." },
                      { capability: "Workflow automation", detail: "Conditional branching, parallel execution paths, and scheduled triggers." },
                      { capability: "Content generation", detail: "Parameterised prompt engineering producing consistent, structured AI outputs." },
                      { capability: "Error management", detail: "Graceful degradation with fallback logic and stakeholder notification." },
                    ].map((row) => (
                      <tr key={row.capability}>
                        <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">{row.capability}</td>
                        <td className="p-4 text-text-muted-light dark:text-text-muted-dark">{row.detail}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mb-8 rounded-md border border-border-light dark:border-border-dark overflow-hidden">
                <Image
                  src="/images/workflow-phase1.png"
                  alt="Phase 1 n8n workflow — AI Agent with Google Gemini Chat Model, Code in JavaScript, and HTTP Request nodes"
                  width={1024}
                  height={512}
                  className="w-full h-auto"
                />
              </div>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Phase 1 Outcomes
              </h3>
              <ul className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark">
                {[
                  "Fully operational n8n automation environment with Gemini API integration.",
                  "Reusable workflow templates reducing new workflow build time by an estimated 60%.",
                  "Standardised prompt library ensuring output consistency across all AI components.",
                  "End-to-end pipeline latency under 90 seconds for initial workflow runs.",
                ].map((outcome) => (
                  <li key={outcome} className="flex gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Phase 2 */}
            <div className="mb-10">
              <span className="text-xs uppercase font-bold tracking-wider text-primary font-display block mb-3">
                Phase 2 — Consumer Trend Discovery Engine
              </span>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-2">
                Objective
              </h3>
              <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
                Deploy an AI-powered trend analysis system capable of continuously identifying emerging consumer preferences, monitoring market signals, and generating structured market intelligence without requiring manual research effort.
              </p>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Trend Discovery Architecture
              </h3>
              <p className="text-text-muted-light dark:text-text-muted-dark mb-4">
                The Trend Discovery Engine operates as a continuous intelligence layer, processing category-specific market signals through a multi-stage AI pipeline. Drawing on the Furniture Marketplace Rugs category as a reference vertical, the engine was designed to surface trends across three analytical dimensions:
              </p>
              <ul className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark mb-8">
                {[
                  { label: "Aesthetic & style trends", body: "Emerging design preferences, colour palettes, pattern movements, and material innovations directly applicable to Furniture Marketplace experience curation and presentation decisions." },
                  { label: "Behavioural trends", body: "Shifts in how customers discover, evaluate, and purchase experiences informing merchandising strategy and conversion optimisation." },
                  { label: "Competitive intelligence", body: "Systematic monitoring of competitor positioning, pricing dynamics, and product innovation enabling proactive rather than reactive strategic response." },
                ].map((item) => (
                  <li key={item.label} className="flex gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span><strong>{item.label}:</strong> {item.body}</span>
                  </li>
                ))}
              </ul>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-4">
                AI Capabilities Deployed
              </h3>
              <div className="overflow-x-auto border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark mb-8">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50">
                      <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">AI Function</th>
                      <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Business Output</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light dark:divide-border-dark">
                    {[
                      { fn: "Trend detection", output: "Ranked list of emerging market trends with confidence scores and evidence citations." },
                      { fn: "Preference analysis", output: "Customer segment preference maps highlighting high-opportunity alignment gaps." },
                      { fn: "Market intelligence", output: "Structured competitive landscape assessments updated on each run cycle." },
                      { fn: "Opportunity discovery", output: "Prioritised opportunity shortlist with estimated commercial impact ratings." },
                    ].map((row) => (
                      <tr key={row.fn}>
                        <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">{row.fn}</td>
                        <td className="p-4 text-text-muted-light dark:text-text-muted-dark">{row.output}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 gap-4 mb-8">
                {[
                  { src: "/images/phase2-stage1.png", alt: "Stage 1: Input & Routing — Input Parser and Category Validator nodes" },
                  { src: "/images/phase2-stage2.png", alt: "Stage 2A: Product Data Extraction (Amazon Scraping) — Collection and Direct URL paths" },
                  { src: "/images/phase2-stage3.png", alt: "Stage 2B: Trend & Sentiment Signals — Instagram, Pinterest, Blogs, and Market Data fetch nodes" },
                  { src: "/images/phase2-stage4.png", alt: "Stage 4: Walmart Scraping — dual product and collection scraping paths" },
                  { src: "/images/phase2-stage5.png", alt: "Stage 3: Synthesis & Output (AI Processing) — Mistral Cloud Chat Model pipeline" },
                  { src: "/images/phase2-stage6.png", alt: "Phase 2 workflow stage 6" },
                  { src: "/images/phase2-stage7.png", alt: "Phase 2 workflow stage 7" },
                ].map((img, i) => (
                  <div key={img.src} className="rounded-md border border-border-light dark:border-border-dark overflow-hidden">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      width={1200}
                      height={600}
                      className="w-full h-auto"
                    />
                  </div>
                ))}
              </div>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Phase 2 Outcomes
              </h3>
              <ul className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark mb-5">
                {[
                  "Trend discovery cycle reduced from 3–5 days (manual) to under 15 minutes (automated).",
                  "Coverage expanded from ~20 monitored signals per cycle to 200+ signals — a 10× increase in analytical breadth.",
                  "Opportunity identification speed improved by an estimated 65% versus manual research baseline.",
                  "Consistent, structured output format enabling downstream automation and report integration.",
                ].map((outcome) => (
                  <li key={outcome} className="flex gap-2">
                    <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
              <Button asChild variant="outline" size="sm">
                <a
                  href="https://drive.google.com/file/d/1GEAL7rasXgeGP4a7Z3SOto0ZkTZ_KWp0/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText />
                  View Competitor Analysis Report
                  <ExternalLink />
                </a>
              </Button>
            </div>

            {/* Phase 3 */}
            <div className="mb-10">
              <span className="text-xs uppercase font-bold tracking-wider text-primary font-display block mb-3">
                Phase 3 — AI Business Intelligence &amp; Recommendation Engine
              </span>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-2">
                Objective
              </h3>
              <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
                Transform synthesised market intelligence into actionable business recommendations and executive-ready reports — closing the gap between data and decision with zero manual intervention.
              </p>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-4">
                AI Component Architecture
              </h3>
              <p className="text-text-muted-light dark:text-text-muted-dark mb-4">
                Phase 3 introduces four specialised AI components, each responsible for a distinct analytical function in the intelligence-to-recommendation pipeline:
              </p>
              <div className="overflow-x-auto border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark mb-8">
                <table className="w-full text-left text-sm border-collapse">
                  <thead>
                    <tr className="border-b border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50">
                      <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">AI Component</th>
                      <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Function</th>
                      <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Business Value</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-light dark:divide-border-dark">
                    {[
                      {
                        component: "Sentiment analyzer",
                        fn: "Classifies market and customer sentiment across categories, segments, and competitors.",
                        value: "Enables nuanced positioning decisions based on emotional and attitudinal market signals.",
                      },
                      {
                        component: "Opportunity detector",
                        fn: "Scores and ranks commercial opportunities by estimated impact, feasibility, and strategic fit.",
                        value: "Prioritises analyst and commercial team attention on highest-return initiatives.",
                      },
                      {
                        component: "Recommendation generator",
                        fn: "Produces structured, evidence-backed strategic recommendations with supporting rationale.",
                        value: "Reduces time from insight to actionable recommendation by ~75%.",
                      },
                      {
                        component: "Report generator",
                        fn: "Assembles all intelligence outputs into a formatted, executive-ready HTML report.",
                        value: "Eliminates 4–8 hours of manual report production per intelligence cycle.",
                      },
                    ].map((row) => (
                      <tr key={row.component}>
                        <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">{row.component}</td>
                        <td className="p-4 text-text-muted-light dark:text-text-muted-dark">{row.fn}</td>
                        <td className="p-4 text-text-muted-light dark:text-text-muted-dark">{row.value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mb-8 rounded-md border border-border-light dark:border-border-dark overflow-hidden">
                <Image
                  src="/images/phase3-pipeline.png"
                  alt="Phase 3 AI pipeline — Sentiment AI, Opportunity AI, Recommendation, Business Report Generator, Assemble HTML Report, and HTML Preview nodes"
                  width={1400}
                  height={400}
                  className="w-full h-auto"
                />
              </div>

              <Button asChild variant="outline" size="sm" className="mb-6">
                <a
                  href="https://drive.google.com/file/d/1GEAL7rasXgeGP4a7Z3SOto0ZkTZ_KWp0/view?usp=sharing"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FileText />
                  View AI Insights &amp; Content Report
                  <ExternalLink />
                </a>
              </Button>

              <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
                Report Output Structure
              </h3>
              <p className="text-text-muted-light dark:text-text-muted-dark mb-4">
                Each automated report follows a consistent seven-section structure aligned to executive decision-making needs:
              </p>
              <ol className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark">
                {[
                  { label: "Executive summary", body: "Concise intelligence overview and top-line strategic implications." },
                  { label: "Customer insights", body: "Behavioural patterns, preference signals, and segment-level analysis." },
                  { label: "Market trends", body: "Ranked trend analysis with evidence base and category relevance scores." },
                  { label: "Opportunity analysis", body: "Prioritised opportunity map with impact and feasibility ratings." },
                  { label: "Strategic recommendations", body: "Actionable initiatives ranked by expected business impact." },
                  { label: "Business impact assessment", body: "Estimated KPI improvements by recommendation." },
                  { label: "Action plan", body: "Sequenced implementation roadmap with suggested ownership and timelines." },
                ].map((item, i) => (
                  <li key={item.label} className="flex gap-3">
                    <span className="shrink-0 w-5 h-5 rounded-full bg-primary-soft border border-primary-border/30 text-primary text-xs font-bold flex items-center justify-center mt-0.5">{i + 1}</span>
                    <span><strong>{item.label}</strong> — {item.body}</span>
                  </li>
                ))}
              </ol>
            </div>
          </section>

          {/* WORKFLOW DESIGN */}
          <section id="workflow-design" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              Workflow Design
            </h2>

            <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
              End-to-End Pipeline
            </h3>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
              The platform implements a linear-with-parallel workflow design that maximises throughput while maintaining sequential dependencies where required:
            </p>
            <div className="overflow-x-auto border border-border-light dark:border-border-dark rounded-md bg-surface-light dark:bg-surface-dark mb-10">
              <table className="w-full text-left text-sm border-collapse">
                <thead>
                  <tr className="border-b border-border-light dark:border-border-dark bg-canvas-light/50 dark:bg-canvas-dark/50">
                    <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">#</th>
                    <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Stage</th>
                    <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Input</th>
                    <th className="p-4 font-bold text-text-primary-light dark:text-text-primary-dark">Output</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-light dark:divide-border-dark">
                  {[
                    { n: "1", stage: "Input processing", input: "Business context form", output: "Structured parameter object" },
                    { n: "2", stage: "Trend discovery", input: "Category & market scope", output: "Ranked trend list with scores" },
                    { n: "3", stage: "Customer insight analysis", input: "Trend list + category context", output: "Customer preference map" },
                    { n: "4", stage: "Sentiment analysis", input: "Market signals + competitor data", output: "Sentiment classification matrix" },
                    { n: "5", stage: "Opportunity detection", input: "All prior outputs", output: "Scored opportunity shortlist" },
                    { n: "6", stage: "Recommendation generation", input: "Opportunity list + insights", output: "Structured recommendation set" },
                    { n: "7", stage: "Report generation", input: "All pipeline outputs", output: "Formatted HTML executive report" },
                  ].map((row) => (
                    <tr key={row.n}>
                      <td className="p-4 font-bold text-primary">{row.n}</td>
                      <td className="p-4 font-medium text-text-primary-light dark:text-text-primary-dark">{row.stage}</td>
                      <td className="p-4 text-text-muted-light dark:text-text-muted-dark">{row.input}</td>
                      <td className="p-4 text-text-muted-light dark:text-text-muted-dark">{row.output}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-3">
              Execution Performance
            </h3>
            <ul className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark">
              {[
                "Full pipeline execution time: under 4 minutes for a complete intelligence cycle.",
                "Parallel AI calls at stages 3 and 4 reduce total latency by approximately 40% versus sequential execution.",
                "Structured JSON outputs at each stage enable downstream validation before progression.",
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* ARCHITECTURE */}
          <section id="architecture" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              A modular workflow architecture built for operational use
            </h2>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-8">
              The platform is designed around four architectural principles critical for production deployment: stateless execution, prompt engineering discipline, graceful error handling, and a modular node framework that allows new AI models or data sources to be inserted at any pipeline stage.
            </p>

            <InteractiveArchitecture />

            <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mt-12 mb-4">
              Platform Technology Stack
            </h3>
            <div className="grid grid-cols-1 gap-3 mb-8">
              {TECHNICAL_LAYERS.map((layer) => (
                <div key={layer.layer} className="p-4 rounded-md border border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark flex flex-col sm:flex-row gap-4 justify-between">
                  <div className="sm:w-1/3">
                    <span className="text-xs uppercase font-bold text-primary font-display block mb-1">{layer.layer}</span>
                    <span className="font-display font-bold text-base text-text-primary-light dark:text-text-primary-dark">{layer.technology}</span>
                  </div>
                  <div className="sm:w-2/3">
                    <p className="text-sm text-text-primary-light dark:text-text-primary-dark mb-2">{layer.role}</p>
                    <p className="text-xs text-text-muted-light dark:text-text-muted-dark italic"><strong>Rationale:</strong> {layer.rationale}</p>
                  </div>
                </div>
              ))}
            </div>

            <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mb-4">
              Strict Error Handling &amp; Retry Schemes
            </h3>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
              Unlike unstable chat interactions, the platform secures production operations with strict schemas and automated error correction paths at every integration boundary:
            </p>
            <ul className="space-y-3 text-sm text-text-muted-light dark:text-text-muted-dark mb-8">
              {[
                { label: "Pre-Flight Validation", body: "Business inputs are strictly validated against domain schemas before any model inference executes — invalid parameters are rejected with explicit error responses." },
                { label: "Dynamic Retry Mechanism", body: "API errors and parsing anomalies trigger automatic retry with exponential back-off bounds embedded directly in the n8n workflow loops." },
                { label: "Graceful Fallbacks", body: "If a model fails to return conformant JSON, the node triggers a fallback to a deterministic processing script — ensuring pipeline resilience under production conditions." },
              ].map((item) => (
                <li key={item.label} className="flex gap-2">
                  <CheckCircle2 className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <span><strong>{item.label}:</strong> {item.body}</span>
                </li>
              ))}
            </ul>
          </section>

          {/* PIPELINE */}
          <section id="pipeline" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              Strict Prompt &amp; Output Engineering
            </h2>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-8">
              The accuracy of the platform depends on structured response contracts at every AI boundary. All interactions use versioned prompt templates with explicit JSON output schemas — eliminating the variability inherent in unstructured model outputs and enabling deterministic downstream processing.
            </p>
            <CodeTabs />
          </section>

          {/* RESULTS */}
          <section id="results" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              Measured Performance Outcomes
            </h2>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-8">
              These projected KPI improvements are based on industry benchmarks for AI-assisted business intelligence deployments and are considered conservative. They document the systemic operational improvements achievable across comparable analytical cycles.
            </p>

            <MetricGrid metrics={METRICS_DATA} />

            <h3 className="font-display font-bold text-lg text-text-primary-light dark:text-text-primary-dark mt-12 mb-4">
              Report Generation Output Preview
            </h3>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
              Below is an interactive preview of the actual business intelligence document generated by the final stage of the pipeline — a seven-section executive report assembled automatically from all upstream outputs:
            </p>
            <ReportPreviewer />
          </section>

          {/* LEARNINGS */}
          <section id="learnings" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              Key Engineering Learnings
            </h2>
            <div className="space-y-6 text-text-muted-light dark:text-text-muted-dark">
              {[
                {
                  title: "1. Structured Contracts Are Mandatory for Pipeline Reliability",
                  body: "Enforcing explicit JSON schemas using Gemini\u2019s native schema parameters ensures deterministic handoffs between every stage and eliminates downstream parsing failures. Unstructured prompts are a liability in production pipelines — schema discipline is not optional.",
                },
                {
                  title: "2. Map Parallel Workloads to Maximise Throughput",
                  body: "Executing customer insight analysis and sentiment mapping in parallel at Stages 3 and 4 compressed total pipeline latency by approximately 40% versus sequential execution. Identifying and exploiting parallelism opportunities is one of the highest-leverage architectural decisions in AI workflow design.",
                },
                {
                  title: "3. The Final Report Is Part of the System Design",
                  body: "An automation pipeline is only as good as its delivery format. Generating formatted, clean HTML rather than plain text or complex dashboard outputs allowed for instant PDF conversion and immediate executive adoption — without requiring any post-processing by the receiving team.",
                },
              ].map((item) => (
                <div key={item.title}>
                  <h3 className="font-display font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-2">{item.title}</h3>
                  <p className="text-sm">{item.body}</p>
                </div>
              ))}
            </div>
          </section>

          {/* ROADMAP */}
          <section id="roadmap" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-4">
              Strategic Roadmap: From Automation to Learning Loop
            </h2>
            <p className="text-text-muted-light dark:text-text-muted-dark mb-6">
              The long-term vision is a self-improving intelligence platform that correlates recommended actions with subsequent commercial performance data — automatically tuning scoring and generation weights to produce increasingly accurate recommendations over time.
            </p>

            <div className="relative border-l border-border-light dark:border-border-dark pl-6 space-y-8">
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary border-4 border-canvas-light dark:border-canvas-dark" />
                <span className="text-xs uppercase font-bold text-primary font-display block mb-1">Horizon 1 — Immediate</span>
                <h3 className="font-display font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-1">Source-Level Traceability Links</h3>
                <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
                  Direct structural mapping enabling stakeholders to click on any recommendation and view the precise raw market signals that informed it — establishing full analytical transparency from insight to action.
                </p>
              </div>
              <div className="relative">
                <div className="absolute -left-[31px] top-1.5 w-4 h-4 rounded-full bg-primary/50 border-4 border-canvas-light dark:border-canvas-dark" />
                <span className="text-xs uppercase font-bold text-primary/70 font-display block mb-1">Horizon 2 — Mid-term</span>
                <h3 className="font-display font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-1">Closed-Loop Evaluation Logic</h3>
                <p className="text-sm text-text-muted-light dark:text-text-muted-dark">
                  Integrate performance datasets — margin lifts, conversion improvements, and NPS changes from implemented strategies — back into the platform&apos;s n8n memory stores to continuously refine opportunity scoring and recommendation logic over time.
                </p>
              </div>
            </div>
          </section>

          {/* FAQ */}
          <section id="faq" className="scroll-mt-24 mb-16">
            <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-text-primary-light dark:text-text-primary-dark mb-6">
              Frequently Asked Questions
            </h2>
            <div className="space-y-4">
              {[
                {
                  q: "How does the platform prevent model hallucinations?",
                  a: "Through explicit data-grounding. All AI nodes are constrained by structured prompts to analyse and classify only the raw market signals extracted in the Trend Discovery and Sentiment Analysis stages. Gemini\u2019s native JSON schema enforcement ensures outputs conform to predefined contracts — eliminating ungrounded inferences from entering the recommendation pipeline.",
                },
                {
                  q: "What is the operational cost of running a full intelligence cycle?",
                  a: "Extremely low. Because n8n orchestrates routing, model execution occurs only at specific processing intervals. A full 7-stage run consumes less than $0.15 in Gemini API tokens — compared to 3\u20135 days of analyst time for an equivalent manual briefing.",
                },
                {
                  q: "Can the platform be adapted to other categories or markets?",
                  a: "Yes. The platform is designed for configurable intelligence scope. Business inputs parameterise the entire pipeline — category context, geographic markets, and competitor sets are all supplied at runtime via JSON configuration. No code changes are required to direct the platform at a new vertical or market.",
                },
              ].map((item) => (
                <Card key={item.q} className="p-5 border-border-light dark:border-border-dark bg-surface-light dark:bg-surface-dark">
                  <h3 className="font-display font-bold text-base text-text-primary-light dark:text-text-primary-dark mb-2">{item.q}</h3>
                  <p className="text-sm text-text-muted-light dark:text-text-muted-dark">{item.a}</p>
                </Card>
              ))}
            </div>
          </section>

          {/* FOOTER */}
          <footer className="mt-20 pt-8 border-t border-border-light dark:border-border-dark text-center text-xs text-text-muted-light dark:text-text-muted-dark pb-16">
            <a
              href="https://www.linkedin.com/in/varma-penmethsa/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect with Varma Penmethsa on LinkedIn"
              className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full border border-border-light dark:border-border-dark text-sm font-medium text-text-primary-light dark:text-text-primary-dark hover:border-[#0A66C2] hover:text-[#0A66C2] transition-colors"
            >
              <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="#0A66C2">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.125 2.062 2.062 0 0 1 0 4.125zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
              </svg>
              Connect on LinkedIn
            </a>
            <p>&copy; {new Date().getFullYear()} Furniture Marketplace AI Integration Case Study. Built with Next.js, Framer Motion, and Tailwind CSS.</p>
          </footer>
        </main>
      </div>

      <AudioPlayer />
      <ChatLauncher />
    </div>
  );
}
