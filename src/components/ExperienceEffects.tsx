'use client';

import { useEffect, useRef, useState } from 'react';
import CustomCursor from './CustomCursor';
import './experience.css';

const chapters = [
  { id: 'home', name: 'Home', code: '00 / INTRO' },
  { id: 'about', name: 'About', code: '01 / ABOUT' },
  { id: 'projects', name: 'Work', code: '02 / WORK' },
  { id: 'contact', name: 'Contact', code: '03 / CONTACT' },
] as const;
const glyphs = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789/+-';

// Scrambling is confined to an aria-hidden label. Headings and links never change text.
function ScrambleLabel({ value }: { value: string }) {
  const node = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const el = node.current;
    if (!el) return;
    const media = window.matchMedia('(prefers-reduced-motion: reduce)');
    let frame = 0;
    let previous = -1;
    const start = performance.now();
    const finish = () => { cancelAnimationFrame(frame); el.textContent = value; };
    const step = (now: number) => {
      if (media.matches) { finish(); return; }
      const progress = Math.min(1, (now - start) / 480);
      const bucket = Math.floor((now - start) / 42);
      if (bucket !== previous) {
        previous = bucket;
        const revealed = Math.floor(progress * value.length);
        el.textContent = Array.from(value, (char, index) => index < revealed || char === ' ' || char === '/' ? char : glyphs[Math.floor(Math.random() * glyphs.length)]).join('');
      }
      if (progress < 1) frame = requestAnimationFrame(step); else finish();
    };
    if (media.matches) finish(); else frame = requestAnimationFrame(step);
    const change = () => { if (media.matches) finish(); };
    media.addEventListener('change', change);
    return () => { finish(); media.removeEventListener('change', change); };
  }, [value]);
  return <span ref={node} aria-hidden="true" className="exp-rail__code">{value}</span>;
}

export default function ExperienceEffects({ ready }: { ready: boolean }) {
  const progressBar = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (!ready) return;
    const sections = chapters.map(chapter => document.getElementById(chapter.id));
    const navigation = Array.from(document.querySelectorAll<HTMLAnchorElement>('.nav__links a, .nav .wordmark'));
    const originalCurrent = navigation.map(link => link.getAttribute('aria-current'));
    let activeIndex = -1;
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const fraction = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      if (progressBar.current) progressBar.current.style.transform = `scaleX(${fraction})`;
      // Use a viewport reading line, not intersection ratio (the projects section is very tall).
      const readingLine = Math.min(window.innerHeight * .42, 360);
      let next = 0;
      sections.forEach((section, index) => { if (section && section.getBoundingClientRect().top <= readingLine) next = index; });
      if (max > 0 && fraction >= .995 && sections[3]) next = 3;
      if (next !== activeIndex) {
        activeIndex = next; setActive(next);
        navigation.forEach(link => {
          if (link.getAttribute('href') === `#${chapters[next].id}`) link.setAttribute('aria-current', 'location');
          else link.removeAttribute('aria-current');
        });
      }
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    const resize = new ResizeObserver(schedule);
    resize.observe(document.body);
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    schedule();

    // Once-only section sweep, layered over existing ScrollTrigger reveals.
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        (entry.target as HTMLElement).dataset.expEntered = 'true';
        observer.unobserve(entry.target);
      });
    }, { rootMargin: '0px 0px -15% 0px', threshold: 0 });
    sections.slice(1).forEach(section => { if (section) observer.observe(section); });

    return () => {
      cancelAnimationFrame(frame); resize.disconnect(); observer.disconnect();
      window.removeEventListener('scroll', schedule); window.removeEventListener('resize', schedule);
      navigation.forEach((link, index) => { const original = originalCurrent[index]; if (original === null) link.removeAttribute('aria-current'); else link.setAttribute('aria-current', original); });
      sections.forEach(section => { if (section) delete section.dataset.expEntered; });
    };
  }, [ready]);

  return <>
    <CustomCursor ready={ready} />
    <div className="exp-progress" aria-hidden="true" data-visible={ready}><div ref={progressBar} /></div>
    <div className="exp-grain" aria-hidden="true" />
    <div className="exp-ambient" aria-hidden="true" />
    {ready && <nav className="exp-rail" aria-label="Section shortcuts">
      <ScrambleLabel value={chapters[active].code} />
      {chapters.map((chapter, index) => <a key={chapter.id} href={`#${chapter.id}`} aria-label={chapter.name} aria-current={active === index ? 'location' : undefined}><span className="exp-rail__tooltip" aria-hidden="true">{chapter.name}</span><span className="exp-rail__marker" aria-hidden="true" /></a>)}
    </nav>}
  </>;
}
