import Image from "next/image";
import outdoor from "@/public/images/services/chup-anh-cuoi.jpg";
import concept from "@/public/images/services/album-concept.jpg";
import dress from "@/public/images/services/vay-cuoi.jpg";
import makeup from "@/public/images/makeup/can-canh-co-dau.jpg";
import couple from "@/public/images/services/goi-chup.jpg";
import { keep } from "@/lib/text";
import { ConsultLink } from "./consult-link";

const services = [
  {
    title: "Chụp ảnh cưới",
    text: "Trong studio hoặc ngoại cảnh Đà Lạt.",
    href: "#album",
    src: outdoor,
    alt: "Cô dâu và chú rể khoác tay trên đồng cỏ",
  },
  {
    title: "Album theo concept",
    text: "Bối cảnh và trang phục theo cùng một ý tưởng.",
    href: "#album",
    src: concept,
    alt: "Cặp đôi cùng xe mui trần trước căn biệt thự",
  },
  {
    title: "Váy cưới, áo dài",
    text: "Tư vấn và cho thuê theo vóc dáng cô dâu.",
    href: "#trang-phuc",
    src: dress,
    alt: "Cô dâu mặc váy cưới xòe, khăn voan bay trong gió",
  },
  {
    title: "Makeup cô dâu",
    text: "Trang điểm hợp với trang phục và concept.",
    href: "#makeup",
    src: makeup,
    alt: "Cô dâu trang điểm nhẹ, đội vương miện và cầm hoa lan",
  },
  {
    title: "Gói chụp, combo",
    text: "Liên hệ tư vấn để chọn gói phù hợp.",
    href: null,
    src: couple,
    alt: "Cặp đôi cười, cầm lời thề giữa rừng thông",
  },
];

const row =
  "group block py-3 lg:py-4 focus-visible:-outline-offset-2";

/** Mục lục dịch vụ. Trên PC, rê chuột hoặc tab tới dịch vụ nào thì ảnh bên phải đổi theo (CSS ở globals). */
export function Services() {
  return (
    <section
      id="dich-vu"
      className="services grid bg-white md:grid-cols-[7fr_5fr] lg:min-h-[min(100svh,64rem)]"
    >
      <div className="services-photos relative aspect-[4/5] overflow-hidden md:order-last md:aspect-auto">
        {services.map((item) => (
          <Image
            key={item.title}
            src={item.src}
            alt={item.alt}
            fill
            placeholder="blur"
            sizes="(width >= 48rem) 42vw, 100vw"
            className="object-cover object-[50%_70%]"
          />
        ))}
      </div>
      <div className="flex flex-col justify-center px-(--gutter) py-14 lg:py-24">
        <h2 className="font-sans text-lg font-medium">{keep("Dịch vụ của studio")}</h2>
        <ul className="mt-4 lg:mt-6">
          {services.map((item) => {
            const body = (
              <>
                <span className="block font-serif text-[clamp(2rem,1.2rem+3vw,3.75rem)] leading-[1.15] underline decoration-transparent decoration-1 underline-offset-[0.18em] transition-colors duration-200 group-hover:decoration-ink">
                  {keep(item.title)}
                </span>
                <span className="mt-1 block text-graphite">{keep(item.text)}</span>
              </>
            );
            return (
              <li key={item.title}>
                {item.href ? (
                  <a href={item.href} className={row}>
                    {body}
                  </a>
                ) : (
                  <ConsultLink service="Gói chụp, combo cưới" className={row}>
                    {body}
                  </ConsultLink>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
