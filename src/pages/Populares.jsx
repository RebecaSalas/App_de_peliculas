import { useState } from "react";
import { usePeliculasPopulares } from "../hooks/usePeliculasPopulares";
import Paginacion from "../components/Paginacion";
import PeliculaCard from "../components/PeliculaCard";

const Populares = () => {
  const [paginaActual, setPaginaActual] = useState(1);
  const { peliculas, loading, error, totalPaginas } = usePeliculasPopulares(paginaActual);

  const sinResultados = !loading && peliculas.length === 0 && !error;

  return (
    <section className="pb-24">
      <h2 className="text-2xl text-center font-bold mb-6">Populares</h2>

      {/* Estado de carga */}
      {loading && (
        <div className="flex items-center justify-center py-10 gap-3">
          {/* Puntos animados */}
          <div className="flex space-x-1">
            <span className="h-2.5 w-2.5 bg-blue-500 rounded-full animate-bounce"></span>
            <span className="h-2.5 w-2.5 bg-blue-400 rounded-full animate-bounce [animation-delay:150ms]"></span>
            <span className="h-2.5 w-2.5 bg-blue-300 rounded-full animate-bounce [animation-delay:300ms]"></span>
          </div>
          {/* Texto */}
          <span className="text-gray-600 font-medium">Cargando...</span>
        </div>
      )}

      {/* Error */}
      {!loading && error && (
        <p className="text-red-500 text-center">{error}</p>
      )}

      {/* Sin resultados */}
      {sinResultados && (
        <p className="text-gray-400 text-center py-10">No hay más películas para mostrar.</p>
      )}

      {/* Lista de películas */}
      {!loading && peliculas.length > 0 && (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center px-2 sm:px-4">
          {peliculas.map((peli) => (
            <PeliculaCard key={peli.id} peli={peli} />
          ))}
        </div>
      )}

      {/* Paginación */}
      {!loading && totalPaginas > 1 && (
        <div className="mt-8 flex justify-center">
          <Paginacion
            currentPage={paginaActual}
            totalPages={totalPaginas}
            onPageChange={(nuevaPagina) => setPaginaActual(nuevaPagina)}
          />
        </div>
      )}
    </section>
  );
};

export default Populares;