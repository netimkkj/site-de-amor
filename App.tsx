import { BrowserRouter, Routes, Route } from "react-router-dom"
import Home from "./pages/Home"
import Raspadinha from "./pages/Raspadinha"

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/raspadinha" element={<Raspadinha />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
