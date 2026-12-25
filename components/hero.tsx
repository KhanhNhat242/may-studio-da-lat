import Image from "next/image";
import foreheads from "@/public/images/hero/tua-tran-doi-thong.jpg";
import playful from "@/public/images/hero/cuoi-tinh-nghich-studio.jpg";
import kiss from "@/public/images/hero/hon-duoi-tan-cay.jpg";
import car from "@/public/images/hero/trong-xe-co.jpg";
import handKiss from "@/public/images/hero/hon-tay-nen-den.jpg";
import embrace from "@/public/images/hero/om-nhau-dong-co.jpg";
import { site } from "@/lib/site";
import { ConsultLink } from "./consult-link";
import { ShimmeringText } from "./shimmering-text";

// x, y là tâm hình thoi, tính theo đường chéo của một hình (--d)
const photos = [
  { src: foreheads, alt: "Cặp đôi tựa trán vào nhau trước đồi thông", x: 0.5, y: 0.5 },
  { src: playful, alt: "Cặp đôi cười tinh nghịch trong studio", x: 1.5, y: 0.5 },
  { src: kiss, alt: "Cặp đôi hôn nhau dưới tán cây", x: 1, y: 1 },
  { src: car, alt: "Cặp đôi trong chiếc xe mui trần cổ", x: 2, y: 1 },
  { src: handKiss, alt: "Chú rể hôn tay cô dâu trên nền đen", x: 0.5, y: 1.5 },
  { src: embrace, alt: "Cặp đôi ôm nhau trên đồng cỏ", x: 1.5, y: 1.5 },
];

export function Hero() {
  return (
    <section
      id="top"
      className="hero relative flex h-(--hero-h) min-h-[35rem] scroll-mt-(--header-h) flex-col justify-between overflow-hidden lg:flex-row lg:items-center"
    >
      <div className="hero-mosaic lg:order-last">
        <ul>
          {photos.map((photo) => (
            <li
              key={photo.src.src}
              className="hero-tile"
              style={{
                left: `calc(var(--d) * ${photo.x})`,
                top: `calc(var(--d) * ${photo.y})`,
              }}
            >
              <Image
                src={photo.src}
                alt={photo.alt}
                loading="eager"
                sizes="(width >= 64rem) 24vw, 50vw"
              />
            </li>
          ))}
        </ul>
        {/* Đường chéo chạy trong khe giữa các hình thoi và vượt ra ngoài mép */}
        <svg viewBox="0 0 250 200" aria-hidden className="hero-lines">
          <path d="M38-12 211 161M162-12 2 148M262-12 48 202M2 52 152 202" />
        </svg>
        <ConsultLink
          service="Gói chụp, combo cưới"
          className="absolute right-0 bottom-0 hidden text-right leading-snug hover:underline lg:block"
        >
          <span className="block font-serif text-[1.75rem]">Gói chụp</span>
          Liên hệ tư vấn
        </ConsultLink>
      </div>

      <div className="wrap relative pb-6 md:pb-12 lg:w-auto lg:pr-0 lg:pb-0">
        <h1 className="text-[clamp(2.75rem,14vw,5rem)] leading-[1.08] lg:text-[5.6vw] 2xl:text-[6.2vw]">
          <ShimmeringText lines={["Mây Studio", "Đà Lạt"]} />
        </h1>
        <p className="mt-3 max-w-[27rem] lg:mt-6 xl:text-lg">
          Chụp ảnh cưới ngoại cảnh, studio ở Đà&nbsp;Lạt, có makeup, váy cưới và áo dài.
        </p>
        <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3 lg:mt-10">
          <a href="#dat-lich" className="btn btn-ink">
            Đặt lịch tư vấn
          </a>
          <a href={site.phoneHref} className="text-link">
            {site.phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}
