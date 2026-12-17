"use client";

import { ArrowUp, ArrowUpRight, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa6";
import "./contact.css";

export default function Footer() {
  return (
    <footer className="portfolio-footer">
      <div className="portfolio-footer__inner">
        <div className="portfolio-footer__main">
          <div>
            <a
              className="wordmark"
              href="#home"
              aria-label="Chris Maffei — home"
            >
              CM<span>.</span>
            </a>
            <p>
              Designed with intention.
              <br />
              Built with curiosity.
            </p>
          </div>
          <nav className="portfolio-footer__nav" aria-label="Footer navigation">
            <a href="#about">About</a>
            <a href="#projects">Work</a>
            <a href="#contact">Contact</a>
            <a
              href="/assets/Chris-Maffei-Resume.pdf"
              target="_blank"
              rel="noreferrer"
            >
              Resume <ArrowUpRight size={13} />
            </a>
          </nav>
          <div className="portfolio-footer__social">
            <a
              href="https://github.com/Just-0ne-Guy"
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <FaGithub size={19} />
            </a>
            <a
              href="https://www.linkedin.com/in/chris-maffei-a584b9289/"
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <FaLinkedinIn size={19} />
            </a>
            <a href="mailto:Cmaffei2402@gmail.com" aria-label="Email">
              <Mail size={19} />
            </a>
          </div>
        </div>
        <div className="portfolio-footer__bottom">
          <span>© 2026 Chris Maffei</span>
          <span className="portfolio-footer__edition">PORTFOLIO / V2.0</span>
          <a className="portfolio-footer__top" href="#home">
            Back to top <ArrowUp size={16} />
          </a>
        </div>
      </div>
    </footer>
  );
}
