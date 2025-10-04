import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home/Home";
import Estoque from "./pages/Estoque/Estoque";
import Ferramentas from "./pages/Ferramentas/Ferramentas";
import Equipamentos from "./pages/Equipamentos/Equipamentos";
import Relatorios from "./pages/Relatorios/Relatorios";
import Config from "./pages/Config/Config";

function App() {
  return (
    <div className="app">
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/estoque" element={<Estoque />} />
          <Route path="/ferramentas" element={<Ferramentas />} />
          <Route path="/equipamentos" element={<Equipamentos />} />
          <Route path="/relatorios" element={<Relatorios />} />
          <Route path="/config" element={<Config />} />
        </Routes>
      </main>
      <Footer />
    </div>
  );
}

export default App;
