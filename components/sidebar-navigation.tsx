"use client";

import React from "react";
import { cn } from "@/lib/utils";

interface SidebarNavigationProps {
  activeSection: string;
  onNavigate: (id: string) => void;
}

interface NavigationItem {
  id: string;
  label: string;
}

const NAVIGATION_ITEMS: NavigationItem[] = [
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
];

export function SidebarNavigation({ activeSection, onNavigate }: SidebarNavigationProps) {
  return (
    <aside 
      className="hidden lg:block w-[208px] shrink-0 sticky top-20 self-start max-h-[calc(100vh-96px)] overflow-y-auto pr-2 scrollbar-thin"
      aria-label="Table of contents"
    >
      <nav className="flex flex-col gap-1 border-l border-border-light dark:border-border-dark pl-px">
        {NAVIGATION_ITEMS.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className={cn(
                "group relative text-left text-sm py-1.5 pl-4 transition-all duration-150 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-primary rounded-r-md",
                isActive 
                  ? "text-primary font-medium" 
                  : "text-text-muted-light dark:text-text-muted-dark hover:text-text-primary-light dark:hover:text-text-primary-dark hover:bg-primary-subtle"
              )}
              aria-current={isActive ? "true" : undefined}
            >
              <span 
                className={cn(
                  "absolute left-0 top-0 bottom-0 w-[2px] bg-primary transition-transform origin-left duration-150",
                  isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-50 group-hover:bg-primary/50"
                )}
              />
              <span className="truncate block">
                {item.label}
              </span>
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
