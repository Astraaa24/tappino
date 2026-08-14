import { Hero } from "@/components/sections/Hero";
import { MenuSection } from "@/components/sections/MenuSection";
import { About } from "@/components/sections/About";
import { SipChillRepeat } from "@/components/sections/SipChillRepeat";
import { MoodSection } from "@/components/sections/MoodSection";
import { Gallery } from "@/components/sections/Gallery";
import { SocialGallery } from "@/components/sections/SocialGallery";
import { FindUs } from "@/components/sections/FindUs";
import { Footer } from "@/components/layout/Footer";

export default function Home() {
  return (
    <>
      <Hero />
      <MenuSection />
      <About />
      <SipChillRepeat />
      <MoodSection />
      <Gallery />
      <SocialGallery />
      <FindUs />
      <Footer />
    </>
  );
}
