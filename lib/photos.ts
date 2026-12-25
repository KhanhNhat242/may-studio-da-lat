import type { StaticImageData } from "next/image";
import hoangHon from "@/public/images/album/ngoai-canh-hoang-hon.jpg";
import dongCo from "@/public/images/album/ngoai-canh-dong-co.jpg";
import honTay from "@/public/images/album/ngoai-canh-hon-tay.jpg";
import doiNui from "@/public/images/album/ngoai-canh-binh-minh-doi.jpg";
import xeCo from "@/public/images/album/ngoai-canh-xe-co.jpg";
import khanBay from "@/public/images/album/ngoai-canh-khan-bay.jpg";
import bietThu from "@/public/images/album/ngoai-canh-biet-thu.jpg";
import daoDoi from "@/public/images/album/ngoai-canh-dao-doi.jpg";
import dongCoRong from "@/public/images/bands/dong-co-may-troi.jpg";
import rungThong from "@/public/images/bands/hon-tay-rung-thong.jpg";
import khanVoan from "@/public/images/album/studio-khan-voan.jpg";
import hoaKho from "@/public/images/album/studio-hoa-kho.jpg";
import nenDen from "@/public/images/album/studio-nen-den.jpg";
import quayLung from "@/public/images/album/studio-quay-lung.jpg";
import duoiKhan from "@/public/images/album/studio-duoi-khan.jpg";
import vomTrang from "@/public/images/album/studio-vom-trang.jpg";
import namTay from "@/public/images/album/studio-nam-tay.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Chiếm cả bề ngang trên điện thoại */
  lead?: boolean;
};

// Mỗi mảng con là một hàng trên PC. Trên điện thoại ảnh xếp 2 cột,
// nên số ảnh không có lead trong mỗi hàng phải chẵn.
export const outdoorPhotos: Photo[][] = [
  [
    { src: dongCoRong, alt: "Cặp đôi nắm tay giữa đồng cỏ rộng", lead: true },
    { src: hoangHon, alt: "Cặp đôi dưới khăn voan lúc hoàng hôn" },
    { src: honTay, alt: "Chú rể hôn tay cô dâu trên bãi cỏ" },
  ],
  [
    { src: dongCo, alt: "Cặp đôi hôn nhau trên đồng cỏ cạnh đồi thông" },
    { src: doiNui, alt: "Cặp đôi tựa vào nhau trên đồi, phía sau là núi" },
    { src: xeCo, alt: "Cặp đôi bên chiếc xe mui trần màu hồng nhạt" },
    { src: bietThu, alt: "Cô dâu ngồi trước xe cổ và căn biệt thự" },
  ],
  [
    { src: khanBay, alt: "Tà váy cô dâu bay trong gió trên đồi cỏ" },
    { src: rungThong, alt: "Chú rể cúi hôn tay cô dâu trước rừng thông", lead: true },
    { src: daoDoi, alt: "Cặp đôi nắm tay đi trên đồi, trước mặt là núi" },
  ],
];

export const studioPhotos: Photo[][] = [
  [
    { src: khanVoan, alt: "Cặp đôi dưới khăn voan giữa hoa khô", lead: true },
    { src: duoiKhan, alt: "Chú rể chạm nhẹ gương mặt cô dâu dưới khăn voan" },
    { src: hoaKho, alt: "Cặp đôi đứng sau hoa khô trên nền trắng" },
  ],
  [
    { src: nenDen, alt: "Cặp đôi mặc đồ trắng trên nền đen" },
    { src: quayLung, alt: "Chú rể hôn trán cô dâu trên nền đen" },
    { src: namTay, alt: "Chú rể hôn tay cô dâu cầm hoa lan vàng" },
    { src: vomTrang, alt: "Cặp đôi trước khung vòm trắng trong studio" },
  ],
];
