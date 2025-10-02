import React from "react";
import "./App.css";

import Header from "./components/Header.jsx";

import CarePlanSection from "./components/CarePlanSection.jsx";

import ResumeSection from "./components/ResumeSection.jsx";
import ShortsSection from "./components/ShortsSection.jsx";
import BreathingExercises from "./components/BreathingExercise.jsx";
import PodcastsSection from "./components/PodcastSection.jsx";
import RelaxationMusicSection from "./components/RelaxationMusicSection.jsx";
import RelaxationGamesSection from "./components/RelaxationGameSection.jsx";
import FaqSection from "./components/FaqSection.jsx";
import Footer from "./components/Footer.jsx";

function App() {
  return (
    <>
      <Header />
      <CarePlanSection />

      <ResumeSection />
      <ShortsSection />
      <BreathingExercises />
      <PodcastsSection />
      <RelaxationMusicSection />
      <RelaxationGamesSection />
      <FaqSection />
      <Footer />
    </>
  );
}

export default App;
