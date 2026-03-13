import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Benefits from "@/components/sections/Benefits";
import Services from "@/components/sections/Services";
import Trainers from "@/components/sections/Trainers";
import Gallery from "@/components/sections/Gallery";
import Plans from "@/components/sections/Plans";
import Testimonials from "@/components/sections/Testimonials";
import ContactLocation from "@/components/sections/ContactLocation";
import CTAFinal from "@/components/sections/CTAFinal";

export default function Home() {
  return (
    <div className="flex min-h-screen flex-col">
      <Header />
      <main className="flex-1 w-full">
        <Hero />
        <About />
        <Benefits />
        <Services />
        <Trainers />
        <Gallery />
        <Plans />
        <Testimonials />
        <ContactLocation />
        <CTAFinal />
      </main>
      <Footer />
    </div>
  );
}
