import Image from "next/image";
import veil from "@/public/images/about/khan-voan-doi-thong.jpg";
import shoe from "@/public/images/about/chu-re-cai-giay.jpg";
import { keep } from "@/lib/text";

export function About() {
  return (
    <section
      id="gioi-thieu"
      className="section wrap grid gap-y-10 md:grid-cols-12 md:gap-x-6"
    >
      <h2 className="font-serif text-[clamp(1.875rem,1.3rem+2.3vw,3.5rem)] leading-[1.22] md:col-span-12">
        {keep(
          "Mây Studio chụp ảnh cưới ở Đà Lạt, trong phông nền studio hoặc giữa đồi thông, ven hồ.",
        )}
      </h2>

      <div className="md:col-span-5 lg:mt-10">
        <Image
          src={veil}
          alt="Cặp đôi áp trán dưới khăn voan, phía sau là rừng thông"
          placeholder="blur"
          sizes="(width >= 48rem) 38vw, 100vw"
          className="w-full"
        />
      </div>

      <div className="flex flex-col gap-10 md:col-span-7 md:justify-between lg:col-span-6 lg:col-start-7 lg:mt-10">
        <div className="lead max-w-[38rem] space-y-5">
          <p>
            {keep(
              "Trước buổi chụp, ekip cùng hai bạn chọn concept, rồi chọn váy cưới và áo dài theo vóc dáng.",
            )}
          </p>
          <p>
            {keep(
              "Đến ngày chụp, studio lo phần makeup và hướng\u00a0dẫn tạo\u00a0dáng, nên hai bạn không cần biết trước phải đứng thế nào.",
            )}
          </p>
          <p>
            {keep(
              "Studio có nhiều lựa chọn gói chụp. Hãy kể nhu cầu trước, rồi mới chọn gói.",
            )}
          </p>
        </div>
        <Image
          src={shoe}
          alt="Chú rể cài giày cho cô dâu bên cửa xe cổ"
          placeholder="blur"
          sizes="(width >= 48rem) 54vw, 100vw"
          className="w-full"
        />
      </div>
    </section>
  );
}
