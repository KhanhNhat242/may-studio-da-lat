import { AntdRegistry } from "@ant-design/nextjs-registry";
import { Suspense } from "react";
import { site } from "@/lib/site";
import { keep } from "@/lib/text";
import { BookingForm } from "./booking-form";

const links = [
  { label: "Nhắn Zalo", href: site.zaloHref },
  { label: "Nhắn Messenger", href: site.messengerHref },
  { label: "Chỉ đường đến studio", href: site.mapsHref },
];

export function Booking() {
  return (
    <section id="dat-lich" className="pt-12 lg:pt-20">
      <div className="wrap grid gap-12 lg:grid-cols-[5fr_7fr] lg:gap-[6vw]">
        <div>
          <h2 className="section-title">{keep("Đặt lịch tư vấn")}</h2>
          <p className="lead mt-5 max-w-[28rem]">
            {keep("Điền form, hoặc gọi thẳng cho studio nếu hai bạn cần hỏi nhanh.")}
          </p>
          <a
            href={site.phoneHref}
            className="mt-6 inline-block font-serif text-[clamp(2.25rem,1.7rem+2.2vw,3.5rem)] leading-[1.3] whitespace-nowrap lining-nums underline decoration-1 underline-offset-[0.2em] transition-colors hover:text-champagne-deep lg:mt-10"
          >
            {site.phoneDisplay}
          </a>
          <ul className="mt-5 flex flex-wrap gap-x-7 lg:flex-col">
            {links.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-link"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <Suspense fallback={<div className="min-h-[36rem]" />}>
          <AntdRegistry layer>
            <BookingForm />
          </AntdRegistry>
        </Suspense>
      </div>
      <iframe
        src={site.mapsEmbed}
        title="Bản đồ Mây Studio - Đà Lạt"
        loading="lazy"
        className="mt-10 block h-[24rem] w-full bg-backdrop lg:mt-16 lg:h-[30rem]"
      />
    </section>
  );
}
