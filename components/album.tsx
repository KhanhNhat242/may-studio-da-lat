import type { ReactNode } from "react";
import { aoDaiPhotos, dressPhotos, outdoorPhotos, studioPhotos } from "@/lib/photos";
import { keep } from "@/lib/text";
import { ConsultLink } from "./consult-link";
import { PhotoGrid } from "./photo-grid";
import { Tabs } from "./tabs";

const ATTIRE = "Thuê váy cưới, áo dài";

/** Album ảnh cưới và bộ sưu tập trang phục, lọc bằng 4 tab. */
export function Album() {
  return (
    <section id="album" className="section">
      {/* Đích của link "Váy & Áo dài", mở thẳng tab Váy cưới */}
      <div id="trang-phuc" className="-mt-(--section-y) mb-(--section-y)" />
      <Tabs
        titleClassName="wrap text-center"
        barClassName="wrap flex justify-center pt-2 pb-3 md:pt-3 md:pb-4"
        title={<h2 className="section-title whitespace-nowrap">Album cưới</h2>}
        label="Lọc album theo phân loại"
        hashes={{ "#album": 0, "#trang-phuc": 2 }}
        tabs={[
          {
            label: "Ngoại cảnh",
            content: (
              <>
                <PhotoGrid bands={outdoorPhotos} />
              </>
            ),
          },
          {
            label: "Studio",
            content: (
              <>
                <PhotoGrid bands={studioPhotos} />
              </>
            ),
          },
          {
            label: "Váy cưới",
            content: (
              <>
                <PhotoGrid bands={dressPhotos} service={ATTIRE} />
              </>
            ),
          },
          {
            label: "Áo dài",
            content: (
              <>
                <PhotoGrid bands={aoDaiPhotos} />
              </>
            ),
          },
        ]}
      />
    </section>
  );
}

function Foot({ text, children }: { text: string; children: ReactNode }) {
  return (
    <div className="wrap mt-6 flex flex-col gap-x-10 gap-y-1 md:flex-row md:items-center md:justify-between lg:mt-9">
      <p className="max-w-[40rem]">{keep(text)}</p>
      {children}
    </div>
  );
}
