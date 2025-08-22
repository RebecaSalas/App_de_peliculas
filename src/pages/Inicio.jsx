import { useNavigate } from "react-router-dom";
import { usePeliculas } from "../hooks/usePeliculas";
import SliderDestacadas from "../components/SliderDestacadas";

const Inicio = () => {
    const navigate = useNavigate();
    const {
        recomendadas,
        destacadas, 
        populares,
        mejorPuntuadas,
        loading,
    } = usePeliculas();

    if (loading) {
        return (
            <p className="text-center text-blue-500 mt-8">
                Cargando películas...
            </p>
        );
    }

    return (
        <div className="bg-white text-gray-900 py-10 px-6 md:px-20 pb-24">
            {/* Slider con opción de fuente dinámica */}
            <section className="mb-12">
                <SliderDestacadas
                    peliculas={(destacadas.length
                        ? destacadas
                        : recomendadas
                    ).slice(0, 5)}
                    onVerDetalle={(id) => navigate(`/detalle/${id}`)}
                />
            </section>

            {/* Listas scrollables compactas */}
            <section className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {/* Populares */}
                <div className="bg-gray-100 rounded-lg shadow-md max-h-[400px] overflow-y-auto relative">
                    <div className="sticky top-0 bg-red-100 p-4 z-10">
                        <h2 className="text-lg font-semibold text-center">
                            🔥 Películas Populares
                        </h2>
                    </div>
                    <ul className="px-4 pb-4 space-y-3">
                        {(populares || []).slice(0, 10).map((peli) => (
                            <li
                                key={peli.id}
                                className="flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <img
                                        src={`https://image.tmdb.org/t/p/w200${peli.poster_path}`}
                                        alt={peli.title}
                                        className="w-12 h-12 rounded-full object-cover border"
                                    />
                                    <span className="text-sm font-medium">
                                        {peli.title}
                                    </span>
                                </div>
                                <button
                                    onClick={() =>
                                        navigate(`/detalle/${peli.id}`)
                                    }
                                    className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition text-xs"
                                >
                                    →
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>

                {/* Mejor Puntuadas */}
                <div className="bg-gray-100 rounded-lg shadow-md max-h-[400px] overflow-y-auto relative">
                    <div className="sticky top-0 bg-red-100 p-4 z-10">
                        <h2 className="text-lg font-semibold text-center">
                            🌟 Películas Mejor Puntuadas
                        </h2>
                    </div>
                    <ul className="px-4 pb-4 space-y-3">
                        {(mejorPuntuadas || []).slice(0, 10).map((peli) => (
                            <li
                                key={peli.id}
                                className="flex items-center justify-between"
                            >
                                <div className="flex items-center gap-3">
                                    <img
                                        src={`https://image.tmdb.org/t/p/w200${peli.poster_path}`}
                                        alt={peli.title}
                                        className="w-12 h-12 rounded-full object-cover border"
                                    />
                                    <span className="text-sm font-medium">
                                        {peli.title}
                                    </span>
                                </div>
                                <button
                                    onClick={() =>
                                        navigate(`/detalle/${peli.id}`)
                                    }
                                    className="w-8 h-8 rounded-full bg-red-600 text-white flex items-center justify-center hover:bg-red-700 transition text-xs"
                                >
                                    →
                                </button>
                            </li>
                        ))}
                    </ul>
                </div>
            </section>
        </div>
    );
};

export default Inicio;
