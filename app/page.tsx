import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Technologies from "@/components/Technologies";
import Projects from "@/components/Projects";
import Certifications from "@/components/Certifications";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#060913] text-slate-100">
      <Navbar />
      <Hero />
      <Technologies />
      <Projects />
      <Certifications />
      <Footer />
    </main>
  );
}
