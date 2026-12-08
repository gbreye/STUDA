import { useState, useRef } from 'react';
import { Window } from './Window';
import { useZoom } from './context/ZoomContext';
import { TaskBar } from './Taskbar';

export function MainShell() {
  const [isOpen, setIsOpen] = useState(true);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const { zoom } = useZoom();

  const windowRefs = useRef({});

  const handleClose = (windowName) => {
    console.log('click');
    windowRefs.current[windowName]?.close();
  };

  const handlePointerDown = (ev) => {
    if (ev.target.closest('button, input, textarea')) return;

    setIsDragging(true);
    ev.currentTarget.setPointerCapture(ev.pointerId);
  };

  const handlePointerMove = (ev) => {
    if (!isDragging) return;
    setPos((prevPos) => ({
      x: prevPos.x + ev.movementX / zoom,
      y: prevPos.y + ev.movementY / zoom,
    }));
  };

  const handlePointerUp = (ev) => {
    setIsDragging(false);
    if (ev.currentTarget.hasPointerCapture(ev.pointerId)) {
      ev.currentTarget.releasePointerCapture(ev.pointerId);
    }
  };

  return (
    <>
      <TaskBar handleSwitchApp={handleClose} />
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        style={{
          position: 'absolute',
          left: `${pos.x}px`,
          top: `${pos.y}px`,
          cursor: isDragging ? 'grabbing' : 'grab',
          userSelect: 'none',
          width: '100dvw',
          height: '100dvh',
          zIndex: 0,
          transform: `scale(${zoom})`,
        }}
        className="hover-lift d-flex align-items-center justify-content-center"
      >
          <Window windowName="Notas" isOpen={isOpen} onClose={handleClose} ref={windowRefs}/>
          <Window windowName="Notas1" isOpen={isOpen} onClose={handleClose} ref={windowRefs} color={"bg-accent"}/>
      </div>
    </>
  );
}
