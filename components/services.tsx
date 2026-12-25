import outdoor from "@/public/images/services/chup-anh-cuoi.jpg";
import concept from "@/public/images/services/album-concept.jpg";
import dress from "@/public/images/services/vay-cuoi.jpg";
import makeup from "@/public/images/makeup/can-canh-co-dau.jpg";
import couple from "@/public/images/services/goi-chup.jpg";
import { keep } from "@/lib/text";
import { ServiceCarousel, type Service } from "./service-carousel";

const services: Service[] = [
  {
    title: "Chụp ảnh cưới",
    text: "Trong studio hoặc ngoại cảnh Đà Lạt.",
    link: "Xem album cưới",
    href: "#album",
    src: outdoor,
    alt: "Cô dâu và chú rể khoác tay trên đồng cỏ",
  },
  {
    title: "Album theo concept",
    text: "Bối cảnh và trang phục theo cùng một ý tưởng.",
    link: "Xem album cưới",
    href: "#album",
    src: concept,
    alt: "Cặp đôi cùng xe mui trần trước căn biệt thự",
  },
  {
    title: "Váy cưới, áo dài",
    text: "Tư vấn và cho thuê theo vóc dáng cô dâu.",
    link: "Xem váy và áo dài",
    href: "#trang-phuc",
    src: dress,
    alt: "Cô dâu mặc váy cưới xòe, khăn voan bay trong gió",
  },
  {
    title: "Makeup cô dâu",
    text: "Trang điểm hợp với trang phục và concept.",
    link: "Xem phần makeup",
    href: "#makeup",
    src: makeup,
    alt: "Cô dâu trang điểm nhẹ, đội vương miện và cầm hoa lan",
  },
  {
    title: "Gói chụp, combo",
    text: "Liên hệ tư vấn để chọn gói phù hợp.",
    link: "Liên hệ tư vấn",
    href: "#dat-lich",
    consult: "Gói chụp, combo cưới",
    src: couple,
    alt: "Cặp đôi cười, cầm lời thề giữa rừng thông",
  },
];

/** Tiêu đề và nút ở giữa, bên dưới là băng ảnh cong của 5 dịch vụ. */
export function Services() {
  return (
    <section id="dich-vu" className="section overflow-x-clip pb-0">
      <div className="wrap flex flex-col items-center text-center">
        <h2 className="section-title">{keep("Dịch vụ của studio")}</h2>
      </div>
      <ServiceCarousel items={services} />
    </section>
  );
}
