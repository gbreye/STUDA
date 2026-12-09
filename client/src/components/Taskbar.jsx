import { useZoom } from "./context/ZoomContext";
import { getCode } from "./hooks/ParseJson";

export function TaskBar({ handleSwitchApp }) {
  const { zoom, setZoom } = useZoom();
  const arrApp = getCode();

  const handleClickPlus = () => {
    console.log("a");
    setZoom(Math.round((zoom + 0.1) * 10) / 10);
  };

  const handleClickMinus = () => {
    setZoom(Math.round((zoom - 0.1) * 10) / 10);
  };

  return (
    <nav className=" p-4 fixed-bottom shadow">
      <div className="d-flex container-fluid justify-content-between align-items-center">
        <div className="d-flex gap-3">
          {arrApp.map((app) => (
                  <button onClick={() => handleSwitchApp(app.name)} className="btn btn-warning">{app.name}</button>
          ))}
        </div>
        <div>
          <button
            type="button"
            className="btn btn-warning hover-lift"
            onClick={handleClickPlus}
          >
            +
          </button>
          <button
            type="button"
            className="btn btn-warning hover-lift"
            onClick={handleClickMinus}
          >
            -
          </button>
        </div>
      </div>
    </nav>
  );
}
