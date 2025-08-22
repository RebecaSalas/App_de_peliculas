import api from "./tmdb"; // Axios configurado

// Llamada genérica a la API con fallback seguro
const fetchData = async (endpoint, params = {}) => {
  try {
    const res = await api.get(endpoint, { params });
    return res.data || { results: [] };
  } catch (error) {
    console.error(`Error en ${endpoint}:`, error);
    return { results: [] };
  }
};

// Populares
export const obtenerPopulares = async (pagina = 1) =>
  fetchData("/movie/popular", { page: pagina, language: "es-ES" });

// Nuevas en cartelera
export const obtenerNuevas = async (pagina = 1) =>
  fetchData("/movie/now_playing", { page: pagina, language: "es-ES" });

// Buscar por texto
export const buscarPeliculas = async (query) =>
  fetchData("/search/movie", { query, language: "es-ES" })
    .then((data) => data?.results || []);

// Detalle con videos
export const obtenerDetalle = async (id) =>
  fetchData(`/movie/${id}`, {
    append_to_response: "videos",
    language: "es-ES",
  });

// Mejor puntuadas
export const obtenerMejorPuntuadas = async (pagina = 1) =>
  fetchData("/movie/top_rated", { page: pagina, language: "es-ES" });

// Recomendadas por ID
export const obtenerRecomendadas = async (id) => {
  if (!id) throw new Error("ID requerido");
  return fetchData(`/movie/${id}/recommendations`, { language: "es-ES" });
};

// Recomendadas 2025
export const obtenerRecomendadas2025 = async (pagina = 1) =>
  fetchData("/discover/movie", {
    primary_release_year: 2025,
    sort_by: "popularity.desc",
    language: "es-ES",
    page: pagina,
  });