import { useEffect, useState } from "react";

/**
 * Hook para obtener películas según parámetro dinámico.
 * @param {number|string} parametro - Página, ID o texto.
 * @param {function} fetcher - Función que consulta la API.
 * @returns {object} { peliculas, loading, error, totalPaginas }
 */
export function usePeliculasPorTipo(parametro, fetcher) {
  const [peliculas, setPeliculas] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [totalPaginas, setTotalPaginas] = useState(1);

  useEffect(() => {
    const cargar = async () => {
      setPeliculas([]); // Limpia resultados anteriores
      setError(null);   // Reinicia errores
      setLoading(true); // Activa estado de carga

      try {
        const data = await fetcher(parametro);

        const resultados = Array.isArray(data?.results)
          ? data.results
          : Array.isArray(data)
          ? data
          : [];

        setPeliculas(resultados); // Guarda resultados
        setTotalPaginas(data?.total_pages || 1); // Total de páginas
      } catch (err) {
        console.error(err);
        setError("Hubo un problema al buscar las películas."); // Manejo de error
      } finally {
        setLoading(false); // Finaliza carga
        window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll al inicio
      }
    };

    if (parametro !== undefined && parametro !== null) cargar(); // Ejecuta si hay parámetro
  }, [parametro, fetcher]);

  return { peliculas, loading, error, totalPaginas };
}