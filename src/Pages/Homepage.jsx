
import React from "react";

import Navbar from "../Components/Navbar";
import Footer from "../Components/Footer";

import HeroSection from "../Sections/Home/HeroSection";
import AboutSection from "../Sections/Home/AboutSection";
import AcademySection from "../Sections/Home/AcademySection";
import DanceStylesSection from "../Sections/Home/DanceStylesSection";
import ManageAcademySection from "../Sections/Home/ManageAcademySection";
import HowItWorksSection from "../Sections/Home/HomeItWorksSection";
import EventsSection from "../Sections/Home/EventsSection";

const Homepage = () => {
  
  return (
    <>
      <Navbar />

      <main className="home-page">
        <HeroSection />
        <AboutSection />
        <AcademySection />
        <DanceStylesSection />
        <ManageAcademySection />
        <HowItWorksSection />
        <EventsSection />
       
      </main>

      <Footer />
    </>
  );
};

export default Homepage;
