"use client";

import { useEffect, useRef, useState } from "react";
import { navItems, site } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./icons";

const channels = [
  { label: site.phoneDisplay, href: site.phoneHref },
  { label: "Zalo", href: site.zaloHref },
  { label: "Messenger", href: site.messengerHref },
];

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  // Khi menu mở: không cho focus vào phần bị che (khóa cuộn trang nằm ở globals.css)
  useEffect(() => {
    if (!open) return;
    const header = toggle.current?.closest("header");
    const behind = [...document.querySelectorAll<HTMLElement>("body > header ~ *")].filter(
      (element) => !element.inert,
    );
    const desktop = window.matchMedia("(width >= 64rem)");
    const close = () => setOpen(false);
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      close();
      toggle.current?.focus();
    };
    // Gồm cả logo và nút đặt lịch trên header
    const onClick = (event: MouseEvent) => {
      if ((event.target as Element).closest("a")) close();
    };

    for (const element of behind) element.inert = true;
    window.addEventListener("keydown", onKey);
    header?.addEventListener("click", onClick);
    desktop.addEventListener("change", close);
    return () => {
      for (const element of behind) element.inert = false;
      window.removeEventListener("keydown", onKey);
      header?.removeEventListener("click", onClick);
      desktop.removeEventListener("change", close);
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        ref={toggle}
        type="button"
        aria-expanded={open}
        aria-controls="menu-mobile"
        aria-label={open ? "Đóng menu" : "Mở menu"}
        onClick={() => setOpen(!open)}
        className="-mr-2.5 grid size-11 place-items-center"
      >
        {open ? <CloseIcon /> : <MenuIcon />}
      </button>
      <nav
        id="menu-mobile"
        aria-label="Menu di động"
        hidden={!open}
        className="wrap fixed inset-x-0 top-(--header-h) bottom-0 flex flex-col overflow-y-auto overscroll-contain bg-white pb-[max(1.5rem,env(safe-area-inset-bottom))]"
      >
        <ul className="my-auto py-4">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                className="flex min-h-[clamp(3.5rem,11svh,6rem)] items-center font-serif text-[2.5rem] leading-tight"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
        <ul className="flex flex-wrap gap-x-6">
          {channels.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                {...(item.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="text-link"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}
