import { useState, useEffect } from "react"; // Importa hooks de React

// Importa funciones de la API de películas
import {
    obtenerPopulares,
    obtenerMejorPuntuadas,
    obtenerRecomendadas,
    obtenerNuevas,
} from "../api/peliculas";

/**
 * Hook que carga listas de películas y deriva destacadas.
 */
export function usePeliculas() {
    const [populares, setPopulares] = useState([]);
    const [mejorPuntuadas, setMejorPuntuadas] = useState([]);
    const [recomendadas, setRecomendadas] = useState([]);
    const [nuevas, setNuevas] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const cargarPeliculas = async () => {
            setLoading(true);
            try {
                const [pop, punt, recom, cartelera] = await Promise.all([
                    obtenerPopulares(),
                    obtenerMejorPuntuadas(),
                    obtenerRecomendadas(550), // restaurado
                    obtenerNuevas(),
                ]);

                setPopulares(Array.isArray(pop?.results) ? pop.results : []);
                setMejorPuntuadas(Array.isArray(punt?.results) ? punt.results : []);
                setRecomendadas(Array.isArray(recom?.results) ? recom.results : []);
                setNuevas(Array.isArray(cartelera?.results) ? cartelera.results : []);
            } catch (error) {
                console.error("Error al cargar películas:", error);
                setPopulares([]);
                setMejorPuntuadas([]);
                setRecomendadas([]);
                setNuevas([]);
            } finally {
                setLoading(false);
            }
        };

        cargarPeliculas();
    }, []);

    // Extraer destacadas desde cartelera
    const destacadas = nuevas
        .filter(
            (p) =>
                p.vote_average >= 7 &&
                p.backdrop_path &&
                p.overview &&
                p.overview.length > 30
        )
        .slice(0, 5);

    return {
        populares, 
        mejorPuntuadas, 
        recomendadas, 
        nuevas,
        destacadas, 
        loading,
    };
}