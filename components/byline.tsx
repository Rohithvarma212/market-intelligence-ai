import React from "react";
import { Clock, Calendar } from "lucide-react";

export function Byline() {
  const publishDate = "Jan 2025";
  const readTime = "10 min read";
  const authorRole = "AI Automation Architect";
  const initials = "AI";

  return (
    <div className="flex flex-wrap items-center gap-4 text-xs text-text-muted-light dark:text-text-muted-dark">
      <div className="flex items-center gap-2.5">
        <div 
          className="w-8 h-8 rounded-full bg-primary-soft text-primary font-semibold flex items-center justify-center border border-primary-border/20"
          aria-hidden="true"
        >
          {initials}
        </div>
        <div>
          <span className="font-semibold text-text-primary-light dark:text-text-primary-dark block">
            Furniture Marketplace AI Platform Case Study
          </span>
          <span className="text-[10px] text-text-muted-light/80 dark:text-text-muted-dark/80 block leading-tight">
            {authorRole}
          </span>
        </div>
      </div>

      <div className="hidden sm:block h-6 w-[1px] bg-border-light dark:bg-border-dark" />

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-1.5" aria-label={`Published ${publishDate}`}>
          <Calendar className="w-3.5 h-3.5 text-text-muted-light dark:text-text-muted-dark" />
          <span>{publishDate}</span>
        </div>
        <div className="flex items-center gap-1.5" aria-label={`Estimated reading time: ${readTime}`}>
          <Clock className="w-3.5 h-3.5 text-text-muted-light dark:text-text-muted-dark" />
          <span>{readTime}</span>
        </div>
      </div>
    </div>
  );
}
