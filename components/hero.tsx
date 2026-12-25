import { getImageProps } from "next/image";
import landscape from "@/public/images/hero/ven-ho-doi-thong.jpg";
import portrait from "@/public/images/hero/ven-ho-doi-thong-doc.jpg";
import { keep } from "@/lib/text";

export function Hero() {
  const common = {
    alt: "Cô dâu và chú rể bên hồ nước và đồi thông Đà Lạt",
    sizes: "100vw",
  };
  const { srcSet: wideSet } = getImageProps({ ...common, src: landscape }).props;
  const { alt, ...tall } = getImageProps({
    ...common,
    src: portrait,
    loading: "eager",
    fetchPriority: "high",
  }).props;

  return (
    <section
      id="top"
      className="flex h-[calc(100svh-var(--header-h))] min-h-[34rem] scroll-mt-(--header-h) flex-col"
    >
      <picture className="relative min-h-0 grow">
        <source media="(width >= 48rem)" srcSet={wideSet} sizes="100vw" />
        <img
          {...tall}
          alt={alt}
          className="absolute inset-0 size-full object-cover object-[50%_52%] md:object-[50%_38%]"
        />
      </picture>

      <div className="wrap grid gap-x-[5vw] gap-y-4 pt-5 pb-6 md:grid-cols-[auto_1fr] md:items-end md:pt-7 md:pb-9">
        <h1 className="text-[clamp(2.75rem,14.5vw,4.5rem)] leading-[1.08] md:text-[6.6vw]">
          <span className="block whitespace-nowrap md:inline">Mây Studio</span>{" "}
          <span className="block whitespace-nowrap md:block lg:inline">Đà Lạt</span>
        </h1>
        <div className="md:justify-self-end md:pb-[0.8vw]">
          <p className="max-w-[25rem]">
            {keep("Chụp ảnh cưới studio và ngoại cảnh, kèm váy cưới, áo dài và makeup cô dâu.")}
          </p>
          <div className="mt-4 flex items-center gap-6">
            <a href="#dat-lich" className="btn btn-ink">
              Đặt lịch tư vấn
            </a>
            <a href="#album" className="text-link">
              Xem album
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
