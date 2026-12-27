import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Technologies from "@/components/Technologies";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import ScrollProgressAndTop from "@/components/ScrollProgressAndTop";
import ParallaxCodeBackdrop from "@/components/ParallaxCodeBackdrop";

export default function Home() {
  return (
    <main className="min-h-screen text-[#e6e9f0] relative overflow-x-clip">
      <ParallaxCodeBackdrop />
      <ScrollProgressAndTop />
      <div className="relative z-10">
        <Navbar />
        <Hero />
        <Technologies />
        <Projects />
        <Certifications />
        <Footer />
      </div>
    </main>
  );
}
