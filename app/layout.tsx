import type { Metadata, Viewport } from "next";
import { Be_Vietnam_Pro, Noto_Serif_Display } from "next/font/google";
import "./globals.css";

const beVietnam = Be_Vietnam_Pro({
  variable: "--font-be-vietnam",
  subsets: ["latin", "vietnamese"],
  weight: ["400", "500", "600"],
});

const display = Noto_Serif_Display({
  variable: "--font-display",
  subsets: ["latin", "vietnamese"],
  axes: ["wdth"],
});

export const metadata: Metadata = {
  title: "Mây Studio - Đà Lạt | Chụp ảnh cưới studio và ngoại cảnh",
  description:
    "Mây Studio - Đà Lạt chụp ảnh cưới trong studio và ngoại cảnh, cho thuê váy cưới, áo dài và makeup cô dâu. Đặt lịch tư vấn cùng studio.",
  // Bản demo chưa được khách duyệt, không cho công cụ tìm kiếm lập chỉ mục
  robots: { index: false, follow: false },
};

export const viewport: Viewport = { themeColor: "#ffffff" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="vi"
      data-scroll-behavior="smooth"
      className={`${beVietnam.variable} ${display.variable} antialiased`}
    >
      <body className="font-sans">{children}</body>
    </html>
  );
}
