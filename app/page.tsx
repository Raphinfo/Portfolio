import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Technologies from "@/components/Technologies";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";
import ScrollProgressAndTop from "@/components/ScrollProgressAndTop";

export default function Home() {
  return (
    <main className="min-h-screen text-slate-100 relative overflow-x-clip">
      <ScrollProgressAndTop />
      <Navbar />
      <Hero />
      <Technologies />
      <Projects />
      <Certifications />
      <Footer />
    </main>
  );
}
