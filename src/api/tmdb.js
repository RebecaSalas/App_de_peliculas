import axios from "axios";

const API_KEY = import.meta.env.VITE_TMDB_API_KEY; // Trae la clave desde .env
const BASE_URL = "https://api.themoviedb.org/3"; // URL de API

const api = axios.create({
    // Configuración de la instancia de Axios
    baseURL: BASE_URL,
    params: {
        api_key: API_KEY,
        language: "es-ES",
    },
});

export default api; // exporta la instancia para usarla en otros archivos
