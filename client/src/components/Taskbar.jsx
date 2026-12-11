import { useZoom } from './context/ZoomContext';
import { getCode } from './hooks/ParseJson';

export function TaskBar({ handleSwitchApp }) {
  const { zoom, setZoom } = useZoom();
  const arrApp = getCode();
  const rawApps = localStorage.getItem('Apps');
  const appsList = rawApps ? JSON.parse(rawApps) : [];

  const handleClickPlus = () => {
    console.log('a');
    setZoom(Math.round((zoom + 0.1) * 10) / 10);
  };

  const handleClickMinus = () => {
    setZoom(Math.round((zoom - 0.1) * 10) / 10);
    console.log(zoom);
  };

  return (
    <nav className="p-2 p-md-4 fixed-bottom shadow m-3">
      <div className="d-flex container-fluid justify-content-between align-items-center gap-2 gap-md-3">
        <div
          className="d-flex align-items-center gap-2 gap-md-3 px-3 py-2 p-md-4 rounded-pill back-blur overflow-x-auto flex-nowrap"
          style={{ scrollbarWidth: 'none' }}
        >
          {arrApp.map((app) => (
            <button
              onClick={() => handleSwitchApp(app.name)}
              className="btn btn-warning btn-sm pop-hover text-nowrap flex-shrink-0"
            >
              {app.name}
            </button>
          ))}
          {appsList.map((app) => (
            <button
              onClick={() => handleSwitchApp(app.name)}
              className="btn btn-warning btn-sm pop-hover text-nowrap flex-shrink-0"
            >
              {app.name}
            </button>
          ))}
        </div>

        <div className="d-flex align-items-center gap-2 gap-md-3 px-3 py-2 p-md-4 rounded-pill back-blur flex-shrink-0">
          <button
            type="button"
            className="btn btn-warning btn-sm pop-hover rounded-pill"
            onClick={handleClickPlus}
          >
            <i className="fa-solid fa-plus"></i>
          </button>
          <button
            type="button"
            className="btn btn-warning btn-sm pop-hover rounded-pill"
            onClick={handleClickMinus}
          >
            <i className="fa-solid fa-minus"></i>
          </button>
        </div>
      </div>
    </nav>
  );
}
