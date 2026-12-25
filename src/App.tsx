import { useState } from 'react'
import './App.css'

import { Route, Routes } from 'react-router-dom'
// Compoonenets
import Home from "./Pages/Portfolio"
import Ripples from "./Pages/Ripples/index"
import Portfolio from './Pages/Portfolio'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    
        <Routes>
          <Route path='/' element={<Portfolio />}/>
          <Route path="/Ripples" element={<Ripples/>} />
        </Routes>
    </>
  )
}

export default App
