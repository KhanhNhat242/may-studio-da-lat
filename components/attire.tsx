import Image from "next/image";
import offShoulder from "@/public/images/dresses/vay-tre-vai.jpg";
import strapless from "@/public/images/dresses/vay-cup-nguc-xoe.jpg";
import slim from "@/public/images/dresses/vay-suong.jpg";
import mermaid from "@/public/images/dresses/vay-duoi-ca.jpg";
import { site } from "@/lib/site";
import { keep } from "@/lib/text";
import { ConsultLink } from "./consult-link";
import { Tabs } from "./tabs";

const SERVICE = "Thuê váy cưới, áo dài";

const dresses = [
  {
    name: "Váy trễ vai đính kết",
    src: offShoulder,
    alt: "Cô dâu mặc váy cưới trễ vai đính kết, chân váy xếp tầng",
    position: "30% 60%",
  },
  {
    name: "Váy cúp ngực xòe",
    src: strapless,
    alt: "Cô dâu mặc váy cưới satin cúp ngực, chân váy xòe thêu hoa",
    position: "60% 85%",
  },
  {
    name: "Váy suông cúp ngực",
    src: slim,
    alt: "Cô dâu mặc váy cưới dáng suông, tay cầm hoa",
    position: "80% 75%",
  },
  {
    name: "Váy đuôi cá",
    src: mermaid,
    alt: "Cô dâu mặc váy cưới đuôi cá bên xe cổ",
    position: "40% 60%",
  },
];

export function Attire() {
  return (
    <section id="trang-phuc" className="section bg-backdrop">
      <div className="wrap lg:grid lg:grid-cols-[4fr_8fr] lg:gap-x-[4vw]">
        <Tabs
          headerClassName="flex flex-col gap-4 self-start lg:sticky lg:top-[calc(var(--header-h)+3rem)] lg:gap-8"
          panelClassName="mt-8 lg:col-start-2 lg:row-start-1 lg:mt-0"
          title={<h2 className="section-title">{keep("Váy cưới và áo dài")}</h2>}
          label="Lọc theo loại trang phục"
          tabs={[
            { label: "Váy cưới", content: <Dresses /> },
            { label: "Áo dài", content: <AoDai /> },
          ]}
        />
      </div>
    </section>
  );
}

function Dresses() {
  return (
    <>
      <ul className="grid grid-cols-2 gap-x-3 gap-y-7 lg:gap-x-6 lg:gap-y-12">
        {dresses.map((item) => (
          <li key={item.name}>
            <div className="relative aspect-[3/4] overflow-hidden">
              <Image
                src={item.src}
                alt={item.alt}
                fill
                placeholder="blur"
                sizes="(width >= 64rem) 30vw, 50vw"
                className="object-cover"
                style={{ objectPosition: item.position }}
              />
            </div>
            <div className="mt-3 xl:flex xl:items-baseline xl:justify-between xl:gap-4">
              <h3 className="font-sans font-medium">{keep(item.name)}</h3>
              <ConsultLink
                service={SERVICE}
                note={item.name}
                label={`Tư vấn mẫu này: ${item.name}`}
                className="text-link"
              >
                Tư vấn mẫu này
              </ConsultLink>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 max-w-[38rem] lg:mt-12">
        {keep(
          "Đây là trang phục trong ảnh cưới của studio. Hãy nhắn trước để hỏi mẫu cho thuê và hẹn lịch thử.",
        )}
      </p>
    </>
  );
}

// Bộ ảnh khách gửi chưa có áo dài. Có ảnh thì trình bày như Dresses.
function AoDai() {
  return (
    <div className="max-w-[40rem]">
      <p className="font-serif text-[clamp(1.75rem,1.3rem+1.8vw,2.75rem)] leading-[1.25] text-balance">
        {keep("Ảnh áo dài cưới đang được studio cập nhật")}
      </p>
      <p className="mt-5">
        {keep(
          "Mây Studio có tư vấn và cho thuê áo dài cưới. Hãy nhắn studio để xem các mẫu hiện có và chọn theo vóc dáng.",
        )}
      </p>
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
        <ConsultLink service={SERVICE} note="Áo dài cưới" className="btn btn-ink">
          Tư vấn áo dài
        </ConsultLink>
        <a
          href={site.zaloHref}
          target="_blank"
          rel="noopener noreferrer"
          className="text-link"
        >
          Nhắn qua Zalo
        </a>
      </div>
    </div>
  );
}
