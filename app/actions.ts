"use server";

import { isVnPhone } from "@/lib/phone";
import { serviceOptions } from "@/lib/site";

export type ConsultationInput = {
  name: string;
  phone: string;
  service?: string;
  date?: string;
  note?: string;
};

/** demo: chưa cấu hình nơi nhận nên dữ liệu không được gửi đi đâu. */
export type ConsultationResult = "sent" | "demo" | "invalid" | "failed";

export async function requestConsultation(
  input: ConsultationInput,
): Promise<ConsultationResult> {
  const text = (value: unknown, max: number) =>
    typeof value === "string" ? value.trim().slice(0, max) : "";

  const data = {
    name: text(input?.name, 80),
    phone: text(input?.phone, 20),
    service: text(input?.service, 60),
    date: text(input?.date, 10),
    note: text(input?.note, 500),
  };

  if (
    data.name.length < 2 ||
    !isVnPhone(data.phone) ||
    (data.service && !serviceOptions.includes(data.service)) ||
    (data.date && !/^\d{4}-\d{2}-\d{2}$/.test(data.date))
  ) {
    return "invalid";
  }

  // Nơi nhận chưa được khách xác nhận (Q04). Có rồi thì đặt biến này trong .env
  const webhook = process.env.CONSULTATION_WEBHOOK_URL;
  if (!webhook) return "demo";

  try {
    const response = await fetch(webhook, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data),
      signal: AbortSignal.timeout(10_000),
    });
    return response.ok ? "sent" : "failed";
  } catch {
    return "failed";
  }
}
