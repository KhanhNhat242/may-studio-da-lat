"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { label: string; content: ReactNode };

/** Tiêu đề section cùng 2 tab lọc. Panel ẩn vẫn nằm trong HTML. */
export function Tabs({
  title,
  label,
  tabs,
  headerClassName,
  panelClassName = "mt-8 lg:mt-12",
}: {
  title: ReactNode;
  label: string;
  tabs: Tab[];
  headerClassName: string;
  panelClassName?: string;
}) {
  const [active, setActive] = useState(0);
  const id = useId();

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (active + step + tabs.length) % tabs.length;
    setActive(next);
    document.getElementById(`${id}-tab-${next}`)?.focus();
  };

  return (
    <>
      <div className={headerClassName}>
        {title}
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="flex gap-7 lg:gap-9"
        >
          {tabs.map((tab, index) => (
            <button
              key={tab.label}
              type="button"
              role="tab"
              id={`${id}-tab-${index}`}
              aria-selected={index === active}
              aria-controls={`${id}-panel-${index}`}
              tabIndex={index === active ? 0 : -1}
              onClick={() => setActive(index)}
              className="min-h-11 cursor-pointer border-b border-transparent text-lg font-medium whitespace-nowrap text-graphite transition-colors duration-100 hover:text-ink aria-selected:border-ink aria-selected:text-ink"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== active}
          className={`lightbox-fade ${panelClassName}`}
        >
          {tab.content}
        </div>
      ))}
    </>
  );
}
