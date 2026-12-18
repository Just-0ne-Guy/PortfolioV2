"use client";

import { useEffect, useRef } from "react";
import "./custom-cursor.css";

/** A decorative cursor follower. The browser's native pointer remains available. */
export default function CustomCursor({ ready }: { ready: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = root.current;
    const caption = label.current;
    if (!ready || !element || !caption) return;
    const media = window.matchMedia(
      "(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
    );
    let frame = 0;
    let x = 0,
      y = 0,
      targetX = 0,
      targetY = 0;
    let visible = false;
    let mode = "";
    let magnetic: HTMLElement | null = null;

    const resetMagnetic = () => {
      magnetic?.style.removeProperty("--exp-mx");
      magnetic?.style.removeProperty("--exp-my");
      magnetic = null;
    };
    const hide = () => {
      visible = false;
      element.dataset.visible = "false";
      resetMagnetic();
      cancelAnimationFrame(frame);
      frame = 0;
    };
    const draw = () => {
      frame = 0;
      x += (targetX - x) * 0.22;
      y += (targetY - y) * 0.22;
      const remaining = Math.abs(targetX - x) + Math.abs(targetY - y);
      if (remaining < 0.35) {
        x = targetX;
        y = targetY;
      }
      element.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (visible && remaining >= 0.35) frame = requestAnimationFrame(draw);
    };
    const move = (event: PointerEvent) => {
      if (!media.matches || event.pointerType !== "mouse") {
        hide();
        return;
      }
      const target = event.target instanceof Element ? event.target : null;
      if (
        !target ||
        target.closest(
          'input, textarea, select, [contenteditable]:not([contenteditable="false"]), :disabled, .exp-rail',
        ) ||
        window.getSelection()?.type === "Range" ||
        document.querySelector(".loader")
      ) {
        hide();
        return;
      }
      targetX = event.clientX;
      targetY = event.clientY;
      if (!visible) {
        x = targetX;
        y = targetY;
        visible = true;
        element.dataset.visible = "true";
      }
      const next = target.closest('a[href], button, summary, [role="button"]')
        ? "action"
        : target.closest(".work-visual-slot, .hero__visual")
          ? "preview"
          : "default";
      if (mode !== next) {
        mode = next;
        element.dataset.mode = mode;
        caption.textContent = mode === "preview" ? "PREVIEW" : "";
      }
      // The hero already has GSAP magnetic buttons; do not apply a second transform there.
      const nextMagnetic = target.closest<HTMLElement>(
        ".nav__resume, .portfolio-footer__social a",
      );
      if (magnetic !== nextMagnetic) {
        resetMagnetic();
        magnetic = nextMagnetic;
      }
      if (magnetic) {
        const bounds = magnetic.getBoundingClientRect();
        const clamp = (v: number) => Math.max(-5, Math.min(5, v));
        magnetic.style.setProperty(
          "--exp-mx",
          `${clamp((targetX - bounds.left - bounds.width / 2) * 0.18)}px`,
        );
        magnetic.style.setProperty(
          "--exp-my",
          `${clamp((targetY - bounds.top - bounds.height / 2) * 0.18)}px`,
        );
      }
      if (!frame) frame = requestAnimationFrame(draw);
    };
    const press = () => {
      if (visible) element.dataset.pressed = "true";
    };
    const release = () => {
      element.dataset.pressed = "false";
    };
    const key = () => {
      hide();
      release();
    };
    const leave = () => {
      hide();
      release();
    };
    const onVisibility = () => {
      if (document.hidden) leave();
    };
    const mediaChange = () => {
      if (!media.matches) leave();
    };
    window.addEventListener("pointermove", move, { passive: true });
    window.addEventListener("pointerdown", press, { passive: true });
    window.addEventListener("pointerup", release);
    window.addEventListener("pointercancel", leave);
    document.documentElement.addEventListener("pointerleave", leave);
    window.addEventListener("blur", leave);
    window.addEventListener("keydown", key);
    document.addEventListener("visibilitychange", onVisibility);
    media.addEventListener("change", mediaChange);
    return () => {
      hide();
      release();
      window.removeEventListener("pointermove", move);
      window.removeEventListener("pointerdown", press);
      window.removeEventListener("pointerup", release);
      window.removeEventListener("pointercancel", leave);
      document.documentElement.removeEventListener("pointerleave", leave);
      window.removeEventListener("blur", leave);
      window.removeEventListener("keydown", key);
      document.removeEventListener("visibilitychange", onVisibility);
      media.removeEventListener("change", mediaChange);
    };
  }, [ready]);

  return (
    <div
      ref={root}
      className="exp-cursor"
      aria-hidden="true"
      data-visible="false"
    >
      <div className="exp-cursor__ring">
        <span ref={label} />
      </div>
    </div>
  );
}
