import { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import { Navigation } from "@/components/Navigation";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Services } from "@/components/Services";
import { Testimonials } from "@/components/Testimonials";
import { ContentHub } from "@/components/ContentHub";
import { Referrals } from "@/components/Referrals";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

const Index = () => {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 50,
      delay: 100,
    });
  }, []);
  return (
    <div className="min-h-screen">
      <Navigation />
      <div className="pt-16">
        <Hero />
        <About id="about" />
        <Services id="services" />
        <Testimonials id="testimonials" />
        <ContentHub id="content" />
        <Referrals />
        <Contact id="contact" />
        <Footer />
      </div>
    </div>
  );
};

export default Index;
