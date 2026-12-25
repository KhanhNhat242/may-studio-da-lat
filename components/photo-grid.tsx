"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import { flushSync } from "react-dom";
import { placeTile, tall, wide } from "@/lib/mosaic";
import type { Photo } from "@/lib/photos";
import { ConsultLink } from "./consult-link";
import { ArrowIcon, CloseIcon } from "./icons";

export function PhotoGrid({
  bands,
  service = "",
}: {
  /** Mỗi dải 7 ảnh. Ban đầu chỉ hiện dải đầu, các dải sau mở bằng nút "Xem thêm" */
  bands: Photo[][];
  /** Dịch vụ điền sẵn vào form khi bấm tư vấn một mẫu có tên */
  service?: string;
}) {
  const photos = bands.flat();
  const grid = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [shown, setShown] = useState(1);
  const touchX = useRef(0);
  const [current, setCurrent] = useState<number | null>(null);
  const photo = current === null ? null : photos[current];

  const open = (index: number) => {
    setCurrent(index);
    dialog.current?.showModal();
  };
  // Nút có thể biến mất sau khi bấm, nên chuyển focus sang ảnh đầu tiên vừa hiện
  const showMore = () => {
    const first = bands.slice(0, shown).flat().length;
    flushSync(() => setShown(shown + 1));
    const buttons = grid.current?.querySelectorAll<HTMLElement>(`[data-photo="${first}"]`) ?? [];
    for (const button of buttons) if (button.offsetParent) button.focus({ preventScroll: true });
  };
  const move = (step: number) =>
    setCurrent((value) =>
      value === null ? value : (value + step + photos.length) % photos.length,
    );

  const onKeyDown = (event: KeyboardEvent) => {
    if (event.key === "ArrowRight") move(1);
    if (event.key === "ArrowLeft") move(-1);
  };
  const onTouchEnd = (event: TouchEvent) => {
    const distance = event.changedTouches[0].clientX - touchX.current;
    if (Math.abs(distance) > 48) move(distance < 0 ? 1 : -1);
  };

  const control =
    "absolute z-10 grid size-12 cursor-pointer place-items-center border border-ink bg-white text-ink transition-colors duration-100 hover:bg-ink hover:text-white";

  return (
    <>
      {/* Điện thoại dùng dải dọc, từ 768px dùng dải ngang */}
      <div ref={grid}>
        <Bands
          layout={tall}
          bands={bands.slice(0, shown)}
          onOpen={open}
          className="grid gap-[2.3vw] md:hidden"
        />
        <Bands
          layout={wide}
          bands={bands.slice(0, shown)}
          onOpen={open}
          className="hidden gap-[1.6vw] md:grid"
        />
      </div>
      {shown < bands.length && (
        <div className="mt-8 flex justify-center lg:mt-10">
          <button type="button" onClick={showMore} className="btn btn-line cursor-pointer">
            Xem thêm {bands[shown].length} ảnh
          </button>
        </div>
      )}

      <dialog
        ref={dialog}
        aria-label="Xem ảnh lớn"
        onClose={() => setCurrent(null)}
        onKeyDown={onKeyDown}
        onTouchStart={(event) => {
          touchX.current = event.touches[0].clientX;
        }}
        onTouchEnd={onTouchEnd}
        className="lightbox m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-transparent text-ink"
      >
        {photo && current !== null && (
          <>
            <div
              className="absolute inset-0 grid place-items-center px-4 pt-18 pb-20 lg:px-24 lg:pt-8"
              onClick={(event) => {
                if (event.target === event.currentTarget) dialog.current?.close();
              }}
            >
              <Image
                key={photo.src.src}
                src={photo.src}
                alt={photo.alt}
                sizes="100vw"
                loading="eager"
                className="lightbox-fade size-auto max-h-[calc(100dvh-9.5rem)] max-w-full object-contain lg:max-h-[calc(100dvh-7rem)]"
              />
            </div>
            <button
              type="button"
              aria-label="Đóng"
              onClick={() => dialog.current?.close()}
              className={`${control} top-3 right-3 lg:top-6 lg:right-6`}
            >
              <CloseIcon />
            </button>
            <button
              type="button"
              aria-label="Ảnh trước"
              onClick={() => move(-1)}
              className={`${control} bottom-4 left-4 lg:top-1/2 lg:bottom-auto lg:left-6 lg:-translate-y-1/2`}
            >
              <ArrowIcon direction="left" />
            </button>
            <button
              type="button"
              aria-label="Ảnh sau"
              onClick={() => move(1)}
              className={`${control} right-4 bottom-4 lg:top-1/2 lg:right-6 lg:bottom-auto lg:-translate-y-1/2`}
            >
              <ArrowIcon />
            </button>
            <p
              aria-live="polite"
              className="absolute top-6 left-4 text-sm tabular-nums lg:top-9 lg:left-6"
            >
              {current + 1}&nbsp;/&nbsp;{photos.length}
            </p>
            {photo.name && (
              <div
                className="absolute inset-x-20 bottom-1.5 text-center lg:bottom-0"
                onClick={(event) => {
                  if ((event.target as Element).closest("a")) dialog.current?.close();
                }}
              >
                <p className="text-sm">{photo.name}</p>
                <ConsultLink service={service} note={photo.name} className="text-link">
                  Tư vấn mẫu này
                </ConsultLink>
              </div>
            )}
          </>
        )}
      </dialog>
    </>
  );
}

function Bands({
  layout,
  bands,
  onOpen,
  className,
}: {
  layout: typeof wide;
  bands: Photo[][];
  onOpen: (index: number) => void;
  className: string;
}) {
  return (
    <div className={className}>
      {bands.map((band, row) => (
        <ul
          key={band[0].src.src}
          className={`relative overflow-hidden ${row > 0 ? "lightbox-fade" : ""}`}
          style={{ aspectRatio: `${layout.width} / ${layout.height}` }}
        >
          {band.map((item, index) => {
            // Dải thứ hai lật ngang để hai dải không lặp cùng một bố cục
            const tile = placeTile(layout, index, row % 2 === 1, {
              ratio: item.src.width / item.src.height,
              focus: (layout === tall && item.focusTall) || item.focus,
              zoom: (layout === tall && item.zoomTall) || item.zoom,
            });
            return (
              <li
                key={item.src.src}
                className="absolute"
                style={{ ...tile.box, clipPath: tile.clipPath }}
              >
                <button
                  type="button"
                  data-photo={row * band.length + index}
                  onClick={() => onOpen(row * band.length + index)}
                  aria-label={`Xem ảnh lớn: ${item.alt}`}
                  className="mosaic-button relative block size-full cursor-zoom-in scroll-mt-56 overflow-hidden outline-none"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    placeholder="blur"
                    sizes={`${tile.vw}vw`}
                    className="absolute max-w-none"
                    style={tile.image}
                  />
                  <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden>
                    <polygon points={tile.points} />
                    <polygon points={tile.points} />
                  </svg>
                </button>
              </li>
            );
          })}
        </ul>
      ))}
    </div>
  );
}
