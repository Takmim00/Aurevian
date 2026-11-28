"use client";
import { useEffect, useRef } from "react";

// Same visual as before, but positions are written straight to the DOM instead of
// calling setState 60x/second, and the animation loop sleeps when the light has
// caught up with the mouse (it used to run — and re-render React — forever).
export function FocusLight() {
  const wrapRef = useRef(null);
  const innerRef = useRef(null);
  const outerRef = useRef(null);

  useEffect(() => {
    const isTouch = () =>
      window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

    let rafId = null;
    let visible = false;
    let enabled = false;
    const target = { x: 0, y: 0 };
    const current = { x: 0, y: 0 };

    const apply = () => {
      const left = `${current.x}px`;
      const top = `${current.y}px`;
      if (innerRef.current) {
        innerRef.current.style.left = left;
        innerRef.current.style.top = top;
      }
      if (outerRef.current) {
        outerRef.current.style.left = left;
        outerRef.current.style.top = top;
      }
    };

    const animate = () => {
      const dx = target.x - current.x;
      const dy = target.y - current.y;
      current.x += dx * 0.08;
      current.y += dy * 0.08;
      apply();

      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) {
        current.x = target.x;
        current.y = target.y;
        apply();
        rafId = null;
        return;
      }
      rafId = requestAnimationFrame(animate);
    };

    const setVisible = (v) => {
      visible = v;
      if (wrapRef.current) wrapRef.current.style.opacity = v ? "1" : "0";
    };

    const handleMouseMove = (e) => {
      target.x = e.clientX;
      target.y = e.clientY;
      if (!visible) setVisible(true);
      if (rafId === null) rafId = requestAnimationFrame(animate);
    };
    const handleMouseLeave = () => setVisible(false);
    const handleMouseEnter = () => setVisible(true);

    const enable = () => {
      if (enabled) return;
      enabled = true;
      if (wrapRef.current) wrapRef.current.style.display = "";
      window.addEventListener("mousemove", handleMouseMove, { passive: true });
      document.addEventListener("mouseleave", handleMouseLeave);
      document.addEventListener("mouseenter", handleMouseEnter);
    };

    const disable = () => {
      if (!enabled) return;
      enabled = false;
      if (wrapRef.current) wrapRef.current.style.display = "none";
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      document.removeEventListener("mouseenter", handleMouseEnter);
      if (rafId !== null) cancelAnimationFrame(rafId);
      rafId = null;
    };

    const check = () => (isTouch() ? disable() : enable());
    check();
    window.addEventListener("resize", check);

    return () => {
      window.removeEventListener("resize", check);
      disable();
    };
  }, []);

  return (
    <div
      ref={wrapRef}
      className="pointer-events-none fixed inset-0 z-1 transition-opacity duration-700"
      style={{ opacity: 0, display: "none" }}
    >
      <div
        ref={innerRef}
        className="absolute"
        style={{
          left: 0,
          top: 0,
          width: 600,
          height: 600,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(96, 165, 250, 0.08) 0%, rgba(129, 140, 248, 0.04) 30%, transparent 60%)",
        }}
      />
      <div
        ref={outerRef}
        className="absolute"
        style={{
          left: 0,
          top: 0,
          width: 900,
          height: 900,
          transform: "translate(-50%, -50%)",
          background:
            "radial-gradient(circle, rgba(96, 165, 250, 0.03) 0%, transparent 50%)",
        }}
      />
    </div>
  );
}
