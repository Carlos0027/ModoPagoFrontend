import ModoPago from "./components/ModoPago"
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import CrearModoPago from "./components/CrearModoPago"
import ActualizarModoPago from "./components/ActualizarModoPago"
import './App.css'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<ModoPago />} />
        <Route path="/crear" element={<CrearModoPago />} />
        <Route path="/actualizar/:id" element={<ActualizarModoPago />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App