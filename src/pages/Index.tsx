import Navigation from "@/components/Navigation";
import FloatingShapes from "@/components/FloatingShapes";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import ServicesSection from "@/components/ServicesSection";
import PortfolioSection from "@/components/PortfolioSection";
import ToolkitSection from "@/components/ToolkitSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import { Helmet, HelmetProvider } from "react-helmet-async";

const Index = () => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>Mohammad Hadi Mohammadi | Multimedia Designer & Motion Artist</title>
        <meta
          name="description"
          content="Creative multimedia designer specializing in motion graphics, video production, and visual design. Crafting immersive digital experiences that captivate and inspire."
        />
      </Helmet>

      <div className="relative min-h-screen bg-background overflow-x-hidden">
        {/* 3D Floating background */}
        <FloatingShapes />

        {/* Navigation */}
        <Navigation />

        {/* Main content */}
        <main className="relative z-10">
          <HeroSection />
          <AboutSection />
          <ServicesSection />
          <PortfolioSection />
          <ToolkitSection />
          <ContactSection />
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </HelmetProvider>
  );
};

export default Index;
