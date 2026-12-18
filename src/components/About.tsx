"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowUpRight,
  Code,
  MapPin,
  Layers,
  Radio,
  Terminal,
} from "lucide-react";
import TechStack from "./TechStack";
import GitHubActivity from "./GitHubActivity";
import "./about.css";

function moveCard(event: PointerEvent<HTMLElement>) {
  if (
    event.pointerType !== "mouse" ||
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  )
    return;
  const card = event.currentTarget;
  const bounds = card.getBoundingClientRect();
  const x = (event.clientX - bounds.left) / bounds.width;
  const y = (event.clientY - bounds.top) / bounds.height;
  card.style.setProperty("--mx", `${x * 100}%`);
  card.style.setProperty("--my", `${y * 100}%`);
  card.style.setProperty("--rx", `${(0.5 - y) * 4}deg`);
  card.style.setProperty("--ry", `${(x - 0.5) * 4}deg`);
}
function resetCard(event: PointerEvent<HTMLElement>) {
  event.currentTarget.style.setProperty("--rx", "0deg");
  event.currentTarget.style.setProperty("--ry", "0deg");
}
const interactions = { onPointerMove: moveCard, onPointerLeave: resetCard };

export default function About() {
  const section = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!section.current) return;
    gsap.registerPlugin(ScrollTrigger);
    const media = gsap.matchMedia();
    media.add("(prefers-reduced-motion: no-preference)", () => {
      const root = section.current;
      if (!root) return;
      gsap.from(root.querySelectorAll("[data-about-heading]"), {
        opacity: 0,
        y: 34,
        duration: 0.9,
        stagger: 0.13,
        ease: "power3.out",
        scrollTrigger: { trigger: root, start: "top 84%", once: true },
      });
      root.querySelectorAll("[data-bento-reveal]").forEach((item, index) => {
        gsap.from(item, {
          opacity: 0,
          y: 35,
          duration: 0.8,
          delay: (index % 3) * 0.09,
          ease: "power3.out",
          scrollTrigger: { trigger: item, start: "top 92%", once: true },
        });
      });
    });
    return () => media.revert();
  }, []);

  return (
    <section
      className="about-section"
      id="about"
      ref={section}
      aria-labelledby="about-title"
    >
      <div className="about-shell">
        <div className="about-heading">
          <div>
            <div className="about-kicker" data-about-heading>
              <span />
              01 / ABOUT ME
            </div>
            <h2 id="about-title" data-about-heading>
              Beyond the <span>code.</span>
            </h2>
          </div>
          <p data-about-heading>
            Creative thinking. Clean engineering.
            <br />
            Always building something better.
          </p>
        </div>
        <div className="bento-grid">
          <div className="bento-slot bento-slot--intro" data-bento-reveal>
            <article className="bento-card bento-intro" {...interactions}>
              <div className="bento-card__top">
                <span className="bento-label">
                  <Code size={17} /> 01 / THE DEVELOPER
                </span>
                <span className="bento-tiny">CM — 01</span>
              </div>
              <div className="bento-code-art" aria-hidden="true">
                <span>&lt;</span>
                <span>/</span>
                <span>&gt;</span>
              </div>
              <div className="bento-intro__content">
                <h3>
                  A developer with a <span>creative mindset.</span>
                </h3>
                <p>
                  I'm Chris, a frontend engineer who enjoys turning ideas into
                  responsive, interactive web experiences. I care about clean
                  design, practical solutions and building interfaces that feel
                  as good as they look.
                </p>
              </div>
              <div className="bento-tags">
                <span>UI / UX</span>
                <span>Frontend</span>
                <span>Creative development</span>
              </div>
            </article>
          </div>
          <div className="bento-slot bento-slot--profile" data-bento-reveal>
            <article className="bento-card bento-profile" {...interactions}>
              <div className="bento-card__top">
                <span className="bento-label">
                  <Radio size={15} /> 02 / PROFILE
                </span>
              </div>

              <div className="profile-orbit">
                <div className="profile-orbit__ring" />

                <div className="profile-orbit__ring profile-orbit__ring--outer" />

                <div className="profile-monogram">
                  <img
                    src="/assets/ProfilePic.webp"
                    alt="Chris Maffei"
                    className="profile-image"
                  />
                </div>

                <i aria-hidden="true" />
              </div>

              <div className="profile-info">
                <h3>Chris Maffei</h3>
                <p>Frontend Software Engineer</p>
                <span>
                  <MapPin size={14} /> Atlanta, GA
                </span>
              </div>
            </article>
          </div>
          <div className="bento-slot bento-slot--github" data-bento-reveal>
            <article className="bento-card bento-github" {...interactions}>
              <GitHubActivity />
            </article>
          </div>
          <div className="bento-slot bento-slot--approach" data-bento-reveal>
            <article className="bento-card bento-approach" {...interactions}>
              <div className="bento-card__top">
                <span className="bento-label">
                  <Terminal size={17} /> 04 / MY APPROACH
                </span>
              </div>
              <div
                className="code-window"
                aria-label="My approach: design, build, refine, repeat"
              >
                <div className="code-window__bar">
                  <i />
                  <i />
                  <i />
                  <span>workflow.ts</span>
                </div>
                <div className="code-window__body" aria-hidden="true">
                  <div>
                    <em>01</em>
                    <b>const</b> workflow = [
                  </div>
                  <div>
                    <em>02</em> <span>'design'</span>, <span>'build'</span>,
                  </div>
                  <div>
                    <em>03</em> <span>'refine'</span>, <span>'repeat'</span>
                  </div>
                  <div>
                    <em>04</em>];
                    <i className="code-caret" />
                  </div>
                </div>
              </div>
              <h3>Never stop iterating.</h3>
              <p>
                Learn, experiment, and make the next version better than the
                last.
              </p>
            </article>
          </div>
          <div className="bento-slot bento-slot--stack" data-bento-reveal>
            <article className="bento-card bento-stack" {...interactions}>
              <div className="bento-card__top">
                <span className="bento-label">
                  <Layers size={17} /> 05 / THE TOOLKIT
                </span>
                <span className="bento-tiny">ALWAYS EVOLVING</span>
              </div>
              <h3>Built with modern tools.</h3>
              <TechStack />
            </article>
          </div>
          <div
            className="bento-slot bento-slot--availability"
            data-bento-reveal
          >
            <article
              className="bento-card bento-availability"
              {...interactions}
            >
              <div className="availability-icon">
                <span className="status__dot" />
              </div>
              <div>
                <h3>Open to new opportunities.</h3>
                <p>Let's create something worth experiencing.</p>
              </div>
              <a
                className="bento-icon-link"
                href="#contact"
                aria-label="Get in touch"
              >
                <ArrowUpRight size={23} />
              </a>
            </article>
          </div>
        </div>
        <div className="about-end">
          <span>END / 01</span>
          <span>DESIGN. DEVELOP. ITERATE.</span>
        </div>
      </div>
    </section>
  );
}
