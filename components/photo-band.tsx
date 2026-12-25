import Image, { type StaticImageData } from "next/image";

/** Một ảnh ngoại cảnh tràn hết chiều ngang, không chữ. */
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
    <div className="relative aspect-[3/2] max-h-[92svh] w-full overflow-hidden">
      <Image
        src={src}
        alt={alt}
        fill
        placeholder="blur"
        sizes="100vw"
        className="object-cover"
        style={{ objectPosition: position }}
      />
    </div>
  );
}
