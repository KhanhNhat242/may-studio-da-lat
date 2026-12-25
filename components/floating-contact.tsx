"use client";

import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const channels = [
  { label: "Gọi", name: "Gọi Mây Studio", href: site.phoneHref },
  { label: "Zalo", name: "Nhắn Zalo cho Mây Studio", href: site.zaloHref },
  {
    label: "Messenger",
    name: "Nhắn Messenger cho Mây Studio",
    href: site.messengerHref,
  },
];

/** Thanh liên hệ dính đáy. Ẩn ở hero và form đặt lịch, vì hai chỗ đó đã có nút riêng và nút nổi sẽ che nội dung. */
export function FloatingContact() {
  const [covered, setCovered] = useState(true);

  useEffect(() => {
    const visible = new Set<Element>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) visible.add(entry.target);
          else visible.delete(entry.target);
        }
        setCovered(visible.size > 0);
      },
      { rootMargin: "-45% 0px -20% 0px" },
    );
    for (const id of ["top", "dat-lich"]) {
      const element = document.getElementById(id);
      if (element) observer.observe(element);
    }
    return () => observer.disconnect();
  }, []);

  return (
    <div
      role="group"
      aria-label="Liên hệ nhanh"
      inert={covered}
      className={`fixed inset-x-0 bottom-0 z-30 grid grid-cols-3 divide-x border-t bg-white pb-[env(safe-area-inset-bottom)] transition duration-300 md:right-6 md:bottom-6 md:left-auto md:border md:pb-0 ${
        covered ? "translate-y-full opacity-0" : ""
      }`}
    >
      {channels.map((item) => (
        <a
          key={item.label}
          href={item.href}
          aria-label={item.name}
          {...(item.href.startsWith("http") && {
            target: "_blank",
            rel: "noopener noreferrer",
          })}
          className="grid min-h-12 place-items-center px-5 text-[0.9375rem] font-semibold transition-colors duration-100 hover:bg-ink hover:text-white focus-visible:-outline-offset-4"
        >
          {item.label}
        </a>
      ))}
    </div>
  );
}
