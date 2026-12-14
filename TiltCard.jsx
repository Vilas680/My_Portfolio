import { useRef, useState } from "react";

export default function TiltCard({ children, className = "", intensity = 6 }) {
  const ref = useRef(null);
  const [transform, setTransform] = useState("perspective(1100px) rotateX(0deg) rotateY(0deg)");

  const handleMove = (event) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (event.clientX - rect.left) / rect.width;
    const py = (event.clientY - rect.top) / rect.height;
    setTransform(
      `perspective(1100px) rotateX(${(0.5 - py) * intensity * 2}deg) rotateY(${(px - 0.5) * intensity * 2}deg)`
    );
  };

  const reset = () => setTransform("perspective(1100px) rotateX(0deg) rotateY(0deg)");

  return (
    <div
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      style={{ transform }}
      className={`transition-transform duration-300 ease-out will-change-transform ${className}`}
    >
      {children}
    </div>
  );
}