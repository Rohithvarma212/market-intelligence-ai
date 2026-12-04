export interface MetricItem {
  id: string | number;
  metric: string;
  postImplementation: string;
  baseline: string;
  improvement: string;
  isPositive: boolean;
}

export interface TechnicalLayer {
  layer: string;
  technology: string;
  role: string;
  rationale: string;
}

export interface WorkflowStage {
  stage: number;
  name: string;
  description: string;
  input: string;
  output: string;
  codeExample: {
    outputJson: string;
  };
}

export const METRICS_DATA: MetricItem[] = [
  {
    id: "cycle_time",
    metric: "Insight Generation Cycle",
    postImplementation: "< 30 minutes",
    baseline: "3–5 days",
    improvement: "↓ ~95%",
    isPositive: true,
  },
  {
    id: "research_effort",
    metric: "Manual Research Effort",
    postImplementation: "~4–6 hrs/week",
    baseline: "~20 hrs/week",
    improvement: "↓ 70–80%",
    isPositive: true,
  },
  {
    id: "report_time",
    metric: "Report Creation Time",
    postImplementation: "< 5 minutes",
    baseline: "4–8 hours",
    improvement: "↓ ~90%",
    isPositive: true,
  },
  {
    id: "scalability",
    metric: "Analysis Scalability",
    postImplementation: "8–10× baseline",
    baseline: "1× baseline",
    improvement: "↑ 8–10×",
    isPositive: true,
  },
  {
    id: "signals",
    metric: "Signals Monitored / Cycle",
    postImplementation: "200+",
    baseline: "~20",
    improvement: "↑ 10×",
    isPositive: true,
  },
  {
    id: "opportunity_speed",
    metric: "Opportunity ID Speed",
    postImplementation: "Near real-time",
    baseline: "Days to weeks",
    improvement: "↑ 65%",
    isPositive: true,
  },
  {
    id: "productivity",
    metric: "Business Team Productivity",
    postImplementation: "+35–50%",
    baseline: "Baseline",
    improvement: "↑ 35–50%",
    isPositive: true,
  },
  {
    id: "analyst_time",
    metric: "Analyst Time on Strategy",
    postImplementation: "~70–75%",
    baseline: "~30–35%",
    improvement: "↑ ~2× reallocation",
    isPositive: true,
  },
];

export const TECHNICAL_LAYERS: TechnicalLayer[] = [
  {
    layer: "Orchestration",
    technology: "n8n",
    role: "Workflow automation, scheduling, and execution routing across all pipeline stages.",
    rationale:
      "Open-source and extensible with native error-handling, eliminating custom state management boilerplate.",
  },
  {
    layer: "AI Inference",
    technology: "Google Gemini",
    role: "Trend analysis, customer sentiment evaluation, opportunity scoring, and recommendation generation.",
    rationale:
      "State-of-the-art reasoning at scale with native JSON schema support for structured, deterministic outputs.",
  },
  {
    layer: "Processing",
    technology: "JavaScript",
    role: "Data transformation, sentiment normalisation, scoring logic, and structured output formatting.",
    rationale:
      "Lightweight and natively supported within n8n function nodes — no additional runtime required.",
  },
  {
    layer: "Reporting",
    technology: "HTML / CSS",
    role: "Executive report assembly with inline styling, exportable to PDF or distributable via email.",
    rationale:
      "Portable and shareable format enabling print-ready output without external rendering dependencies.",
  },
  {
    layer: "Integration",
    technology: "REST APIs",
    role: "Data ingestion from external sources and output delivery to downstream stakeholder systems.",
    rationale:
      "Universal connectivity standard enabling plug-and-play integration with any internal or external data source.",
  },
];

export const WORKFLOW_STAGES: WorkflowStage[] = [
  {
    stage: 1,
    name: "Business Input Processing",
    description:
      "Accepts structured business context including category scope, geographic markets, and analytical parameters. Validates inputs against predefined schemas before enabling pipeline progression.",
    input: "Business context form — category, markets, competitor scope",
    output: "Validated structured parameter object for downstream stages",
    codeExample: {
      outputJson: `{
  "status": "initialized",
  "client": "Furniture Marketplace",
  "category": "Area Rugs",
  "markets": ["UK", "DE", "IE"],
  "competitors": ["Competitor A", "Competitor B"],
  "scope": "Experience Economy Intelligence"
}`,
    },
  },
  {
    stage: 2,
    name: "Trend Discovery",
    description:
      "AI-powered identification of emerging consumer preferences, aesthetic signals, and market movements. Processes 200+ market signals per cycle across aesthetic, behavioural, and competitive dimensions.",
    input: "Category & market scope from Stage 1 parameter object",
    output: "Ranked trend list with confidence scores and evidence citations",
    codeExample: {
      outputJson: `{
  "stage": 2,
  "signals_processed": 214,
  "trends": [
    { "name": "Distressed High-Pile Shag", "score": 0.91, "signal_rise": "+24.5%" },
    { "name": "Terracotta Geometric Borders", "score": 0.87, "signal_rise": "+42.1%" },
    { "name": "Low-Profile Performance Runners", "score": 0.83, "signal_rise": "+31.8%" }
  ]
}`,
    },
  },
  {
    stage: 3,
    name: "Customer Insight Analysis",
    description:
      "Synthesis of customer preference patterns and behavioural signals. Maps segment-level preference data against identified trends to surface high-opportunity alignment gaps.",
    input: "Trend list and category context from Stage 2",
    output: "Customer preference map with segment-level behavioural signals",
    codeExample: {
      outputJson: `{
  "stage": 3,
  "segments_analyzed": 4,
  "top_segment": "Micro-Living Owners",
  "preference_map": [
    { "signal": "Visual Space Expansion", "weight": 0.82 },
    { "signal": "Slip-Prevention Priority", "weight": 0.76 },
    { "signal": "Low-Shedding Materials", "weight": 0.71 }
  ]
}`,
    },
  },
  {
    stage: 4,
    name: "Sentiment Analysis",
    description:
      "Automated classification of market sentiment across categories and competitors. Runs in parallel with Stage 3 to compress total pipeline latency by approximately 40%.",
    input: "Market signals and competitor data from Stage 2",
    output:
      "Sentiment classification matrix across aspects and competitor segments",
    codeExample: {
      outputJson: `{
  "stage": 4,
  "sentiment_matrix": [
    { "aspect": "Durability", "score": -0.42, "volume": 312 },
    { "aspect": "Aesthetic Appeal", "score": 0.78, "volume": 487 },
    { "aspect": "Backing Performance", "score": -0.85, "volume": 261 },
    { "aspect": "Value for Money", "score": 0.31, "volume": 198 }
  ]
}`,
    },
  },
  {
    stage: 5,
    name: "Opportunity Detection",
    description:
      "AI scoring and prioritisation of commercial opportunities by estimated impact and feasibility. Weighs competitive product gaps against consumer sentiment signals to surface the highest-return initiatives.",
    input: "All prior outputs — trends, preference map, sentiment matrix",
    output: "Scored and ranked opportunity shortlist with impact ratings",
    codeExample: {
      outputJson: `{
  "stage": 5,
  "opportunities": [
    {
      "title": "Non-slip rubber backing runners",
      "impact": "high",
      "feasibility": 0.87,
      "confidence": 0.89
    },
    {
      "title": "Terracotta geometric collection",
      "impact": "medium",
      "feasibility": 0.74,
      "confidence": 0.81
    }
  ]
}`,
    },
  },
  {
    stage: 6,
    name: "Recommendation Generation",
    description:
      "Structured, evidence-backed strategic recommendations with supporting rationale. Every recommendation is explicitly linked to the trend signals and sentiment data that informed it.",
    input: "Opportunity shortlist and synthesised market insights",
    output:
      "Structured recommendation set with rationale and estimated business impact",
    codeExample: {
      outputJson: `{
  "stage": 6,
  "recommendations": [
    {
      "initiative": "Vulcanized anti-slip runner line",
      "rationale_citations": 6,
      "estimated_margin_lift": "+4.2%",
      "priority": "immediate"
    }
  ],
  "report_ready": true
}`,
    },
  },
  {
    stage: 7,
    name: "Executive Report Generation",
    description:
      "Automated assembly and formatting of a complete business intelligence report. Collates all pipeline outputs into a seven-section HTML document and delivers to stakeholders via email and Slack.",
    input: "All pipeline outputs from Stages 1–6",
    output:
      "Formatted HTML executive report delivered to configured destinations",
    codeExample: {
      outputJson: `{
  "stage": 7,
  "report_sections": 7,
  "format": "HTML/CSS",
  "generation_time_ms": 4200,
  "delivery_status": "success",
  "destinations": ["Executive Email", "Slack"],
  "rendered_file": "furniture_marketplace_area_rugs_intelligence_brief.html"
}`,
    },
  },
];
