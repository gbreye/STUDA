import { useZoom } from "./context/ZoomContext";
import { getCode } from "./hooks/ParseJson";

export function TaskBar({ handleSwitchApp }) {
  const { zoom, setZoom } = useZoom();
  const arrApp = getCode();

  const rawApps = localStorage.getItem("Apps");
  const appsList = rawApps ? JSON.parse(rawApps) : [];

  const handleClickPlus = () => {
    console.log("a");
    setZoom(Math.round((zoom + 0.1) * 10) / 10);
  };

  const handleClickMinus = () => {
    setZoom(Math.round((zoom - 0.1) * 10) / 10);
    console.log(zoom);
  };

  return (
    <nav className=" p-4 fixed-bottom shadow">
      <div className="d-flex container-fluid justify-content-between align-items-center">
        <div className="d-flex gap-3 p-4 rounded-pill back-blur">
          {arrApp.map((app) => (
                  <button onClick={() => handleSwitchApp(app.name)} className={`btn btn-warning pop-hover `}>{app.name}</button>
          ))}
          {appsList.map((app) => (
                  <button onClick={() => handleSwitchApp(app.name)} className="btn btn-warning pop-hover">{app.name}</button>
          ))}
        </div>
        <div className="d-flex gap-3 back p-4 rounded-pill back-blur">
          <button
            type="button"
            className="btn btn-warning pop-hover rounded-pill"
            onClick={handleClickPlus}
          >
            <i class="fa-solid fa-plus"></i>
          </button>
          <button
            type="button"
            className="btn btn-warning pop-hover rounded-pill"
            onClick={handleClickMinus}
          >
            <i class="fa-solid fa-minus"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}
