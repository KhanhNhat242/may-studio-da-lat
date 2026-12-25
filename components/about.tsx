import Image from "next/image";
import lake from "@/public/images/about/ven-ho-doi-thong.jpg";
import shoe from "@/public/images/about/chu-re-cai-giay.jpg";
import veil from "@/public/images/about/khan-voan-doi-thong.jpg";
import logo from "@/public/images/logo-dark.png";
import { keep } from "@/lib/text";
import { ConsultLink } from "./consult-link";
import { BrushIcon, CameraIcon, HangerIcon } from "./icons";

const offers = [
  { icon: CameraIcon, title: "Bối cảnh", text: "Studio và ngoại\u00a0cảnh" },
  { icon: HangerIcon, title: "Trang phục", text: "Chọn theo vóc\u00a0dáng" },
  { icon: BrushIcon, title: "Ekip", text: "Makeup, hướng\u00a0dẫn tạo\u00a0dáng" },
];

export function About() {
  return (
    <section
      id="gioi-thieu"
      className="section wrap grid gap-y-12 lg:grid-cols-[7fr_6fr] xl:grid-cols-[7fr_6fr_auto] lg:items-center lg:gap-x-[4vw]"
    >
      {/* Cụm ảnh chồng lớp, vị trí tính theo % khung nên giữ nguyên bố cục ở mọi cỡ màn hình */}
      <div className="relative aspect-[10/9]">
        <div aria-hidden className="about-dots absolute top-[5%] left-0 h-[30%] w-[22%]" />
        <Image
          src={lake}
          alt="Cô dâu và chú rể bên hồ nước và đồi thông"
          placeholder="blur"
          sizes="(width >= 64rem) 34vw, 62vw"
          className="absolute top-0 left-[12%] w-[68%]"
        />
        <Image
          src={shoe}
          alt="Chú rể cài giày cho cô dâu bên cửa xe cổ"
          placeholder="blur"
          sizes="(width >= 64rem) 21vw, 38vw"
          className="absolute top-[43%] left-0 w-[42%] outline-6 outline-white lg:outline-8"
        />
        <Image
          src={veil}
          alt="Cặp đôi áp trán dưới khăn voan, phía sau là rừng thông"
          placeholder="blur"
          sizes="(width >= 64rem) 20vw, 36vw"
          className="absolute top-[40%] left-[48%] aspect-[4/5] w-[43%] object-cover object-[50%_45%] outline-6 outline-white lg:outline-8"
        />
        <Image
          src={logo}
          alt=""
          sizes="(width >= 64rem) 18vw, 34vw"
          className="absolute top-[79%] left-[4%] w-[36%]"
        />
        <svg
          viewBox="0 0 100 100"
          aria-hidden
          className="absolute top-[10%] right-0 w-[18%]"
        >
          <path id="about-ring" d="M50 11a39 39 0 1 1-.01 0" fill="none" />
          {/* Chỉ vòng chữ xoay, máy ảnh ở giữa đứng yên */}
          <text className="origin-center animate-[spin_16s_linear_infinite] fill-ink text-[12px] font-medium motion-reduce:animate-none">
            <textPath href="#about-ring" textLength="240">
              Mây Studio · Đà Lạt · Ảnh cưới ·{" "}
            </textPath>
          </text>
          <CameraIcon x="33" y="33" width="34" height="34" className="" />
        </svg>
      </div>

      <div>
        <h2 className="mt-2 text-[clamp(1.875rem,8.4vw,2.75rem)] lg:text-[3.2vw] leading-[1.18]">
          {keep("Ảnh cưới Đà Lạt, chụp bởi Mây Studio")}
        </h2>
        <div aria-hidden className="mt-6 w-14 border-t-2" />
        <p className="lead mt-6 max-w-[36rem]">
          {keep(
            "Trước buổi chụp, ekip cùng hai bạn chọn concept và trang phục. Đến ngày chụp, studio lo phần makeup và hướng dẫn tạo dáng, nên hai bạn không cần biết trước phải đứng thế nào.",
          )}
        </p>
        <ConsultLink service="Gói chụp, combo cưới" className="btn btn-line mt-9 lg:mt-11">
          Tư vấn gói chụp
        </ConsultLink>
      </div>

      <p
        aria-hidden
        className="hidden rotate-180 gap-10 font-serif text-2xl whitespace-nowrap text-graphite [writing-mode:vertical-rl] xl:flex"
      >
        <span>Concept</span>
        <span>Trang phục</span>
        <span>Tạo dáng</span>
      </p>
    </section>
  );
}
