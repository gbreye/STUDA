import React, { useState, useMemo } from 'react';
import { Draggable } from './hooks/Draggable';
import { getNotes } from './hooks/ParseJson';
import parse from 'html-react-parser';

const COLOR_MAP = {
  Primary: 'bg-primary',
  Blue: 'bg-blue',
};

export function Window({ windowName, color }) {
  const [isOpen, setIsOpen] = useState(true);
  const { htmlString } = getNotes();

  const parsedContent = useMemo(() => {
    return htmlString ? parse(htmlString) : null;
  }, [htmlString]);

  if (!isOpen) return null;

  const bgType = COLOR_MAP[color] ?? 'bg-primary';

  return (
    <Draggable
      className={`hover-lift p-5 rounded-9 d-flex align-items-center justify-content-center flex-column ${bgType} bg-gradient show-entry shadow w-50 h-50 resizing-handle position-relative`}
    >
      <div className="navbar bg-transparent shadow-none handle position-absolute top-0 start-0 end-0 m-3 hover-lift d-flex justify-content-between">
        <h4 className="rounded-pill fg-black fw-semibold px-4 py-2 m-0 show-entry-text">
          {windowName}
        </h4>
        <button
          type="button"
          className="btn btn-danger rounded-pill d-flex align-items-center justify-content-center"
          onMouseDown={(e) => e.stopPropagation()}
          onPointerDown={(e) => e.stopPropagation()}
          onClick={() => setIsOpen(false)}
        >
          Fechar
        </button>
      </div>

      <div className="window-content mt-5 overflow-auto w-100">
        {parsedContent}
      </div>
    </Draggable>
  );
}