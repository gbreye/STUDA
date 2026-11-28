import { useEffect, useRef } from "react";

export function DotGrid() {
  const ref = useRef(null);

  useEffect(() => {
    const onMove = (e) => {
      if (!ref.current) return;
      ref.current.style.setProperty("--x", `${e.clientX}px`);
      ref.current.style.setProperty("--y", `${e.clientY}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  return (
    <div
      ref={ref}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 0,
        pointerEvents: "none",
        "--x": "-999px",
        "--y": "-999px",
        backgroundImage: "radial-gradient(#444 1px, transparent 1px)",
        backgroundSize: "20px 20px",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: "radial-gradient(#ffffff 1px, transparent 2px)",
          backgroundSize: "20px 20px",
          WebkitMaskImage: "radial-gradient(circle 80px at var(--x) var(--y), #000, transparent)",
          maskImage: "radial-gradient(circle 80px at var(--x) var(--y), #000, transparent)",
        }}
      />
    </div>
  );
}