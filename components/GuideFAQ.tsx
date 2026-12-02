"use client";

import React, { useState } from "react";
import { ChevronDown } from "lucide-react";

interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

interface GuideFAQProps {
  items: FAQItem[];
}

export function GuideFAQ({ items }: GuideFAQProps) {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(items.map((item) => [item.id, true]))
  );

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div className="space-y-3 not-prose">
      {items.map((faq) => {
        const isOpen = Boolean(openIds[faq.id]);
        const contentId = `${faq.id}-content`;

        return (
          <div
            key={faq.id}
            className="rounded-xl border border-slate-200 bg-white overflow-hidden shadow-2xs transition-all duration-200"
          >
            <button
              type="button"
              id={faq.id}
              onClick={() => toggleItem(faq.id)}
              aria-expanded={isOpen}
              aria-controls={contentId}
              className="flex w-full items-center justify-between gap-4 p-4 sm:p-5 text-left font-semibold text-slate-900 hover:text-blue-600 transition-colors focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-inset"
            >
              <span className="text-sm sm:text-base">{faq.question}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-slate-500 transition-transform duration-200 ${
                  isOpen ? "rotate-180 text-blue-600" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <div
              id={contentId}
              role="region"
              aria-labelledby={faq.id}
              className={`grid transition-all duration-200 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <div className="px-4 pb-4 sm:px-5 sm:pb-5 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3">
                  {faq.answer}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
