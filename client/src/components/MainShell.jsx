import { useState, useRef } from 'react';
import { Window } from './Window';
import { useZoom } from './context/ZoomContext';
import { TaskBar } from './Taskbar';
import { getNotes } from './hooks/ParseJson'

export function MainShell() {
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const { zoom } = useZoom();
  const {name, html, js} = getNotes();

  console.log(name, html, js)

  const windowRefs = useRef({});

  const setWindowRef = (windowName) => (el) => {
    if (el) {
      windowRefs.current[windowName] = el;
    } else {
      delete windowRefs.current[windowName];
    }
  };

  const handleClose = (windowName) => {
    console.log('click', windowName);
    windowRefs.current[windowName]?.close();
  };

  const handleToogle = (windowName) => {
    console.log('click', windowName);
    windowRefs.current[windowName]?.toggle();
  }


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
      <TaskBar handleSwitchApp={handleToogle} />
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
        className="hover-lift d-flex align-items-center justify-content-center shadow-none"
      >
          <Window windowName="Notas"  onClose={handleClose} ref={setWindowRef("Notas")}/>
          <Window windowName="Notas1" onClose={handleClose} ref={setWindowRef("Notas1")} color={"bg-blue"}/>
          <Window windowName="Notas2" onClose={handleClose} ref={setWindowRef("Notas2")} color={"bg-accent"}/>
      </div>
    </>
  );
}
