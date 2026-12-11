import {createContext, useContext, useState} from 'react';

//cria um contexto para o zoom, que pode ser usado em qualquer componente filho
const ZoomContext = createContext(null);

//ou seja basicamente cria o zoom que dá pra usar e ser ativado de qualquer componente, isso tbm o wrapper

export const ZoomProvider = ({ children }) => {
  const [zoom, setZoom] = useState(1);
  if(zoom < 0.1) setZoom(0.1);
  if(zoom > 2) setZoom(2);
  return (
    <ZoomContext.Provider value={{ zoom, setZoom }}>
      {children}
    </ZoomContext.Provider>
  );
}

export const useZoom = () => useContext(ZoomContext);