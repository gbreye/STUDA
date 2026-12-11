import { useEffect, useMemo, useRef } from "react";

const FONT_FAMILY = '"ZT Nature", system-ui, sans-serif';
//vamos lá, basicamente os dados são salvos via postMensage atraves do navegador, permitindo que seja usado de foram anonima
// pra ser seguro e não se tornar um cross-site-scripting se usa um Iframe isolando o codigo e pra permitir que os dados seja salv
//criamos um argumento uma bridge com get e set de dados para salvar e buscar esses ou seja, pra usar é store.get() e store.set()
const BRIDGE = `
const __pending = {};
const store = {
  get: (k) => new Promise((res) => {
    const id = Math.random().toString(36).slice(2);
    __pending[id] = res;
    parent.postMessage({ type: "get", id, key: k }, "*");
  }),
  set: (k, v) => parent.postMessage({ type: "set", key: k, value: v }, "*"),
};
addEventListener("message", (e) => {
  if (e.data && e.data.type === "value") {
    const r = __pending[e.data.id];
    if (r) { r(e.data.value); delete __pending[e.data.id]; }
  }
});
`; //bridge pra poder salvar os dados isolados no iframe do bagulho (NÃO RETIRAR)

const buildDoc = (html, js) => `<!doctype html>
<html style="color-scheme: normal">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="normal">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<link rel="stylesheet" href="https://fonts.cdnfonts.com/css/zt-nature">
<link rel='stylesheet' href='https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css'>
<style>
  :root{color-scheme:normal;--bs-body-font-family:${FONT_FAMILY}}
  html,body{height:100%;margin:0;background:transparent !important;font-family:${FONT_FAMILY}}
  button,input,select,textarea{font-family:inherit}
</style>
</head>
<body>
${html}
<script>
const root = document.body;
${BRIDGE}
(async () => {
${js.replace(/<\/script/gi, "<\\/script")}
})().catch((err) => console.error("Erro no módulo:", err));
</script>
</body>
</html>`;

// Cria a estrutura do html e repassa pro iframe
export function HtmlRunner({ html, js, moduleId = "default",  }) {
  const ref = useRef(null);
  const srcDoc = useMemo(() => buildDoc(html ?? "", js ?? ""), [html, js]);


  useEffect(() => {
    const onMessage = (e) => {
      if (e.source !== ref.current?.contentWindow) return;
      const { type, id, key, value } = e.data || {};
      if (typeof key !== "string") return;
      const k = `mod:${moduleId}:${key}`;

      if (type === "get") {
        e.source.postMessage(
          { type: "value", id, value: localStorage.getItem(k) },
          "*"
        );
      } else if (type === "set" && typeof value === "string" && value.length < 1_000_000) {
        localStorage.setItem(k, value);
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, [moduleId]);

  return (
    <iframe
      ref={ref}
      title={moduleId}
      srcDoc={srcDoc}
      sandbox="allow-scripts allow-modals allow-presentation allow-popups allow-same-origin"
      style={{
        width: "100%",
        height: "100%",
        minHeight: 300,
        border: 0,
        colorScheme: "normal",
        background: "transparent",
        overflow: "hidden"
      }}
    />
  );
}