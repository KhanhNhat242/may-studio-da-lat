"use client";

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from "react";

type Tab = { label: string; content: ReactNode };

/** Tiêu đề section cùng các tab lọc. Chỉ thanh tab dính dưới header khi cuộn trong section. Panel ẩn vẫn nằm trong HTML. */
export function Tabs({
  title,
  label,
  tabs,
  titleClassName,
  barClassName,
  hashes,
}: {
  title: ReactNode;
  label: string;
  tabs: Tab[];
  titleClassName: string;
  barClassName: string;
  /** Link neo nào mở tab nào, ví dụ { "#album": 0 } */
  hashes: Record<string, number>;
}) {
  const [active, setActive] = useState(0);
  const id = useId();
  const bar = useRef<HTMLDivElement>(null);
  const panels = useRef<HTMLDivElement>(null);

  // Đang xem giữa album mà đổi tab thì đưa về đầu tab mới, ngay dưới thanh dính
  const select = (index: number) => {
    setActive(index);
    if (!bar.current || !panels.current) return;
    const hidden =
      bar.current.getBoundingClientRect().bottom - panels.current.getBoundingClientRect().top;
    if (hidden > 0) window.scrollBy({ top: -hidden, behavior: "instant" });
  };

  // Nghe click thay vì hashchange, để bấm lại cùng một link vẫn mở đúng tab
  useEffect(() => {
    const show = (hash: string | null | undefined) => {
      if (hash && hash in hashes) setActive(hashes[hash]);
    };
    const onClick = (event: MouseEvent) => {
      // Thẻ dịch vụ chặn link khi chỉ xoay băng ảnh
      if (event.defaultPrevented) return;
      show((event.target as Element).closest("a")?.getAttribute("href"));
    };
    const frame = requestAnimationFrame(() => show(location.hash));
    document.addEventListener("click", onClick);
    return () => {
      cancelAnimationFrame(frame);
      document.removeEventListener("click", onClick);
    };
  }, [hashes]);

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const step = event.key === "ArrowRight" ? 1 : -1;
    const next = (active + step + tabs.length) % tabs.length;
    select(next);
    document.getElementById(`${id}-tab-${next}`)?.focus({ preventScroll: true });
  };

  return (
    <>
      <div className={titleClassName}>{title}</div>
      <div ref={bar} className={`sticky top-(--header-h) z-20 bg-white ${barClassName}`}>
        <div
          role="tablist"
          aria-label={label}
          onKeyDown={onKeyDown}
          className="flex gap-4 sm:gap-7 lg:gap-9"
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
              onClick={() => select(index)}
              className="min-h-11 cursor-pointer border-b border-transparent font-medium whitespace-nowrap text-graphite transition-colors duration-100 hover:text-ink aria-selected:border-ink aria-selected:text-ink sm:text-lg"
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>
      <div ref={panels}>
      {tabs.map((tab, index) => (
        <div
          key={tab.label}
          role="tabpanel"
          id={`${id}-panel-${index}`}
          aria-labelledby={`${id}-tab-${index}`}
          hidden={index !== active}
          className="lightbox-fade pt-4 lg:pt-6"
        >
          {tab.content}
        </div>
      ))}
      </div>
    </>
  );
}
