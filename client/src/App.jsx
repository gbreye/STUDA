import { useState } from 'react'
import { Header } from './components/Header'

import { MainShell } from './components/Main-shell'
import { ZoomProvider } from './components/context/ZoomContext'
import Popup from './components/Popup'

function App() {
 const [isOpen, setIsOpen] = useState(true);

 const handleClose = () => {
    setIsOpen(false);
  }

  //<Popup isOpen={isOpen} onClose={handleClose} Title={"Atenção!"} Type={"Primary"} Content={"O STUDA ainda está em desenvolvimento! Obrigado por utilizar!"}></Popup>

  return (
    <>
    <div className="dot-grid vw-100 vh-100">
      <Header></Header>
      <ZoomProvider>
          <MainShell></MainShell>
      </ZoomProvider>
      </div>
    </>
    
  )
}

export default App
