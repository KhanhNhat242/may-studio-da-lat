"use client";

import Image, { type StaticImageData } from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type MouseEvent,
  type PointerEvent,
} from "react";
import { requestConsult } from "@/lib/consult";
import { keep } from "@/lib/text";

export type Service = {
  title: string;
  text: string;
  link: string;
  href: string;
  /** Dịch vụ điền sẵn vào form, dùng khi href trỏ tới form đặt lịch */
  consult?: string;
  src: StaticImageData;
  alt: string;
};

// Vẽ thêm 2 thẻ ngoài mép mỗi bên để khi chuyển, thẻ mới trượt vào thay vì hiện đột ngột
const SLOTS = [-4, -3, -2, -1, 0, 1, 2, 3, 4];

/** Băng ảnh cong, lặp vòng. Dính lại khi cuộn qua section và chuyển thẻ theo quãng cuộn. Bấm thẻ bên cạnh thì thẻ đó về giữa, bấm thẻ giữa thì mở nội dung. */
export function ServiceCarousel({ items }: { items: Service[] }) {
  // Vị trí không giới hạn, lấy phần dư để ra dịch vụ
  const [position, setPosition] = useState(0);
  const runway = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const startX = useRef<number | null>(null);
  const dragged = useRef(false);

  const itemAt = (index: number) =>
    items[((index % items.length) + items.length) % items.length];
  const active = itemAt(position);

  // Đường cuộn chia đều cho các dịch vụ. Chỉ cộng phần chênh lệch, nên thẻ khách
  // vừa tự chọn bằng cách bấm hoặc kéo không bị nhảy về chỗ khác khi cuộn tiếp.
  useEffect(() => {
    let last = 0;
    let frame = 0;
    const update = () => {
      frame = 0;
      if (!runway.current || !stage.current) return;
      const outer = runway.current.getBoundingClientRect();
      const inner = stage.current.getBoundingClientRect();
      const distance = outer.height - inner.height;
      // CSS chưa nạp thì hai khung cao bằng nhau, chia sẽ ra NaN
      if (distance <= 0) return;
      const progress = (inner.top - outer.top) / distance;
      const next = Math.max(0, Math.min(items.length - 1, Math.floor(progress * items.length)));
      if (next === last) return;
      const step = next - last;
      last = next;
      setPosition((value) => value + step);
    };
    const onScroll = () => {
      frame ||= requestAnimationFrame(update);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
    };
  }, [items.length]);

  const onPointerDown = (event: PointerEvent) => {
    if (event.button !== 0) return;
    startX.current = event.clientX;
    dragged.current = false;
  };
  const onPointerMove = (event: PointerEvent) => {
    if (startX.current === null || !track.current) return;
    const distance = event.clientX - startX.current;
    if (Math.abs(distance) > 8) dragged.current = true;
    if (!dragged.current) return;
    track.current.dataset.dragging = "";
    track.current.style.setProperty("--drag", `${distance}px`);
  };
  const release = (event: PointerEvent) => {
    if (startX.current === null || !track.current) return;
    const distance = event.clientX - startX.current;
    startX.current = null;
    delete track.current.dataset.dragging;
    track.current.style.removeProperty("--drag");
    if (event.type !== "pointercancel" && Math.abs(distance) > 48) {
      setPosition(position + (distance < 0 ? 1 : -1));
    }
  };

  const onCardClick = (event: MouseEvent, index: number, item: Service) => {
    if (dragged.current) {
      dragged.current = false;
      event.preventDefault();
    } else if (index !== position) {
      event.preventDefault();
      setPosition(index);
    } else if (item.consult) {
      requestConsult({ service: item.consult });
    }
  };

  return (
    <div ref={runway} className="carousel-runway">
      <div
        ref={stage}
        role="group"
        aria-roledescription="băng chuyền"
        aria-label="Các dịch vụ"
        className="carousel-stage"
      >
        <ul
          ref={track}
          className="carousel"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={release}
          onPointerLeave={release}
          onPointerCancel={release}
        >
          {SLOTS.map((offset) => {
            const index = position + offset;
            const item = itemAt(index);
            return (
              <li
                key={index}
                data-offset={Math.abs(offset)}
                inert={Math.abs(offset) > 2}
                style={{ "--side": Math.sign(offset) } as CSSProperties}
              >
                <a
                  href={item.href}
                  draggable={false}
                  aria-label={offset === 0 ? `${item.title}: ${item.link}` : `Chọn ${item.title}`}
                  onClick={(event) => onCardClick(event, index, item)}
                  className="carousel-card relative block overflow-hidden"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    draggable={false}
                    placeholder="blur"
                    sizes="(width >= 64rem) 28vw, (width >= 48rem) 60vw, 80vw"
                    className="object-cover"
                  />
                </a>
                {offset === 0 ? (
                  <div className="pt-6 text-center">
                    <h3 className="flex justify-center text-[1.75rem] leading-tight whitespace-nowrap">{item.title}</h3>
                    <p className="mt-2 text-graphite">{keep(item.text)}</p>

                  </div>
                ) : (
                  <p aria-hidden className="hidden pt-6 text-center font-medium md:block">
                    {item.title}
                  </p>
                )}
              </li>
            );
          })}
        </ul>
        <p className="sr-only" aria-live="polite">
          Đang xem dịch vụ {active.title}
        </p>
      </div>
    </div>
  );
}
