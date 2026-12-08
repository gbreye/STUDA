import { useState } from "react";
import { useZoom } from "../context/ZoomContext";

let highestZIndex = 1;

export function Draggable({ children, className = "", style }) {
  const { zoom } = useZoom();
  const [isGrabbingMe, setGrabbingMe] = useState(false);
  const [zIndex, setZIndex] = useState(1);

  const [pos, setPos] = useState(() => ({
    x: window.innerWidth / 4,
    y: window.innerHeight / 4,
  }));

  const handlePointerDown = (ev) => {
    ev.stopPropagation();
    if (!ev.target.closest(".handle")) return;

    highestZIndex += 1;
    setZIndex(highestZIndex);

    setGrabbingMe(true);
    ev.currentTarget.setPointerCapture(ev.pointerId);
  };

  const handlePointerMove = (ev) => {
    if (!isGrabbingMe) return;
    setPos((prevPos) => ({
      x: prevPos.x + ev.movementX / zoom,
      y: prevPos.y + ev.movementY / zoom,
    }));
  };

  const handlePointerUp = (ev) => {
    if (!isGrabbingMe) return;
    setGrabbingMe(false);
    if (ev.currentTarget.hasPointerCapture(ev.pointerId)) {
      ev.currentTarget.releasePointerCapture(ev.pointerId);
    }
  };

  return (
    <section>
      <div
        className={className}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        style={{
          ...style,
          position: "absolute",
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          cursor: isGrabbingMe ? "grabbing" : "grab",
          userSelect: "none",
          touchAction: "none",
          zIndex: zIndex,
        }}
      >
        {children}
      </div>
    </section>
  );
}
