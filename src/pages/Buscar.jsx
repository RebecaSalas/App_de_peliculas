import { useSearchParams } from "react-router-dom";
import { useBuscarPeliculas } from "../hooks/useBuscarPeliculas";
import PeliculaCard from "../components/PeliculaCard";

const Buscar = () => {
    const [searchParams, setSearchParams] = useSearchParams(); // Parámetros de búsqueda
    const query = searchParams.get("q") || ""; // Obtiene el query de búsqueda
    const { sugerencias, resultados } = useBuscarPeliculas(query); // Hook personalizado para buscar películas

    return (
        <section className="pb-24 max-w-5xl mx-auto px-4">
            <h2 className="text-2xl text-center font-bold mb-6">
                Busca tu Película
            </h2>

            <input
                type="text"
                placeholder="Escribí el nombre de tu película"
                value={query}
                onChange={(e) => setSearchParams({ q: e.target.value })}
                className="w-full p-2 border border-red-300 rounded mb-6 text-black"
            />

            {sugerencias.length > 0 && (
                <>
                    <h3 className="text-lg font-semibold mb-2">Sugerencias</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4 justify-items-center mb-8">
                        {sugerencias.map((peli) => (
                            <PeliculaCard key={peli.id} peli={peli} />
                        ))}
                    </div>
                </>
            )}

            {resultados.length > 0 && (
                <>
                    <h3 className="text-lg font-semibold mb-2">Resultados</h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4 justify-items-center">
                        {resultados.map((peli) => (
                            <PeliculaCard key={peli.id} peli={peli} />
                        ))}
                    </div>
                </>
            )}

            {query.length > 2 && resultados.length === 0 && (
                <p className="text-yellow-500 text-center mt-4">
                    No se encontraron resultados.
                </p>
            )}
        </section>
    );
};

export default Buscar;
