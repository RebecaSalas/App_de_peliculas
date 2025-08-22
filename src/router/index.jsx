import { BrowserRouter, Routes, Route } from "react-router-dom";

import Inicio from "../pages/Inicio";
import Populares from "../pages/Populares";
import Nuevas from "../pages/Nuevas";
import Buscar from "../pages/Buscar";
import Detalle from "../pages/Detalle";


function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Inicio />} />
        <Route path="/Populares" element={<Populares />} />
        <Route path="/Nuevas" element={<Nuevas />} />
        <Route path="/Buscar" element={<Buscar />} />
        <Route path="/Detalle/:id" element={<Detalle />} />
      </Routes>
    </BrowserRouter>
  );
}

export default AppRoutes;