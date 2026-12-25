"use client";

import type { ReactNode } from "react";
import { requestConsult, type ConsultRequest } from "@/lib/consult";

/** Cuộn tới form đặt lịch và điền sẵn dịch vụ, ghi chú. */
export function ConsultLink({
  service,
  note,
  className,
  label,
  children,
}: ConsultRequest & { className: string; label?: string; children: ReactNode }) {
  return (
    <a
      href="#dat-lich"
      aria-label={label}
      className={className}
      onClick={() => requestConsult({ service, note })}
    >
      {children}
    </a>
  );
}
