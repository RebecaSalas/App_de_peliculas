import { obtenerPopulares } from "../api/peliculas";
import { usePeliculasPorTipo } from "./usePeliculasPorTipo";

/**
 * Hook para películas populares.
 * @param {number} paginaActual - Página a consultar.
 * @returns {object} { peliculas, loading, error, totalPaginas }
 */
export function usePeliculasPopulares(paginaActual) {
    return usePeliculasPorTipo(paginaActual, obtenerPopulares);
}