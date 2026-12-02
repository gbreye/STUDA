import { useState } from "react";
import { useIndex } from "../context/IndexContext";
import { useZoom } from "../context/ZoomContext";

export function Draggable({ children, className = "" }) {
  const { zoom } = useZoom();
  const { setGrabbing, bringToFront } = useIndex();
  const { resize, setIsRezing} = useState(false);
  const [isGrabbingMe, setGrabbingMe] = useState(false);
  const [zIndex, setZIndex] = useState(1);
  const [pos, setPos] = useState(() => ({
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  }));

  const handlePointerDown = (ev) => {
    setZIndex(bringToFront());

    if (!ev.target.closest(".handle")) return;

    ev.stopPropagation();
    setGrabbingMe(true);
    setGrabbing(true);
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
    setGrabbing(false);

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
          position: "absolute",
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          cursor: isGrabbingMe ? "grabbing" : "grab",
          userSelect: "none",
          touchAction: "none",
          zIndex,
          resize: "both",
          overflow: "auto",
        }}
      >
        {children}
      </div>
    </section>
  );
}
