import { useState } from "react";
import { Draggable } from "./hooks/Draggable";
import { getNotes } from "./hooks/ParseJson";

function HtmlRenderer({ htmlString }) {
  return <div dangerouslySetInnerHTML={{ __html: htmlString }} />;
}

export function Window({ windowName, color, isWindowOpen }) {
  const { htmlString, jsString } = getNotes();
  const [isOpen, setIsOpen] = useState(true);
  isWindowOpen = isOpen
  if (isOpen == false) {
    return null;
  }

  const handleClose = () => {
    setIsOpen(!isOpen);
  };

  const cores = {
    Primary: "bg-primary",
    Blue: "bg-blue",
  };

  const type = cores[color] ?? "bg-primary";

  return (
    <Draggable
      className={`hover-lift p-5 rounded-9 d-flex align-items-center justify-content-center flex-column ${type} bg-gradient show-entry shadow w-50 h-50 resizing-handle`}
    >
      <div className="navbar bg-transparent shadow-none handle fixed-top m-5 hover-lift">
        <h4 className="rounded-pill fg-black fw-semibold p-4 show-entry-text">
          {windowName}
        </h4>
        <button
        className="btn btn-danger rounded-pill d-flex align-items-center justify-content-center"
        onMouseDown={(e) => e.stopPropagation()}
        onPointerDown={(e) => e.stopPropagation()}
        onClick={handleClose}
      >
        Fechar
      </button>
      </div>
    </Draggable>
  );
}
