import { useState } from "react";

export default function AddModule({ isOpen, onClose }) {
  const [app, setApp] = useState(null);

  if (!isOpen) return null;

  async function handleFile(e) {
  const file = e.target.files?.[0];
  if (!file) {
    setApp(null);
    return;
  }

  try {
    const text = await file.text();
    const parsedApp = JSON.parse(text);

    if (!parsedApp || typeof parsedApp !== "object" || Array.isArray(parsedApp)) {
      throw new Error("erro, o arquivo nao possui objeto valido");
    }

    setApp(parsedApp);
  } catch (error) {
    setApp(null);
    alert("Erro ao ler JSON: " + error.message);
  }
}

function handleSave() {
  if (!app) return;

  const rawApps = localStorage.getItem("Apps");
  const appsList = rawApps ? JSON.parse(rawApps) : [];

  const existingIndex = appsList.findIndex((item) => item.name === app.name);
  if (existingIndex !== -1) {
    appsList[existingIndex] = app; 
  } else {
    appsList.push(app); 
  }

  localStorage.setItem("Apps", JSON.stringify(appsList));
  setApp(null);
  onClose();
}

  return (
    <div className="position-fixed top-0 start-0 vw-100 vh-100 d-flex align-items-center justify-content-center blur-popup-shell z-3 ">
      <div
        className="hover-lift p-5 bg-gradient gap-3 rounded-9 d-flex align-items-center justify-content-center flex-column bg-info show-entry"
        style={{ width: 500, height: 500 }}
      >
        <h1 className="bg-light fg-black fs-2 p-3 show-entry-text">
          Adicionar App
        </h1>
        <p className="fg-black show-entry-text text-wrap">
          Para adicionar o seu app, escolha o arquivo. Os arquivos de apps STUDA
          devem estar em JSON
        </p>
        <input
          type="file"
          accept=".json, application/json"
          className="form-control"
          id="customFile"
          onChange={handleFile}
        />
        <div className="d-flex gap-3 flex-row align-items-center justify-content-center">
            <button
          className="btn btn-primary show-entry-text pop-hover border-none"
          onClick={handleSave}
          disabled={!app}
        >
          Salvar
        </button>
        <button
          className="btn btn-primary show-entry-text pop-hover"
          onClick={onClose}
        >
          <i className="fa-solid fa-xmark"></i> Fechar
        </button>
        </div>
      </div>
    </div>
  );
}
