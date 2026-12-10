import { useEffect, useState } from "react";
import { AboutSection } from "./components/AboutSection";
import { AsciiTrailCanvas } from "./components/AsciiTrailCanvas";
import { ContactSection } from "./components/ContactSection";
import { EducationSection } from "./components/EducationSection";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { HeroSection } from "./components/HeroSection";
import { ScrollProgress } from "./components/ScrollProgress";
import { SkillsSection } from "./components/SkillsSection";
import { WorkSection } from "./components/WorkSection";

export function App() {
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const sectionIds = ["about", "work", "skills", "education", "contact"];
    const elements = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3, rootMargin: "-20% 0px -45% 0px" }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <ScrollProgress />
      <AsciiTrailCanvas />

      <div className="min-h-screen flex flex-col relative z-10">
        <Header activeSection={activeSection} />

        <main id="top" className="flex-1">
          <HeroSection />
          <AboutSection />
          <WorkSection />
          <SkillsSection />
          <EducationSection />
          <ContactSection />
        </main>

        <Footer />
      </div>
    </>
  );
}

export default App;
