import Image from "next/image";
import logo from "@/public/images/logo-dark.png";
import { navItems, site } from "@/lib/site";
import { MobileMenu } from "./mobile-menu";

export function Header() {
  return (
    <header className="sticky top-0 z-40 h-(--header-h) bg-white">
      <div className="wrap flex h-full items-center justify-between gap-4 lg:grid lg:grid-cols-[1fr_auto_1fr]">
        <a href="#top" className="justify-self-start">
          <Image
            src={logo}
            alt={site.name}
            sizes="160px"
            loading="eager"
            className="h-12 w-auto lg:h-14"
          />
        </a>
        <nav aria-label="Menu chính" className="hidden lg:block">
          <ul className="flex gap-7 xl:gap-10">
            {navItems.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="flex min-h-11 items-center whitespace-nowrap text-[0.9375rem] font-medium underline decoration-transparent decoration-1 underline-offset-8 transition-colors hover:decoration-ink"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-1 justify-self-end">
          <a
            href="#dat-lich"
            className="btn btn-ink min-h-11 px-4 py-2 text-[0.9375rem] lg:px-6"
          >
            Đặt lịch<span className="hidden sm:inline">&nbsp;tư vấn</span>
          </a>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
