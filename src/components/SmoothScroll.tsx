'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import 'lenis/dist/lenis.css';

export default function SmoothScroll() {
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    let lenis: Lenis | undefined;
    let frame = 0;
    const stop = () => { cancelAnimationFrame(frame); lenis?.destroy(); lenis = undefined; };
    const start = () => {
      stop();
      if (query.matches) return;
      lenis = new Lenis({ duration: 1.05, smoothWheel: true, anchors: true });
      const loop = (time: number) => { lenis?.raf(time); frame = requestAnimationFrame(loop); };
      frame = requestAnimationFrame(loop);
    };
    start(); query.addEventListener('change', start);
    return () => { query.removeEventListener('change', start); stop(); };
  }, []);
  return null;
}
