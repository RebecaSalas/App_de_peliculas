import { useState } from "react";
import { usePeliculasNuevas } from "../hooks/usePeliculasNuevas";
import Paginacion from "../components/Paginacion";
import PeliculaCard from "../components/PeliculaCard";

const Nuevas = () => {
  const [paginaActual, setPaginaActual] = useState(1);
  const { peliculas, loading, error, totalPaginas } = usePeliculasNuevas(paginaActual);

  if (loading) return <p className="p-4">Cargando...</p>;
  if (error) return <p className="p-4 text-red-500">Error al cargar.</p>;

  return (
    <section className="pb-24">
      <h2 className="text-2xl text-center font-bold mb-6">Últimos lanzamientos</h2>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center px-2 sm:px-4">
        {peliculas.map((peli) => (
          <PeliculaCard key={peli.id} peli={peli} />
        ))}
      </div>

      <div className="mt-8 flex justify-center">
        <Paginacion
          currentPage={paginaActual}
          totalPages={totalPaginas}
          onPageChange={(nuevaPagina) => setPaginaActual(nuevaPagina)}
        />
      </div>
    </section>
  );
};

export default Nuevas;