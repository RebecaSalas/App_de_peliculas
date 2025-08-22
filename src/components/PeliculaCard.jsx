import { Link } from "react-router-dom"; 
import PropTypes from "prop-types";

function PeliculaCard({ peli }) {
    return (
        <Link
            to={`/detalle/${peli.id}`}
            aria-label={`Ver detalles de ${peli.title}`}
            className="group hover:scale-105 transition-transform"
        >
            <div className="w-[140px] sm:w-[160px] md:w-[180px] rounded-lg shadow-md overflow-hidden flex flex-col bg-white transition-colors duration-300 group-hover:bg-gray-800">
                {/* Imagen del poster */}
                <img
                    src={
                        peli.poster_path
                            ? `https://image.tmdb.org/t/p/w500${peli.poster_path}`
                            : "https://via.placeholder.com/500x750?text=Sin+imagen"
                    }
                    alt={`Poster de ${peli.title}`}
                    className="w-full h-[230px] object-cover"
                />

                {/* Título + ícono */}
                <div className="px-2 pt-3 pb-2 text-center">
                    <h3 className="text-sm font-semibold leading-tight mb-2 truncate text-black group-hover:text-white transition-colors duration-300">
                        {peli.title}
                    </h3>

                    {/* Ícono de vista */}
                    <div className="flex justify-center">
                        <div className="bg-gray-100 rounded-full p-2 transition-colors duration-300 group-hover:bg-gray-700">
                            <i className="fa-solid fa-eye text-gray-300 group-hover:text-white text-base transition-colors duration-300"></i>
                        </div>
                    </div>
                </div>
            </div>
        </Link>
    );
}

PeliculaCard.propTypes = {
    peli: PropTypes.shape({
        id: PropTypes.number.isRequired,
        title: PropTypes.string.isRequired,
        poster_path: PropTypes.string,
    }).isRequired,
};

export default PeliculaCard;
