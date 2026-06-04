"use client";
import { useState } from "react";
import { clsx } from "clsx";

export interface Tab {
  key: string;
  label: string;
  count?: number;
}

interface TabsProps {
  tabs: Tab[];
  children: (activeKey: string) => React.ReactNode;
  defaultTab?: string;
}

export function Tabs({ tabs, children, defaultTab }: TabsProps) {
  const [active, setActive] = useState(defaultTab ?? tabs[0]?.key);

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-1 border-b border-[#E0D9F0] bg-[#F7F4EF] px-2 pt-2 rounded-t-[6px]">
        {tabs.map(tab => (
          <button
            key={tab.key}
            onClick={() => setActive(tab.key)}
            className={clsx(
              "relative px-4 py-2 text-sm font-semibold font-[family-name:var(--font-ibm-mono)] uppercase tracking-widest transition-colors duration-150",
              active === tab.key
                ? "text-[#8B7EC8]"
                : "text-[#A89EB8] hover:text-[#7B7490]",
            )}
          >
            {tab.label}
            {tab.count !== undefined && (
              <span
                className={clsx(
                  "ml-1.5 text-[10px] font-semibold",
                  active === tab.key ? "text-[#C4B8E6]" : "text-[#D6CEEE]",
                )}
              >
                ({tab.count})
              </span>
            )}
            {active === tab.key && (
              <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#8B7EC8] rounded-t-full" />
            )}
          </button>
        ))}
      </div>
      <div>{children(active)}</div>
    </div>
  );
}
