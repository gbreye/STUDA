import { useEffect, useRef } from "react";

export function HtmlRunner({ html, js }) {
  const ref = useRef(null);

  useEffect(() => {
    if (!js || !ref.current) return;

    try {
      const cleanup = new Function("root", js)(ref.current);
      return typeof cleanup === "function" ? cleanup : undefined;
    } catch (err) {
      console.error("Erro no js:", err);
    }
  }, [html, js]);

  return <div ref={ref} style={{ height: "100%" }} dangerouslySetInnerHTML={{ __html: html }} />;
}