import Image from "next/image";
import closeUp from "@/public/images/makeup/co-dau-studio.jpg";
import outdoor from "@/public/images/makeup/co-dau-ngoai-canh.jpg";
import { keep } from "@/lib/text";
import { ConsultLink } from "./consult-link";

/** Tiêu đề hai dòng so le, ảnh nhỏ và mô tả ở đáy trái, chân dung lớn tràn sát mép phải. */
export function Makeup() {
  return (
    <section
      id="makeup"
      className="section grid gap-y-8 md:grid-cols-[57fr_43fr] md:grid-rows-[auto_1fr]"
    >
      <h2 className="px-(--gutter) text-[19vw] leading-none md:pr-[3vw] md:text-[8.4vw]">
        <span className="block whitespace-nowrap">Makeup</span>
        <span className="mt-[0.12em] block text-right whitespace-nowrap">cô dâu</span>
      </h2>
      <div className="relative ml-(--gutter) aspect-[4/5] overflow-hidden md:col-start-2 md:row-span-2 md:row-start-1 md:ml-0 md:aspect-[1/1.36]">
        <Image
          src={closeUp}
          alt="Cận cảnh gương mặt cô dâu trang điểm nhẹ trong studio"
          fill
          placeholder="blur"
          sizes="(width >= 48rem) 43vw, 95vw"
          className="object-cover object-[80%_20%]"
        />
      </div>
      <div className="grid grid-cols-[2fr_3fr] items-end gap-5 px-(--gutter) md:col-start-1 md:grid-cols-[20vw_1fr] md:gap-[3vw] md:pr-[3vw]">
        <div className="relative aspect-square overflow-hidden">
          <Image
            src={outdoor}
            alt="Cô dâu trang điểm nhẹ, cầm hoa trên đồi lúc chiều muộn"
            fill
            placeholder="blur"
            sizes="(width >= 48rem) 40vw, 72vw"
            className="origin-[62%_38%] scale-[1.9] object-cover object-[50%_20%]"
          />
        </div>
        <div className="-mb-2.5">
          <p className="max-w-[24rem] text-graphite lg:text-lg">
            {keep("Kiểu trang điểm chọn theo gương mặt, váy cưới và ánh sáng của buổi chụp.")}
          </p>
          <ConsultLink service="Makeup cô dâu" className="text-link">
            Tư vấn makeup
          </ConsultLink>
        </div>
      </div>
    </section>
  );
}
