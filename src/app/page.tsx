'use client';

import { useState } from 'react';
import Navbar from '../components/Navbar';
import Preloader from '../components/Preloader';
import Hero from '../components/Hero';
import About from '../components/About';
import Projects from '../components/Projects';
import SmoothScroll from '../components/SmoothScroll';

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <>
      <Preloader onComplete={() => setReady(true)} />
      <SmoothScroll />
      <div data-ready={ready}>
        <Navbar />
        <main id="main-content">
          <Hero ready={ready} />
          <About />
          <Projects />
          <section className="chapter" id="contact" aria-labelledby="contact-title">
            <div className="chapter__inner"><span className="eyebrow">03 / CONTACT</span><h2 id="contact-title">Let's build something<span className="accent">.</span></h2><p>Open to frontend engineering opportunities and creative collaborations.</p><a className="button button--primary" href="https://www.linkedin.com/in/chris-maffei-a584b9289/" target="_blank" rel="noreferrer">Connect on LinkedIn ↗</a></div>
          </section>
        </main>
        <footer className="site-footer"><span>© 2026 Chris Maffei</span><a href="#home">Back to top ↑</a></footer>
      </div>
    </>
  );
}
