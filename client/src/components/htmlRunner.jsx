import { useEffect, useRef } from "react";


export function HtmlRunner({ html, js }) {
  const srcDoc = `<!doctype html>
<html style="color-scheme: normal">
<head>
<meta charset="utf-8">
<meta name="color-scheme" content="normal">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.3/dist/css/bootstrap.min.css">
<link href="https://fonts.cdnfonts.com/css/zt-nature" rel="stylesheet">
<style>
  :root{color-scheme:normal; --bs-body-font-family:ZT Nature}

  html,body{height:100%;margin:0;background:transparent !important}
</style>
</head>
<body>
${html}
<script>
const root = document.body;
(async () => {
${js.replace(/<\/script/gi, "<\\/script")}
})().catch((err) => console.error("Erro no módulo:", err));
</script>
</body>
</html>`;

//Basicamente cria a estrutura do html e repassa pro iframe

  return (
    <iframe
      srcDoc={srcDoc}
      sandbox="allow-scripts allow-modals"
      style={{
        width: "100%",
        height: "100%",
        border: 0,
        colorScheme: "normal",
        background: "transparent",
      }}
    />
  );
} //