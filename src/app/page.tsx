import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Skills from "@/components/Skills";
import Experience from "@/components/Experience";
import Projects from "@/components/Projects";
import EducationCertifications from "@/components/EducationCertifications";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import { ScrollProgressLine } from "@/components/ScrollAnimations";

export default function Home() {
  return (
    <div className="relative min-h-screen bg-pure-black overflow-x-hidden">
      {/* Scroll Progress Indicator */}
      <ScrollProgressLine />

      {/* Floating Global Navbar */}
      <Navbar />

      <main className="relative z-10">
        {/* Full-screen Hero Section */}
        <Hero />

        {/* Narrative Scrolling Blocks */}
        <About />
        <Skills />
        <Experience />
        <Projects />
        <EducationCertifications />
        <Contact />
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
