import { useEffect, useRef, useState } from "react";

export default function GlowCursor() {
  const dotRef = useRef(null);
  const haloRef = useRef(null);
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    setEnabled(true);
  }, []);

  useEffect(() => {
    if (!enabled) return;
    let x = window.innerWidth / 2;
    let y = window.innerHeight / 2;
    let hx = x;
    let hy = y;
    let frame = 0;

    const move = (event) => {
      x = event.clientX;
      y = event.clientY;
    };

    const render = () => {
      hx += (x - hx) * 0.12;
      hy += (y - hy) * 0.12;
      if (dotRef.current) dotRef.current.style.transform = `translate3d(${x}px, ${y}px, 0)`;
      if (haloRef.current) haloRef.current.style.transform = `translate3d(${hx}px, ${hy}px, 0)`;
      frame = requestAnimationFrame(render);
    };

    window.addEventListener("mousemove", move, { passive: true });
    frame = requestAnimationFrame(render);
    return () => {
      window.removeEventListener("mousemove", move);
      cancelAnimationFrame(frame);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-[70] hidden md:block">
      <div
        ref={haloRef}
        className="absolute -left-24 -top-24 h-48 w-48 rounded-full bg-primary/[0.07] blur-2xl"
      />
      <div
        ref={dotRef}
        className="absolute -left-1.5 -top-1.5 h-3 w-3 rounded-full bg-primary shadow-[0_0_18px_4px_hsl(var(--primary)/0.55)]"
      />
    </div>
  );
}