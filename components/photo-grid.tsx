"use client";

import Image from "next/image";
import { useRef, useState, type KeyboardEvent, type TouchEvent } from "react";
import type { Photo } from "@/lib/photos";
import { ArrowIcon, CloseIcon } from "./icons";

export function PhotoGrid({ rows }: { rows: Photo[][] }) {
  const photos = rows.flat();
  const dialog = useRef<HTMLDialogElement>(null);
  const touchX = useRef(0);
  const [current, setCurrent] = useState<number | null>(null);
  const photo = current === null ? null : photos[current];

  const open = (index: number) => {
    setCurrent(index);
    dialog.current?.showModal();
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
      {/* Mỗi hàng chia bề ngang theo đúng tỉ lệ từng ảnh, nên các ảnh cao bằng nhau mà không bị cắt */}
      <div className="grid gap-1 lg:gap-1.5">
        {rows.map((row) => (
          <ul
            key={row[0].src.src}
            className="grid grid-flow-dense grid-cols-2 gap-1 md:flex lg:gap-1.5"
          >
            {row.map((item) => {
              const ratio = item.src.width / item.src.height;
              const share = Math.round(
                (100 * ratio) /
                  row.reduce((sum, { src }) => sum + src.width / src.height, 0),
              );
              return (
                <li
                  key={item.src.src}
                  className={`min-w-0 ${item.lead ? "col-span-2" : ""}`}
                  style={{ flex: `${ratio} 1 0%` }}
                >
                  <button
                    type="button"
                    onClick={() => open(photos.indexOf(item))}
                    aria-label={`Xem ảnh lớn: ${item.alt}`}
                    className="block w-full cursor-zoom-in transition-opacity duration-200 hover:opacity-85 focus-visible:-outline-offset-4"
                  >
                    <Image
                      src={item.src}
                      alt={item.alt}
                      placeholder="blur"
                      sizes={`(width >= 48rem) ${share}vw, ${item.lead ? 100 : 50}vw`}
                      className="w-full"
                    />
                  </button>
                </li>
              );
            })}
          </ul>
        ))}
      </div>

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
              className="absolute inset-x-20 bottom-7 text-center text-sm tabular-nums"
            >
              {current + 1}&nbsp;/&nbsp;{photos.length}
            </p>
          </>
        )}
      </dialog>
    </>
  );
}
