import { useState, useMemo } from "react";
import { Draggable } from "./hooks/Draggable";
import { getNotes } from "./hooks/ParseJson";
import * as Babel from "@babel/standalone";

function compilarJSX(code) {
  try {
    const resultado = Babel.transform(code, { presets: ["react"] });
    return { codigo: resultado.code, erro: null };
  } catch (err) {
    return { codigo: null, erro: err.message };
  }
}

export function Window({ windowName, color }) {
  const { htmlString, jsString } = getNotes();
  const [isOpen, setIsOpen] = useState(true);

  const { element, erro } = useMemo(() => {
    const { codigo, erro } = compilarJSX(htmlString);
    if (erro) return { element: null, erro };
    try {
      const createComp = new Function("React", `return (${codigo.replace(/;\s*$/, "")})`);
      return { element: createComp(React), erro: null };
    } catch (e) {
      return { element: null, erro: e.message };
    }
  }, [htmlString]);

  if (!isOpen) return null;

  const cores = { Primary: "bg-primary", Blue: "bg-blue" };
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
          onClick={() => setIsOpen(false)}
        >
          Fechar
        </button>
      </div>

      <div className="w-100 h-100 overflow-auto">
        {erro ? <pre className="text-danger">{erro}</pre> : element}
      </div>
    </Draggable>
  );
}