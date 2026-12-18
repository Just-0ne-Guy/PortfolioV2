"use client";

import { useEffect, useRef, useState } from "react";
import dynamic from "next/dynamic";
import gsap from "gsap";
import { ArrowDown, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub as Github, FaLinkedinIn as Linkedin } from "react-icons/fa6";

const HeroScene = dynamic(() => import("./HeroScene"), {
  ssr: false,
  loading: () => null,
});

export default function Hero({ ready }: { ready: boolean }) {
  const root = useRef<HTMLElement>(null);
  const [showScene, setShowScene] = useState(false);
  useEffect(() => {
    const media = window.matchMedia("(max-width: 700px)");

    const update = () => setShowScene(!media.matches);

    update();

    media.addEventListener("change", update);

    return () => media.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (
      !ready ||
      !root.current ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        "[data-reveal]",
        { opacity: 0, y: 30 },
        {
          opacity: 1,
          y: 0,
          duration: 0.9,
          stagger: 0.11,
          ease: "power3.out",
          clearProps: "transform,opacity",
        },
      );
    }, root);
    return () => ctx.revert();
  }, [ready]);

  useEffect(() => {
    const hero = root.current;
    if (
      !hero ||
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const move = (e: PointerEvent) => {
      const r = hero.getBoundingClientRect();
      hero.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
      hero.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
    };
    hero.addEventListener("pointermove", move);
    const cleanup = Array.from(
      hero.querySelectorAll<HTMLElement>("[data-magnetic]"),
    ).map((el) => {
      const x = gsap.quickTo(el, "x", { duration: 0.45, ease: "power3.out" });
      const y = gsap.quickTo(el, "y", { duration: 0.45, ease: "power3.out" });
      const hover = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        x((e.clientX - r.left - r.width / 2) * 0.24);
        y((e.clientY - r.top - r.height / 2) * 0.24);
      };
      const reset = () => {
        x(0);
        y(0);
      };
      el.addEventListener("pointermove", hover);
      el.addEventListener("pointerleave", reset);
      return () => {
        el.removeEventListener("pointermove", hover);
        el.removeEventListener("pointerleave", reset);
        gsap.killTweensOf(el);
        gsap.set(el, { clearProps: "transform" });
      };
    });
    return () => {
      hero.removeEventListener("pointermove", move);
      cleanup.forEach((fn) => fn());
    };
  }, []);

  return (
    <section ref={root} className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__grid" aria-hidden="true" />
      <div className="hero__spotlight" aria-hidden="true" />
      <div className="hero__inner">
        <div className="hero__copy">
          <div className="status" data-reveal>
            <span className="status__dot" />
            AVAILABLE FOR WORK
          </div>
          <p className="hero__intro" data-reveal>
            Hey, I’m Chris Maffei<span className="accent">.</span>
          </p>
          <h1 id="hero-title" className="hero__title">
            <span>I BUILD THE</span>
            <span>DIGITAL</span>
            <span className="hero__gradient">EXPERIENCE.</span>
          </h1>
          <p className="hero__role eyebrow" data-reveal>
            FRONTEND ENGINEER <span>/</span> ATLANTA, GA
          </p>
          <p className="hero__description" data-reveal>
            Building modern, interactive web applications where thoughtful
            design meets clean, functional code.
          </p>
          <div className="hero__actions" data-reveal>
            <a
              data-magnetic
              className="button button--primary"
              href="#projects"
            >
              Explore my work <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a
              data-magnetic
              className="button button--secondary"
              href="#contact"
            >
              Get in touch
            </a>
          </div>
        </div>
        <div className="hero__visual" aria-hidden="true">
          <div className="scene__glow" />
          <div className="scene__fallback">
            <div />
            <div />
            <div />
            <div />
          </div>
          {showScene && <HeroScene />}
          <div className="scene__label scene__label--top">
            <span>FIG. 01</span>
            <span>INTERACTIVE / 3D</span>
          </div>
          <div className="scene__label scene__label--bottom">
            <span>DESIGN + CODE</span>
            <span>001 — ∞</span>
          </div>
        </div>
      </div>
      <div className="hero__footer">
        <div className="socials" data-reveal>
          <a
            data-magnetic
            href="https://github.com/Just-0ne-Guy"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
            <Github size={19} />
          </a>
          <a
            data-magnetic
            href="https://www.linkedin.com/in/chris-maffei-a584b9289/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
            <Linkedin size={19} />
          </a>
          <a data-magnetic href="#contact" aria-label="Contact">
            <Mail size={19} />
          </a>
        </div>
        <a className="scroll-link eyebrow" href="#about">
          SCROLL TO EXPLORE <ArrowDown size={17} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
