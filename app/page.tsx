import HeroCarousel from "@/components/HeroCarousel";
import AboutSection from "@/components/AboutSection";
import ContactSection from "@/components/ContactSection";
import DealersSection from "@/components/DealersSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import ProductsSection from "@/components/ProductsSection";
export default function Home() {
  return (
    <main>
      <HeroCarousel />
      <AboutSection />
      <AdvantagesSection />
      <ProductsSection />
      <ContactSection />
      <DealersSection />
    </main>
  );
}
