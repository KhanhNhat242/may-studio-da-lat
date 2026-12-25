import { outdoorPhotos, studioPhotos } from "@/lib/photos";
import { PhotoGrid } from "./photo-grid";
import { Tabs } from "./tabs";

export function Album() {
  return (
    <section id="album" className="pt-20 lg:pt-32">
      <Tabs
        headerClassName="wrap flex flex-col gap-4 md:flex-row md:items-baseline md:justify-between"
        title={<h2 className="section-title">Album cưới</h2>}
        label="Lọc album theo bối cảnh"
        tabs={[
          {
            label: "Ngoại cảnh Đà Lạt",
            content: <PhotoGrid rows={outdoorPhotos} />,
          },
          { label: "Studio", content: <PhotoGrid rows={studioPhotos} /> },
        ]}
      />
    </section>
  );
}
