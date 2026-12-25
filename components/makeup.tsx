import Image from "next/image";
import portrait from "@/public/images/makeup/co-dau-ngoai-canh.jpg";
import closeUp from "@/public/images/makeup/co-dau-studio.jpg";
import { keep } from "@/lib/text";
import { ConsultLink } from "./consult-link";

export function Makeup() {
  return (
    <section
      id="makeup"
      className="grid md:grid-cols-2 lg:grid-cols-[7fr_5fr]"
    >
      {/* Ảnh tràn sát mép trái, cao bằng section */}
      <div className="relative aspect-[4/5] overflow-hidden md:aspect-auto md:min-h-[44rem] lg:min-h-[56rem]">
        <Image
          src={portrait}
          alt="Cô dâu trang điểm nhẹ, cầm hoa trên đồi lúc chiều muộn"
          fill
          placeholder="blur"
          sizes="(width >= 64rem) 58vw, (width >= 48rem) 50vw, 100vw"
          className="object-cover object-[50%_40%]"
        />
      </div>
      <div className="flex flex-col justify-between gap-12 px-(--gutter) py-14 md:pl-[5vw] lg:py-20">
        <div>
          <h2 className="section-title">Makeup cô&nbsp;dâu</h2>
          <p className="lead mt-5 max-w-[30rem]">
            {keep(
              "Kiểu trang điểm được chọn theo gương mặt, váy cưới và ánh sáng của buổi chụp, trong studio hay ngoài trời.",
            )}
          </p>
          <ConsultLink service="Makeup cô dâu" className="text-link mt-3">
            Tư vấn makeup
          </ConsultLink>
        </div>
        <Image
          src={closeUp}
          alt="Cận cảnh gương mặt cô dâu trong studio"
          placeholder="blur"
          sizes="(width >= 48rem) 30vw, 100vw"
          className="aspect-square w-full self-end object-cover object-top md:aspect-auto md:w-4/5 lg:w-3/4"
        />
      </div>
    </section>
  );
}
