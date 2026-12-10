"use client";

import { Children, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";

type WorkArticleTab = {
  id: string;
  label: string;
};

export function WorkArticleTabs({
  label,
  tabs,
  children,
}: {
  label: string;
  tabs: WorkArticleTab[];
  children: ReactNode;
}) {
  const panels = Children.toArray(children);
  const [activeTab, setActiveTab] = useState(tabs[0]?.id ?? "");
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const activateTab = (index: number) => {
    const tab = tabs[index];
    if (!tab) return;

    setActiveTab(tab.id);
    const activeButton = tabRefs.current[index];
    activeButton?.focus();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === "ArrowRight") nextIndex = (index + 1) % tabs.length;
    else if (event.key === "ArrowLeft") nextIndex = (index - 1 + tabs.length) % tabs.length;
    else if (event.key === "Home") nextIndex = 0;
    else if (event.key === "End") nextIndex = tabs.length - 1;
    else return;

    event.preventDefault();
    activateTab(nextIndex);
  };

  return (
    <div className="mt-8 min-w-0 sm:mt-10">
      <div
        role="tablist"
        aria-label={label}
        aria-orientation="horizontal"
        className="grid grid-cols-2 gap-1 border-b border-border xl:flex xl:flex-wrap"
      >
        {tabs.map((tab, index) => {
          const selected = tab.id === activeTab;
          return (
            <button
              key={tab.id}
              ref={(element) => {
                tabRefs.current[index] = element;
              }}
              id={`${tab.id}-tab`}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls={`${tab.id}-panel`}
              tabIndex={selected ? 0 : -1}
              onClick={() => setActiveTab(tab.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={`min-h-11 min-w-0 cursor-pointer rounded-t-sm border-b-2 px-2 py-2 text-[0.9375rem] leading-snug font-medium wrap-anywhere transition-colors last:odd:col-span-2 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-primary sm:px-4 ${
                selected
                  ? "border-primary bg-muted text-foreground"
                  : "border-transparent text-muted-foreground hover:text-foreground"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>
      {tabs.map((tab, index) => {
        const selected = tab.id === activeTab;
        return (
          <div
            key={tab.id}
            id={`${tab.id}-panel`}
            role="tabpanel"
            aria-labelledby={`${tab.id}-tab`}
            tabIndex={0}
            hidden={!selected}
            className="mt-8 min-w-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            {panels[index]}
          </div>
        );
      })}
    </div>
  );
}
