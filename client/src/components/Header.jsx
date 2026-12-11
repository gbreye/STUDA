
import { useState } from "react";
import Popup from "./Popup";
import AddModule from "./AddModule";

export function Header() {
  const [isOpenAbout, setIsOpen] = useState(false);
  const [isOpenModule, setIsOpenModule] = useState(false);

  const handleClose = () => {
    setIsOpen(false);
  };

  const handleCloseModule = () => {
    setIsOpenModule(false);
  };

  const openPopup = () => {
    setIsOpen(true);
  };
  return (
    <header className="navbar navbar-expand bg-gradient bg-transparent px-3 py-2 z-3 show-entry clipped-glass">
      <div className="container-fluid">
        <img
          src="../../public/Documento.png"
          className="pop-hover"
          alt=""
          width="150"
          height="75"
        />
        <ul
          className="navbar-nav flex-row flex-nowrap overflow-x-auto gap-3 ms-auto mb-0 show-entry-text px-3 py-2"
          style={{ scrollbarWidth: "none" }}
        >
          <li className="nav-item flex-shrink-0">
            <a
              className="nav-link active pop-hover text-nowrap"
              aria-current="page"
              href="#"
            >
              Dashboard
            </a>
          </li>
          <li className="nav-item flex-shrink-0">
            <a
              className="nav-link  pop-hover text-nowrap"
              href="#"
              onClick={() => setIsOpenModule(true)}
            >
              Adicionar Apps
            </a>
          </li>
          <li className="nav-item flex-shrink-0">
            <a
              className="nav-link pop-hover text-nowrap"
              href="#"
              onClick={openPopup}
            >
              Sobre
            </a>
          </li>
        </ul>
      </div>
      <Popup
        isOpen={isOpenAbout}
        onClose={handleClose}
        Title={"Sobre"}
        Type={"Warning"}
        Content={
          "O STUDA é um app para estudantes onde você escolhe o seu ambiente de estudos, incluindo, seus proprios apps! Utilize os apps padrão ou adicione os seus proprios e monte seu ambiente!"
        }
      ></Popup>
      <AddModule isOpen={isOpenModule} onClose={handleCloseModule} />
    </header>
  );
}
