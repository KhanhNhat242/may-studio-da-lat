import Image, { type StaticImageData } from "next/image";

/**
 * Một ảnh ngoại cảnh tràn hết chiều ngang, không chữ. Ảnh đứng yên khi cuộn, khung lướt qua như ô cửa.
 * Dùng clip-path cắt ảnh fixed vì iOS không hỗ trợ background-attachment: fixed.
 */
export function PhotoBand({
  src,
  alt,
  position,
}: {
  src: StaticImageData;
  alt: string;
  position: string;
}) {
  return (
    <div className="relative h-[70svh] w-full [clip-path:inset(0)] md:h-[85svh]">
      <div className="fixed inset-x-0 top-(--header-h) h-[calc(100lvh-var(--header-h))] motion-reduce:absolute motion-reduce:top-0 motion-reduce:h-full">
        <Image
          src={src}
          alt={alt}
          fill
          placeholder="blur"
          fetchPriority="low"
          sizes="max(100vw, 150vh)"
          className="object-cover"
          style={{ objectPosition: position }}
        />
      </div>
    </div>
  );
}
