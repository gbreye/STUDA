import { useState } from 'react'
import { Header } from './components/Header'
import { TaskBar } from './components/Taskbar'
import { MainShell } from './components/Main-shell'
import { ZoomProvider } from './components/context/ZoomContext'
import {DotGrid} from './components/DotGrid'

function App() {


  return (
    <>
      <Header></Header>
      <DotGrid></DotGrid>
      <ZoomProvider>
          <MainShell></MainShell>
          <TaskBar></TaskBar>
      </ZoomProvider>
    </>
  )
}

export default App
