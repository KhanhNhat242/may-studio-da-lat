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
import benHoaKho from "@/public/images/album/studio-ben-hoa-kho.jpg";
import duoiKhan from "@/public/images/album/studio-duoi-khan.jpg";
import vomTrang from "@/public/images/album/studio-vom-trang.jpg";
import namTay from "@/public/images/album/studio-nam-tay.jpg";

import treVaiToanThan from "@/public/images/dresses/vay-tre-vai-toan-than.jpg";
import cupNgucToanThan from "@/public/images/dresses/vay-cup-nguc-toan-than.jpg";
import duoiCaToanThan from "@/public/images/dresses/vay-duoi-ca-toan-than.jpg";
import khanVoanBay from "@/public/images/services/vay-cuoi.jpg";
import treVai from "@/public/images/dresses/vay-tre-vai.jpg";
import cupNgucXoe from "@/public/images/dresses/vay-cup-nguc-xoe.jpg";
import vaySuong from "@/public/images/dresses/vay-suong.jpg";
import duoiCa from "@/public/images/dresses/vay-duoi-ca.jpg";
import aoDaiPhuDau from "@/public/images/ao-dai/833852895_1088509290736748_7886241742116149007_n.jpg";
import aoDaiHonTay from "@/public/images/ao-dai/840070687_1088509364070074_2980755826049015021_n.jpg";
import aoDaiThiTham from "@/public/images/ao-dai/839651481_1088509460736731_5364852935095704922_n.jpg";
import aoDaiCoDau from "@/public/images/ao-dai/838639067_1088509090736768_4763898554694436515_n.jpg";
import aoDaiTraoNhan from "@/public/images/ao-dai/840621907_1088509200736757_4212999789862284255_n.jpg";
import aoDaiVayGoi from "@/public/images/ao-dai/834722178_1088509127403431_8026367259803301041_n.jpg";
import aoDaiMe from "@/public/images/ao-dai/841084904_1088509170736760_7284622562648390321_n.jpg";
import rungThongRong from "@/public/images/album/ngoai-canh-rung-thong.jpg";
import khanBayDongCo from "@/public/images/album/ngoai-canh-dong-co-khan-bay.jpg";
import duoiThong from "@/public/images/album/ngoai-canh-duoi-thong.jpg";
import chamMaDoi from "@/public/images/album/ngoai-canh-cham-ma.jpg";
import vayTay from "@/public/images/album/studio-vay-tay.jpg";
import cungLy from "@/public/images/album/studio-cung-ly.jpg";
import hoaVang from "@/public/images/album/studio-hoa-vang.jpg";
import chamMa from "@/public/images/album/studio-cham-ma.jpg";
import chao from "@/public/images/album/studio-chao.jpg";
import vestDen from "@/public/images/album/studio-vest-den.jpg";
import khoeNhan from "@/public/images/album/studio-khoe-nhan.jpg";
import duoiCaKhanVoan from "@/public/images/dresses/vay-duoi-ca-khan-voan.jpg";
import duoiCaTrongXe from "@/public/images/dresses/vay-duoi-ca-trong-xe.jpg";
import xoeDongCo from "@/public/images/dresses/vay-xoe-dong-co.jpg";
import xoeKhanBay from "@/public/images/dresses/vay-xoe-khan-bay.jpg";
import cupNgucStudio from "@/public/images/dresses/vay-cup-nguc-studio.jpg";
import xoeNang from "@/public/images/dresses/vay-xoe-nang.jpg";

export type Photo = {
  src: StaticImageData;
  alt: string;
  /** Tâm khuôn mặt (hoặc chủ thể) trong ảnh gốc, từ 0 đến 1. Ô ảnh cắt quanh điểm này */
  focus: [number, number];
  /** Như focus nhưng cho dải dọc trên điện thoại, khi ô ở đó cần căn khác */
  focusTall?: [number, number];
  /** Phóng thêm khi người trong ảnh quá nhỏ */
  zoom?: number;
  zoomTall?: number;
  /** Tên mẫu trang phục. Có tên thì ảnh lớn có link tư vấn mẫu đó */
  name?: string;
};

// Mỗi mảng con là một dải đúng 7 ảnh, theo thứ tự ô trong lib/mosaic.ts:
// 1 lớn trên trái, 2 nhỏ dưới trái, 3 hình thoi giữa, 4 dưới giữa, 5 trên giữa, 6 lớn dưới phải, 7 nhỏ trên phải.
export const outdoorPhotos: Photo[][] = [
  [
    {
      src: rungThong,
      alt: "Chú rể cúi hôn tay cô dâu trước rừng thông",
      focus: [0.5, 0.27],
    },
    {
      src: doiNui,
      alt: "Cặp đôi tựa vào nhau trên đồi, phía sau là núi",
      focus: [0.54, 0.29],
      zoom: 1.3,
    },
    {
      src: hoangHon,
      alt: "Cặp đôi dưới khăn voan lúc hoàng hôn",
      focus: [0.5, 0.33],
    },
    {
      src: daoDoi,
      alt: "Cặp đôi nắm tay đi trên đồi, trước mặt là núi",
      focus: [0.6, 0.52],
      focusTall: [0.6, 0.56],
      zoom: 1.3,
    },
    {
      src: dongCo,
      alt: "Cặp đôi hôn nhau trên đồng cỏ cạnh đồi thông",
      focus: [0.5, 0.45],
      zoom: 1.2,
    },
    {
      src: dongCoRong,
      alt: "Cặp đôi nắm tay giữa đồng cỏ rộng",
      focus: [0.5, 0.57],
      zoom: 1.6,
    },
    {
      src: khanBay,
      alt: "Tà váy cô dâu bay trong gió trên đồi cỏ",
      focus: [0.65, 0.33],
    },
  ],
  [
    {
      src: rungThongRong,
      alt: "Cặp đôi đứng cách nhau trước rừng thông",
      focus: [0.5, 0.52],
      zoom: 1.5,
    },
    {
      src: duoiThong,
      alt: "Cặp đôi giơ tay cười dưới hàng thông",
      focus: [0.6, 0.52],
      zoom: 1.4,
    },
    {
      src: honTay,
      alt: "Chú rể hôn tay cô dâu trên bãi cỏ",
      focus: [0.54, 0.28],
    },
    {
      src: chamMaDoi,
      alt: "Chú rể chạm má cô dâu trước đồi thông",
      focus: [0.48, 0.24],
      focusTall: [0.48, 0.36],
    },
    {
      src: khanBayDongCo,
      alt: "Cặp đôi trên đồng cỏ, khăn voan bay trong gió",
      focus: [0.6, 0.47],
      zoom: 1.2,
    },
    {
      src: xeCo,
      alt: "Cặp đôi bên chiếc xe mui trần màu hồng nhạt",
      focus: [0.5, 0.25],
    },
    {
      src: bietThu,
      alt: "Cô dâu ngồi trước xe cổ và căn biệt thự",
      focus: [0.5, 0.58],
    },
  ],
];

export const studioPhotos: Photo[][] = [
  [
    {
      src: duoiKhan,
      alt: "Chú rể chạm nhẹ gương mặt cô dâu dưới khăn voan",
      focus: [0.5, 0.34],
    },
    {
      src: nenDen,
      alt: "Cặp đôi mặc đồ trắng trên nền đen",
      focus: [0.37, 0.32],
      zoom: 1.3,
    },
    {
      src: namTay,
      alt: "Chú rể hôn tay cô dâu cầm hoa lan vàng",
      focus: [0.49, 0.2],
    },
    {
      src: khanVoan,
      alt: "Cặp đôi dưới khăn voan giữa hoa khô",
      focus: [0.5, 0.27],
      focusTall: [0.5, 0.37],
    },
    {
      src: vomTrang,
      alt: "Cặp đôi trước khung vòm trắng trong studio",
      focus: [0.4, 0.42],
      zoomTall: 1.3,
    },
    {
      src: cungLy,
      alt: "Cặp đôi cười đùa trên nền đen",
      focus: [0.5, 0.28],
    },
    {
      src: vestDen,
      alt: "Chú rể vest đen đứng cạnh cô dâu váy trễ vai",
      focus: [0.5, 0.2],
    },
  ],
  [
    {
      src: vayTay,
      alt: "Cặp đôi cười và giơ tay trên nền đen",
      focus: [0.54, 0.33],
    },
    {
      src: benHoaKho,
      alt: "Cặp đôi đứng sát nhau bên hoa khô trên nền trắng",
      focus: [0.5, 0.33],
      zoom: 1.2,
    },
    {
      src: chao,
      alt: "Chú rể vẫy tay chào bên cô dâu cầm hoa",
      focus: [0.49, 0.21],
    },
    {
      src: hoaVang,
      alt: "Cô dâu cầm hoa lan vàng đứng cạnh chú rể",
      focus: [0.46, 0.26],
      focusTall: [0.46, 0.38],
    },
    {
      src: chamMa,
      alt: "Cô dâu và chú rể nhìn nhau bên hoa khô",
      focus: [0.47, 0.35],
      zoomTall: 1.5,
    },
    {
      src: hoaKho,
      alt: "Cặp đôi đứng sau hoa khô trên nền trắng",
      focus: [0.55, 0.23],
    },
    {
      src: khoeNhan,
      alt: "Cặp đôi giơ tay khoe nhẫn trên nền đen",
      focus: [0.52, 0.17],
    },
  ],
];

export const dressPhotos: Photo[][] = [
  [
    {
      src: cupNgucXoe,
      alt: "Cô dâu mặc váy cưới satin cúp ngực, chân váy xòe thêu hoa",
      focus: [0.45, 0.36],
      focusTall: [0.45, 0.28],
      name: "Váy cúp ngực xòe",
    },
    {
      src: xoeDongCo,
      alt: "Cô dâu váy cúp ngực xòe cầm hoa trên đồng cỏ",
      focus: [0.5, 0.43],
      zoom: 1.2,
    },
    {
      src: treVai,
      alt: "Cô dâu mặc váy cưới trễ vai đính kết, chân váy xếp tầng",
      focus: [0.5, 0.2],
      name: "Váy trễ vai đính kết",
    },
    {
      src: vaySuong,
      alt: "Cô dâu mặc váy cưới dáng suông, tay cầm hoa",
      focus: [0.5, 0.3],
      focusTall: [0.5, 0.42],
      name: "Váy suông cúp ngực",
    },
    {
      src: khanVoanBay,
      alt: "Cô dâu mặc váy cưới xòe, khăn voan bay trong gió",
      focus: [0.4, 0.56],
    },
    {
      src: duoiCa,
      alt: "Cô dâu mặc váy cưới đuôi cá bên xe cổ",
      focus: [0.53, 0.28],
      name: "Váy đuôi cá",
    },
    {
      src: duoiCaKhanVoan,
      alt: "Cô dâu váy cưới ôm dáng, khăn voan dài trên đồi",
      focus: [0.56, 0.25],
    },
  ],
  [
    {
      src: cupNgucStudio,
      alt: "Cô dâu váy cúp ngực đính kết trên nền trắng",
      focus: [0.47, 0.32],
    },
    {
      src: xoeNang,
      alt: "Cô dâu váy xòe và chú rể trên đồng cỏ nắng",
      focus: [0.6, 0.48],
      zoom: 1.3,
    },
    {
      src: treVaiToanThan,
      alt: "Cô dâu mặc váy trễ vai xếp tầng và chú rể trong studio",
      focus: [0.5, 0.24],
    },
    {
      src: cupNgucToanThan,
      alt: "Cô dâu mặc váy cúp ngực xòe đứng cạnh chú rể",
      focus: [0.4, 0.33],
      focusTall: [0.4, 0.45],
    },
    {
      src: xoeKhanBay,
      alt: "Cô dâu váy xòe tung khăn voan dưới nắng",
      focus: [0.4, 0.54],
    },
    {
      src: duoiCaTrongXe,
      alt: "Cô dâu váy cúp ngực ngồi trong xe cổ",
      focus: [0.68, 0.34],
    },
    {
      src: duoiCaToanThan,
      alt: "Cô dâu mặc váy đuôi cá đứng trước xe cổ",
      focus: [0.44, 0.45],
    },
  ],
];

// Thư mục ao-dai còn các ảnh lộ tên cặp đôi hoặc ngày cưới trên phông, không dùng những ảnh đó.
export const aoDaiPhotos: Photo[][] = [
  [
    {
      src: aoDaiMe,
      alt: "Cô dâu và chú rể áo dài đỏ hôn má mẹ",
      focus: [0.47, 0.2],
    },
    {
      src: aoDaiTraoNhan,
      alt: "Cận cảnh trao nhẫn, tay áo dài đỏ đính kết",
      focus: [0.5, 0.5],
    },
    {
      src: aoDaiPhuDau,
      alt: "Cô dâu áo dài đỏ cùng dàn phù dâu áo dài hồng",
      focus: [0.53, 0.32],
    },
    {
      src: aoDaiThiTham,
      alt: "Cô dâu và chú rể áo dài đỏ đứng sát bên nhau",
      focus: [0.5, 0.21],
      focusTall: [0.5, 0.32],
    },
    {
      src: aoDaiVayGoi,
      alt: "Các phù dâu áo dài hồng chụp ảnh cho cô dâu",
      focus: [0.52, 0.32],
      zoom: 1.4,
    },
    {
      src: aoDaiHonTay,
      alt: "Chú rể áo dài đỏ hôn tay cô dâu đội mấn",
      focus: [0.5, 0.22],
    },
    {
      src: aoDaiCoDau,
      alt: "Cô dâu mặc áo dài đỏ, đội mấn, nhìn nghiêng",
      focus: [0.43, 0.36],
      focusTall: [0.43, 0.25],
    },
  ],
];
