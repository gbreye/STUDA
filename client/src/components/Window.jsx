import { Draggable } from "./hooks/Draggable";
import { getNotes } from "./hooks/ParseJson";

function HtmlRenderer({ htmlString }) {
  return <div dangerouslySetInnerHTML={{ __html: htmlString }} />;
}

export function Window({ windowName, color }) {
  const { htmlString, jsString } = getNotes();

  const cores = {
    Primary: "bg-primary",
    Blue: "bg-blue",
  };

  const type = cores[color] ?? "bg-primary";

  return (
    <Draggable
      className={`hover-lift p-5 bg-primary rounded-9 d-flex align-items-center justify-content-center flex-column ${type} bg-gradient show-entry shadow`}
    >
      <div className="handle">
        <h4 className="fg-black rounded-pill p-3">{windowName}</h4>
      </div>
      <HtmlRenderer htmlString={htmlString} />
    </Draggable>
  );
}
