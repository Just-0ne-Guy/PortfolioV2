"use client";

import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Projects from "../components/Projects";
import Contact from "../components/Contact";
import Footer from "../components/Footer";
import SmoothScroll from "../components/SmoothScroll";
import ExperienceEffects from "../components/ExperienceEffects";
import { useState } from "react";
import Preloader from "../components/Preloader";

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setReady(true)} />
      <SmoothScroll />
      <ExperienceEffects ready={ready} />
      <div data-ready={ready}>
        <Navbar />
        <main id="main-content">
          <Hero ready={ready} />
          <About />
          <Projects />
          <Contact />
        </main>
        <Footer />
      </div>
    </>
  );
}
