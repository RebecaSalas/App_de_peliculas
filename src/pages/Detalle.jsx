import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { obtenerDetalle } from "../api/peliculas";

function Detalle() {
  const { id } = useParams(); // ID desde la URL

  const [pelicula, setPelicula] = useState(null); // Datos de la película
  const [loading, setLoading] = useState(true);   // Estado de carga
  const [error, setError] = useState(null);       // Estado de error
  const [trailerKey, setTrailerKey] = useState(""); // Clave del trailer
  const [mostrarModal, setMostrarModal] = useState(false); // Modal activo

  useEffect(() => {
    setLoading(true);
    setError(null);

    obtenerDetalle(id)
      .then((data) => {
        setPelicula(data);

        // Busca trailer de YouTube
        const trailer = data.videos?.results?.find(
          (v) =>
            v.type?.toLowerCase() === "trailer" &&
            v.site?.toLowerCase() === "youtube"
        );

        if (trailer) {
          setTrailerKey(trailer.key);
        }
      })
      .catch((err) => {
        console.error("Error al obtener detalle:", err);
        setError("No se pudo cargar la información.");
      })
      .finally(() => {
        setLoading(false);
        window.scrollTo({ top: 0, behavior: "smooth" }); // Scroll al inicio
      });
  }, [id]);

  if (loading) return <p className="text-blue-500 p-4">Cargando...</p>; // Cargando
  if (error) return <p className="text-red-500 p-4">{error}</p>;       // Error
  if (!pelicula) return null;                                          // Sin datos

  const año = new Date(pelicula.release_date).getFullYear(); // Año de estreno

  return (
    <div
      className="min-h-screen text-white p-6 relative"
      style={
        pelicula?.backdrop_path
          ? {
              backgroundImage: `url(https://image.tmdb.org/t/p/original${pelicula.backdrop_path})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
            }
          : {}
      }
    >
      {/* Fondo oscuro */}
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      {/* Card principal */}
      <div className="relative z-10 bg-black/70 rounded-lg p-6 max-w-6xl mx-auto shadow-xl flex flex-col md:flex-row items-center md:items-start gap-6">
        {/* Poster */}
        <img
          src={`https://image.tmdb.org/t/p/w300${pelicula.poster_path}`} 
          alt={`Poster de ${pelicula.title}`}
          className="rounded shadow-lg w-full max-w-[300px] md:w-[220px] h-auto"
        />

        {/* Info principal */}
        <div className="flex-1 text-white">
          <h2 className="text-2xl sm:text-3xl font-bold leading-snug mb-2">
            {pelicula.title}
            <span className="text-gray-300 font-normal"> ({año})</span>
          </h2>

          {/* Descripción */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-1 text-white">General</h3>
            <p className="text-sm text-gray-200 leading-relaxed">
              {pelicula.overview || "Sin descripción disponible."}
            </p>
          </div>

          {/* Géneros */}
          <div className="mb-4">
            <h3 className="font-semibold text-sm mb-1 text-white">Géneros</h3>
            <ul className="list-disc list-inside text-sm text-gray-300">
              {pelicula.genres.map((g) => (
                <li key={g.id}>{g.name}</li>
              ))}
            </ul>
          </div>

          {/* Botón trailer */}
          {trailerKey ? (
            <div className="flex justify-start mt-4">
              <button
                onClick={() => setMostrarModal(true)}
                className="inline-flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white font-bold py-2 px-4 rounded transition"
              >
                <i className="fa-solid fa-circle-play text-xl"></i>
                Ver Trailer
              </button>
            </div>
          ) : (
            <p className="text-yellow-300 mt-2">Trailer no disponible.</p>
          )}
        </div>
      </div>

      {/* Modal trailer */}
      {mostrarModal && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="relative w-[90vw] max-w-3xl p-4">
            <button
              onClick={() => setMostrarModal(false)}
              className="absolute top-2 right-2 text-white text-2xl hover:text-red-400"
            >
              &times;
            </button>

            <div className="aspect-video min-h-[200px]">
              <iframe
                src={`https://www.youtube.com/embed/${trailerKey}?autoplay=1&mute=1`}
                title="Trailer"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="w-full h-full rounded shadow-lg"
              ></iframe>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Detalle;
