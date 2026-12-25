"use client";

import { useEffect, useRef, useState } from "react";
import { navItems } from "@/lib/site";
import { CloseIcon, MenuIcon } from "./icons";

export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      toggle.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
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
        className="absolute inset-x-0 top-full border-b bg-white"
      >
        <ul className="wrap pt-1 pb-6">
          {navItems.map((item) => (
            <li key={item.href}>
              <a
                href={item.href}
                onClick={() => setOpen(false)}
                className="flex min-h-14 items-center font-serif text-3xl"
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
