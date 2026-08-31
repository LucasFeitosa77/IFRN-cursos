import { Routes, Route, Link } from "react-router-dom";
import Home from "./pages/Home";
import Informatica from "./pages/Informatica";
import Alimentos from "./pages/Alimentos";
import Apicultura from "./pages/Apicultura";
import NaoEncontrada from "./pages/NaoEncontrada";  

function App() {
  return (
    <div className="App">
      <nav>
        <div>
          <Link className="link" to="/">Início</Link>
        </div>
        <div>
          <Link className="link" to="/informatica">Informática</Link>
        </div>
        <div>
          <Link className="link" to="/alimentos">Alimentos</Link>
        </div>
        <div>
          <Link className="link" to="/apicultura">Apicultura</Link>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/informatica" element={<Informatica />} />
        <Route path="/alimentos" element={<Alimentos />} />
        <Route path="/apicultura" element={<Apicultura />} />
        <Route path="*" element={<NaoEncontrada />} />
      </Routes>
    </div>
  )
}

export default App