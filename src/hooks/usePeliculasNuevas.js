import { obtenerNuevas } from "../api/peliculas"; // Importa la función para obtener películas nuevas
import { usePeliculasPorTipo } from "./usePeliculasPorTipo"; // Importa el hook genérico para obtener películas por tipo

export function usePeliculasNuevas(paginaActual) {
    return usePeliculasPorTipo(paginaActual, obtenerNuevas);
}
