"use client";

import { ConfigProvider, DatePicker, Form, Input, Select } from "antd";
import viVN from "antd/locale/vi_VN";
import type { Dayjs } from "dayjs";
import "dayjs/locale/vi";
import { useEffect, useState } from "react";
import { requestConsultation, type ConsultationResult } from "@/app/actions";
import { onConsult } from "@/lib/consult";
import { antdTheme } from "@/lib/antd-theme";
import { isVnPhone } from "@/lib/phone";
import { serviceOptions, site } from "@/lib/site";
import { keep } from "@/lib/text";

type Values = {
  name: string;
  phone: string;
  service?: string;
  date?: Dayjs | null;
  note?: string;
};

const messages: Record<ConsultationResult, { title: string; text: string }> = {
  sent: {
    title: "Đã gửi thông tin",
    text: "Mây Studio đã nhận được yêu cầu tư vấn của hai bạn.",
  },
  demo: {
    title: "Đã điền xong (bản demo)",
    text: "Thông tin chưa được gửi đi vì form chưa kết nối nơi nhận. Để đặt lịch thật, hãy gọi hoặc nhắn Zalo cho studio.",
  },
  invalid: {
    title: "Thông tin chưa hợp lệ",
    text: "Hãy kiểm tra lại họ tên và số điện thoại rồi gửi lại.",
  },
  failed: {
    title: "Chưa gửi được thông tin",
    text: "Hãy thử lại sau ít phút, hoặc gọi trực tiếp cho studio.",
  },
};

const NOTE_PREFIX = "Mẫu quan tâm: ";

export function BookingForm() {
  const [form] = Form.useForm<Values>();
  const [sending, setSending] = useState(false);
  const [result, setResult] = useState<ConsultationResult | null>(null);

  // Nút "Tư vấn mẫu này" điền sẵn dịch vụ và ghi chú, không ghi đè ghi chú khách tự viết
  useEffect(
    () =>
      onConsult(({ service, note }) => {
        form.setFieldValue("service", service);
        const current: string | undefined = form.getFieldValue("note");
        if (!current?.trim() || current.startsWith(NOTE_PREFIX)) {
          form.setFieldValue("note", note && `${NOTE_PREFIX}${note}`);
        }
      }),
    [form],
  );

  const onFinish = async (values: Values) => {
    setSending(true);
    setResult(null);
    try {
      const outcome = await requestConsultation({
        name: values.name,
        phone: values.phone,
        service: values.service,
        date: values.date?.format("YYYY-MM-DD"),
        note: values.note,
      });
      setResult(outcome);
      if (outcome === "sent") form.resetFields();
    } catch {
      setResult("failed");
    } finally {
      setSending(false);
    }
  };

  return (
    <ConfigProvider locale={viVN} theme={antdTheme}>
      <Form
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={onFinish}
        scrollToFirstError={{ block: "center", focus: true }}
        className="booking-form"
      >
        <div className="grid sm:grid-cols-2 sm:gap-x-6">
          <Form.Item
            name="name"
            label="Họ tên (bắt buộc)"
            rules={[
              { required: true, whitespace: true, message: keep("Hãy nhập họ tên") },
              { min: 2, message: keep("Họ tên cần ít nhất 2 ký tự") },
            ]}
          >
            <Input autoComplete="name" maxLength={80} />
          </Form.Item>
          <Form.Item
            name="phone"
            label="Điện thoại (bắt buộc)"
            validateTrigger="onBlur"
            rules={[
              {
                validator: async (_, value?: string) => {
                  if (!value?.trim()) throw new Error(keep("Hãy nhập số điện thoại"));
                  if (!isVnPhone(value))
                    throw new Error(keep("Số điện thoại chưa đúng, ví dụ 0912 345 678"));
                },
              },
            ]}
          >
            <Input type="tel" inputMode="tel" autoComplete="tel" maxLength={20} />
          </Form.Item>
          <Form.Item name="service" label="Dịch vụ quan tâm">
            <Select
              allowClear
              placeholder="Chọn dịch vụ"
              options={serviceOptions.map((value) => ({ value, label: value }))}
            />
          </Form.Item>
          <Form.Item name="date" label="Ngày mong muốn">
            <DatePicker
              inputReadOnly
              format="DD/MM/YYYY"
              placeholder="Chọn ngày"
              className="w-full"
              disabledDate={(day) => day.valueOf() < new Date().setHours(0, 0, 0, 0)}
            />
          </Form.Item>
        </div>
        <Form.Item name="note" label="Ghi chú">
          <Input.TextArea rows={4} maxLength={500} />
        </Form.Item>

        <button
          type="submit"
          disabled={sending}
          className="btn btn-ink w-full cursor-pointer gap-3 disabled:cursor-wait"
        >
          {sending && (
            <span className="size-4 animate-spin rounded-full border-2 border-white/40 border-t-white motion-reduce:animate-none" />
          )}
          {sending ? "Đang gửi..." : "Đặt lịch tư vấn"}
        </button>

        <div aria-live="polite">
          {result ? (
            <div
              className={`lightbox-fade mt-5 border bg-white px-5 py-4 ${
                result === "sent" || result === "demo" ? "border-ink" : "border-danger"
              }`}
            >
              <p className="font-semibold">{keep(messages[result].title)}</p>
              <p className="mt-1 text-graphite">{keep(messages[result].text)}</p>
              {result !== "sent" && (
                <p className="mt-2 flex flex-wrap gap-x-6 font-semibold">
                  <a
                    href={site.phoneHref}
                    className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4"
                  >
                    Gọi {site.phoneDisplay}
                  </a>
                  <a
                    href={site.zaloHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-11 items-center whitespace-nowrap underline underline-offset-4"
                  >
                    Nhắn Zalo
                  </a>
                </p>
              )}
            </div>
          ) : (
            <p className="mt-4 text-[0.9375rem] text-graphite">
              {keep("Bản demo: form chưa kết nối nơi nhận dữ liệu thật.")}
            </p>
          )}
        </div>
      </Form>
    </ConfigProvider>
  );
}
