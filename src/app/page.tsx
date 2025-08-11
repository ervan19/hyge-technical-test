import AboutSection from "@/features/About/AboutSection";
import ContactSection from "@/features/Contact/ContactSection";
import FAQsSection from "@/features/FAQs/FAQsSection";
import HeroSection from "@/features/Hero/HeroSection";
import ServicesSection from "@/features/Services/ServicesSection";
import TestimonialSection from "@/features/Testimoni/TestimonialSection";
import OurWorks from "@/features/Works/OurWorks";

export default function Home() {
  return (
    <div className="flex flex-col mb-10">
      <HeroSection />
      <AboutSection />
      <ServicesSection />
      <OurWorks />
      <TestimonialSection />
      <FAQsSection />
      <div className="space-y-12">
        <ContactSection />
      </div>
    </div>
  );
}
