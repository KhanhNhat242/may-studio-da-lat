import Image from "next/image";
import logo from "@/public/images/logo-light.png";
import { site } from "@/lib/site";
import { keep } from "@/lib/text";

const links = [
  { label: site.phoneDisplay, href: site.phoneHref },
  { label: "Facebook", href: site.facebookHref },
  { label: "Bản đồ", href: site.mapsHref },
];

export function Footer() {
  return (
    <footer className="bg-ink py-14 text-ivory lg:py-20">
      <div className="wrap flex flex-col gap-7 md:flex-row md:items-end md:justify-between">
        <div className="flex flex-col gap-6">
          <Image
            src={logo}
            alt={site.name}
            sizes="200px"
            className="h-24 w-auto self-start lg:h-32"
          />
          <p className="max-w-[24rem] text-ivory/80">
            {keep("Chụp ảnh cưới studio và ngoại cảnh, váy cưới, áo dài, makeup tại Đà Lạt.")}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 md:flex-col lg:flex-row">
          {links.map((item) => (
            <li key={item.label}>
              <a
                href={item.href}
                {...(item.href.startsWith("http") && {
                  target: "_blank",
                  rel: "noopener noreferrer",
                })}
                className="flex min-h-11 items-center whitespace-nowrap underline decoration-champagne decoration-1 underline-offset-8 transition-colors hover:text-champagne"
              >
                {item.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
