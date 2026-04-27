import { Navigation } from "@/app/components/Navigation";
import { Home } from "@/app/components/Home";
import { Hero } from "@/app/components/Hero";
import { About } from "@/app/components/About";
import { Stats } from "@/app/components/Stats";
import { Skills } from "@/app/components/Skills";
import { Experience } from "@/app/components/Experience";
import { Projects } from "@/app/components/Projects";
import { Resume } from "@/app/components/Resume";
import { Certifications } from "@/app/components/Certifications";
import { Testimonials } from "@/app/components/Testimonials";
import { Contact } from "@/app/components/Contact";
import { Footer } from "@/app/components/Footer";
import { BackToTop } from "@/app/components/BackToTop";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navigation />
      <Home />
      <Hero />
      <About />
      <Stats />
      <Skills />
      <Experience />
      <Projects />
      <Resume />
      <Certifications />
      <Testimonials />
      <Contact />
      <Footer />
      <BackToTop />
    </div>
  );
}