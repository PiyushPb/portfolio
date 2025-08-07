import React from "react";
import HeroSection from "../components/landing/HeroSection";
import AboutMeSection from "../components/landing/AboutMeSection";
import ProjectSection from "../components/landing/ProjectSection";
import Footer from "../components/ui/footer";

function Home() {
  return (
    <main className="w-full min-h-screen bg-black p-5 flex flex-col gap-5 max-w-[2400px] mx-auto">
      <HeroSection />
      <AboutMeSection />
      <ProjectSection />
      <Footer />
    </main>
  );
}

export default Home;
