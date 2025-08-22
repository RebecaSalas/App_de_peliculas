import Slider from "react-slick"; // Carrusel
import PropTypes from "prop-types"; // Validación
import "slick-carousel/slick/slick.css"; // Estilos base
import "slick-carousel/slick/slick-theme.css"; // Tema visual

const SliderDestacadas = ({ peliculas = [], onVerDetalle }) => {
  const settings = {
    dots: true,             // Muestra indicadores de posición
    infinite: true,         // Permite loop infinito
    speed: 600,             // Velocidad de transición
    slidesToShow: 1,        // Una película por slide
    slidesToScroll: 1,      // Avanza de a una
    autoplay: true,         // Reproducción automática
    autoplaySpeed: 5000,    // Tiempo entre slides
    arrows: true,           // Flechas de navegación
    pauseOnHover: false,    // Evita que se detenga al pasar el mouse
  };

  if (!peliculas.length) {
    return (
      <div className="h-[300px] md:h-[500px] flex items-center justify-center bg-gray-200 text-gray-600 rounded-lg shadow-inner">
        <p className="text-center text-lg font-medium">No hay películas destacadas disponibles.</p>
      </div>
    );
  }

  return (
    <div className="w-full">
      <Slider {...settings}>
        {peliculas.slice(0, 20).map((peli) => {
          const fondo =
            peli.backdrop_path || peli.poster_path
              ? `https://image.tmdb.org/t/p/original${peli.backdrop_path || peli.poster_path}`
              : "/fallback.jpg";

          return (
            <div key={peli.id}>
              <div
                className="relative h-[300px] md:h-[500px] bg-cover bg-center flex items-center justify-start px-6 md:px-16 text-white"
                style={{ backgroundImage: `url(${fondo})` }}
              >
                <div className="bg-white/70 p-6 rounded-lg max-w-xl shadow-lg">
                  <h2 className="text-2xl md:text-4xl font-bold mb-3 text-black drop-shadow-sm">
                    {peli.title}{" "}
                    <span className="text-sm font-normal text-gray-700">
                      ({peli.release_date?.slice(0, 4)})
                    </span>
                  </h2>

                  <p className="text-sm md:text-base mb-5 text-black drop-shadow-sm line-clamp-4">
                    {peli.overview || "Sin descripción disponible."}
                  </p>

                  <button
                    onClick={() => onVerDetalle(peli.id)}
                    aria-label={`Ver detalles de la película ${peli.title}`} // Accesibilidad
                    className="bg-red-600 px-5 py-2 rounded text-white hover:bg-red-700 transition drop-shadow-md"
                  >
                    Ver más...
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </Slider>
    </div>
  );
};

SliderDestacadas.propTypes = {
  peliculas: PropTypes.array.isRequired, // Array de películas
  onVerDetalle: PropTypes.func.isRequired, // Función para ver detalles
};

export default SliderDestacadas; 