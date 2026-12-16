import { Hero } from "@/components/Hero";
import { FeaturedWork } from "@/components/FeaturedWork";
import { TravelJourneys } from "@/components/TravelJourneys";
import { BeforeAfterSlider } from "@/components/BeforeAfterSlider";
import { SkillsAndGear } from "@/components/SkillsAndGear";
import { AboutSection } from "@/components/AboutSection";
import { Testimonials } from "@/components/Testimonials";
import { ServicesAndProcess } from "@/components/ServicesAndProcess";
import { ContactSection } from "@/components/ContactSection";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedWork />
      <TravelJourneys />
      <BeforeAfterSlider />
      <SkillsAndGear />
      <AboutSection />
      <Testimonials />
      <ServicesAndProcess />
      <ContactSection />
    </>
  );
}
