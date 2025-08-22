import { createContext, useContext, useEffect, useState } from "react";

// Crea el contexto para favoritos
const FavoritosContext = createContext();

// Proveedor del contexto
export function FavoritosProvider({ children }) {
    const [favoritos, setFavoritos] = useState([]);

    // Carga favoritos desde localStorage al montar
    useEffect(() => {
        const guardados = localStorage.getItem("favoritos");
        if (guardados) {
            setFavoritos(JSON.parse(guardados));
        }
    }, []);

    // Guarda favoritos en localStorage cada vez que cambian
    useEffect(() => {
        localStorage.setItem("favoritos", JSON.stringify(favoritos));
    }, [favoritos]);

    // Agrega película si no está ya en favoritos
    const agregarFavorito = (pelicula) => {
        if (!favoritos.find((p) => p.id === pelicula.id)) {
            setFavoritos([...favoritos, pelicula]);
        }
    };

    // Quita película por ID
    const quitarFavorito = (id) => {
        setFavoritos(favoritos.filter((p) => p.id !== id));
    };

    // Expone el estado y funciones al árbol de componentes
    return (
        <FavoritosContext.Provider
            value={{ favoritos, agregarFavorito, quitarFavorito }}
        >
            {children}
        </FavoritosContext.Provider>
    );
}

// Hook personalizado para consumir el contexto
export function useFavoritos() {
    const context = useContext(FavoritosContext);
    if (!context) {
        throw new Error(
            "useFavoritos debe usarse dentro de un FavoritosProvider"
        );
    }
    return context;
}
