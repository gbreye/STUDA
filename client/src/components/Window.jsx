import { useState } from "react";
import { Draggable } from "./hooks/Draggable";
import { getNotes } from "./hooks/ParseJson";
import { HtmlRunner } from "./htmlRunner";

const COLOR_MAP = {
  Primary: "bg-primary",
  Blue: "bg-blue",
};

const stopDrag = (e) => e.stopPropagation();

export function Window({ windowName, color }) {
  const [isOpen, setIsOpen] = useState(true);
  const { htmlString, jsString } = getNotes();

  if (!isOpen) return null;

  const bgType = COLOR_MAP[color] ?? COLOR_MAP.Primary;

  return (
    <Draggable
      className={`hover-lift p-5 rounded-9 d-flex align-items-center justify-content-center flex-column ${bgType} bg-gradient show-entry shadow w-50 h-50 resizing-handle position-relative`}
    >
      <div className="navbar bg-transparent shadow-none handle position-absolute top-0 start-0 end-0 m- p-1 hover-lift d-flex justify-content-between">
        <h4 className="rounded-pill fg-black fw-semibold px-4 py-2 m-0 show-entry-text">
          {windowName}
        </h4>
        <button
          type="button"
          className="btn btn-danger rounded-pill d-flex align-items-center justify-content-center hover-lift"
          onMouseDown={stopDrag}
          onPointerDown={stopDrag}
          onClick={() => setIsOpen(false)}
        >
          Fechar
        </button>
      </div>

      <div
        className="window-content overflow-auto w-100 h-100"
        style={{ minHeight: 0, marginTop: "2.5rem" }}
        onMouseDown={stopDrag}
        onPointerDown={stopDrag}
      >
        <HtmlRunner html={htmlString} js={jsString}/>
      </div>
    </Draggable>
  );
}
