import { useState } from 'react';
import { Draggable } from './hooks/Draggable';
import { getNotes } from './hooks/ParseJson';

function HtmlRenderer({ htmlString }) {
  return <div dangerouslySetInnerHTML={{ __html: htmlString }} />;
}

export function Window({ windowName, color }) {
  const { htmlString, jsString } = getNotes();
  const [isOpen, setIsOpen] = useState(true);

  if (isOpen == false) {
    return null;
  }

  const handleClose = () => {
    setIsOpen(!isOpen);
  }

  const cores = {
    Primary: 'bg-primary',
    Blue: 'bg-blue',
  };

  const type = cores[color] ?? 'bg-primary';

  return (
    <Draggable
      className={`hover-lift p-5 rounded-9 d-flex align-items-center justify-content-center flex-column ${type} bg-gradient show-entry shadow w-50 h-50 resizing-handle`}
    >
      <div className="d-flex align-items-center shadow-none handle fixed-top m-5 hover-lift">
        <button 
          className="btn btn-danger" 
          onClick={handleClose}
        >
          X
        </button>
        <h4 className="rounded-pill fg-black fw-semibold p-4 show-entry-text">
          {windowName}
        </h4>
      </div>
    </Draggable>
  );
}

