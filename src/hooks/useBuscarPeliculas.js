import { useState, useEffect } from "react"; // Importa hooks de React
import api from "../api/tmdb"; // Importa instancia de API configurada

export function useBuscarPeliculas(query) {
    const [sugerencias, setSugerencias] = useState([]); // Películas para autocompletar
    const [resultados, setResultados] = useState([]); // Resultados completos

    useEffect(() => {
        const buscar = async () => {
            try {
                const res = await api.get("/search/movie", {
                    params: { query },
                });
                const data = res.data;

                // Sugerencias limitadas a 4
                setSugerencias(data.results.slice(0, 4));

                // Resultados completos si el query tiene más de 2 caracteres
                setResultados(
                    query.length > 2 ? data.results.slice(0, 20) : []
                );
            } catch {
                // Limpia en caso de error
                setSugerencias([]);
                setResultados([]);
            }
        };

        // Ejecuta búsqueda si el query tiene al menos 2 caracteres
        if (query.length > 1) {
            buscar();
        } else {
            // Limpia si el query es muy corto
            setSugerencias([]);
            setResultados([]);
        }
    }, [query]);

    return { sugerencias, resultados }; // Expone datos al componente
}
