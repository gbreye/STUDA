import { Draggable } from "./hooks/Draggable";
import { getCode } from "./hooks/ParseJson";
import { HtmlRunner } from "./HtmlRunner";
import { useRef, useState, useImperativeHandle } from "react";

const COLOR_MAP = {
  Primary: "bg-primary",
  Blue: "bg-blue",
};

const stopDrag = (e) => e.stopPropagation();

export function Window({ windowName, color, ref, onClose, html, js }) {
  const [open, setIsOpen] = useState(false);

  useImperativeHandle(ref, () => ({
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    toggle: () => setIsOpen((prev) => !prev),
  }));

  const isColor = color ? color : "bg-primary";

  return (
    <Draggable
      style={{
        display: open ? "flex" : "none",
        resize: "both",
        overflow: "auto",
        width: "50%",
        height: "50%",
        minWidth: 300,
        minHeight: 200,
      }}
      className={`hover-lift p-5 rounded-9 align-items-center justify-content-center flex-column ${isColor} bg-gradient show-entry shadow position-relative`}
    >
      <div className="navbar bg-transparent shadow-none handle position-absolute top-0 start-0 end-0 m-0 p-1 hover-lift d-flex justify-content-between">
        <h4 className="rounded-pill fg-black fw-semibold px-4 py-2 m-0 show-entry-text">
          {windowName}
        </h4>
        <button
          type="button"
          className="btn btn-danger rounded-pill d-flex align-items-center justify-content-center pop-hover"
          onMouseDown={stopDrag}
          onPointerDown={stopDrag}
          onClick={() => onClose(windowName)}
        >
          <i class="fa-solid fa-xmark" aria-hidden="true"></i>
        </button>
      </div>

      <div
        className="window-content overflow-hidden w-100 h-100"
        style={{ minHeight: 0, marginTop: "2.5rem" }}
        onMouseDown={stopDrag}
        onPointerDown={stopDrag}
      >
        <HtmlRunner html={html} js={js}/>
      </div>
    </Draggable>
  );
}




