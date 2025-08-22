import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Header from "./components/Header";
import Footer from "./components/Footer";

import Inicio from "./pages/Inicio";
import Populares from "./pages/Populares";
import Nuevas from "./pages/Nuevas";
import Buscar from "./pages/Buscar";
import Detalle from "./pages/Detalle";
import { FavoritosProvider } from "./context/FavoritosContext"; // Importa el contexto de favoritos

function App() {
  return (
    <FavoritosProvider> {/*Envuelve toda la app */}
      <BrowserRouter>
        <div className="min-h-screen flex flex-col bg-[#fff0f3] text-black">
          <Header />

          <main className="flex-grow px-4 sm:px-6 md:px-8 pt-4">
            <Routes>
              <Route path="/" element={<Navigate to="/inicio" />} />
              <Route path="/inicio" element={<Inicio />} />
              <Route path="/populares" element={<Populares />} />
              <Route path="/nuevas" element={<Nuevas />} />
              <Route path="/buscar" element={<Buscar />} />
              <Route path="/detalle/:id" element={<Detalle />} />
              <Route
                path="*"
                element={
                  <div className="p-4 text-center text-red-500">
                    <h2 className="text-xl font-bold mb-2">Página no encontrada</h2>
                    <p>La ruta que estás buscando no existe.</p>
                  </div>
                }
              />
            </Routes>
          </main>

          <Footer />
        </div>
      </BrowserRouter>
    </FavoritosProvider>
  );
}

export default App;