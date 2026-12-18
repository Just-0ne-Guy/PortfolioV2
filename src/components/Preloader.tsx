'use client';

import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import './preloader.css';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const root = useRef<HTMLDivElement>(null);
  const callback = useRef(onComplete);
  const [visible, setVisible] = useState(true);
  useEffect(() => { callback.current = onComplete; }, [onComplete]);

  useEffect(() => {
    if (!root.current) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      callback.current(); setVisible(false); return;
    }
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ onComplete: () => setVisible(false) });
      tl.fromTo('.loader__letter', { yPercent: 110 }, { yPercent: 0, duration: .55, stagger: .10, ease: 'power3.out' })
        .fromTo('.loader__line', { scaleX: 0 }, { scaleX: 1, duration: .65, ease: 'power2.inOut' }, '-=.3')
        .to('.loader__content', { opacity: 0, y: -12, duration: .25 }, '+=.08')
        .call(() => callback.current())
        .to('.loader__panel--top', { yPercent: -100, duration: .65, ease: 'power4.inOut' })
        .to('.loader__panel--bottom', { yPercent: 100, duration: .65, ease: 'power4.inOut' }, '<');
    }, root);
    return () => ctx.revert();
  }, []);

  if (!visible) return null;
  return (
    <div ref={root} className="loader" aria-hidden="true">
      <div className="loader__panel loader__panel--top" />
      <div className="loader__panel loader__panel--bottom" />
      <div className="loader__content">
        <div className="loader__logo"><span className="loader__letter">C</span><span className="loader__letter">M</span><span className="loader__letter accent">.</span></div>
        <div className="loader__track"><div className="loader__line" /></div>
        <span className="eyebrow">INITIALIZING EXPERIENCE</span>
      </div>
    </div>
  );
}
