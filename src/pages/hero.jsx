import React, { useState } from "react";
import { useTheme } from "../hooks/useTheme";

import CursorEffect from "../components/CursorEffect";
import BackgroundPattern from "../components/BackgroundPattern";
import Navbar from "../components/Navbar";
import ExperienceSection from "../components/ExperienceSection";
import ProjectsSection from "../components/ProjectsSection";
import AboutSection from "../components/AboutSection";
import TechStackSection from "../components/TechStackSection";
import GitContributionMap from "../components/GitContributionMap";
import Footer from "../components/Footer";
import {
  SideIndex,
  HeroSection,
  QuoteSection,
  HighlightsSection,
  GuestbookSection,
  BottomBar,
} from "../components/ReferenceSections";

const Portfolio = () => {
  const { darkMode, setDarkMode, theme } = useTheme();
  const [hoveredTech, setHoveredTech] = useState(null);

  return (
    <div
      className={`min-h-screen ${theme.mainBg} ${theme.text} font-sans ${theme.selection} pb-32 overflow-x-hidden transition-colors duration-300`}
    >
      <Navbar theme={theme} darkMode={darkMode} setDarkMode={setDarkMode} />
      <CursorEffect darkMode={darkMode} />
      <BackgroundPattern theme={theme} />
      <SideIndex theme={theme} />

      <main className="max-w-3xl mx-auto px-6 pt-24 relative z-10 space-y-16">
        <HeroSection theme={theme} darkMode={darkMode} />

        <hr className={theme.hr} />

        <section id="skills">
          <TechStackSection
            theme={theme}
            darkMode={darkMode}
            hoveredTech={hoveredTech}
            setHoveredTech={setHoveredTech}
          />
        </section>

        <section id="work">
          <ExperienceSection theme={theme} darkMode={darkMode} />
        </section>

        <hr className={theme.hr} />

        <section id="projects">
          <ProjectsSection theme={theme} darkMode={darkMode} />
        </section>

        <hr className={theme.hr} />

        <section id="about">
          <AboutSection theme={theme} darkMode={darkMode} />
        </section>

        <QuoteSection theme={theme} />

        <section id="open-source">
          <GitContributionMap theme={theme} darkMode={darkMode} />
        </section>

        <HighlightsSection theme={theme} />

        <GuestbookSection theme={theme} />

        <BottomBar theme={theme} />

        <Footer theme={theme} darkMode={darkMode} />
      </main>
    </div>
  );
};

export default Portfolio;
