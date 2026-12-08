
import { useZoom } from "./context/ZoomContext";

export function TaskBar({handleSwitchApp}) {
  const {zoom, setZoom} = useZoom();

  const handleClickPlus = () => {
    console.log("a")
    setZoom(Math.round((zoom + 0.1) * 10) / 10);
  }

  const handleClickMinus = () => {
    setZoom(Math.round((zoom - 0.1) * 10) / 10);
  }

  return (
    <nav className="navbar p-4 fixed-bottom bg-transparent shadow">
      <div className="container-fluid">
        <button type="button" className="btn btn-warning hover-lift" onClick={() => handleSwitchApp("Notas")}>
          Notas
        </button>

        <button type="button" className="btn btn-warning hover-lift" onClick={() => handleSwitchApp("Notas1")}>
          Notas1
        </button>
        <button type="button" className="btn btn-warning hover-lift" onClick={handleClickPlus}>
          +
        </button>
        <button type="button" className="btn btn-warning hover-lift" onClick={handleClickMinus}>
          -
        </button>
      </div>
    </nav>
  );
}
