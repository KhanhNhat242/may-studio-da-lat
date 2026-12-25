import { About } from "@/components/about";
import { Album } from "@/components/album";
import { Attire } from "@/components/attire";
import { Booking } from "@/components/booking";
import { FloatingContact } from "@/components/floating-contact";
import { Footer } from "@/components/footer";
import { Header } from "@/components/header";
import { Hero } from "@/components/hero";
import { Makeup } from "@/components/makeup";
import { PhotoBand } from "@/components/photo-band";
import { Reviews } from "@/components/reviews";
import { Services } from "@/components/services";
import hill from "@/public/images/bands/khan-voan-tren-doi.jpg";

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Album />
        <Attire />
        <PhotoBand
          src={hill}
          alt="Cặp đôi đứng trên đồi, khăn voan cô dâu bay trong gió"
          position="50% 25%"
        />
        <Makeup />
        <Reviews />
        <Booking />
      </main>
      <Footer />
      <FloatingContact />
    </>
  );
}
