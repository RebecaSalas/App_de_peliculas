import PeliculaCard from "./PeliculaCard";

const ListaPeliculas = ({ titulo, peliculas = [] }) => {
    return (
        <section className="mb-8">
            {titulo && (
                <h2 className="text-xl md:text-2xl font-bold mb-4 text-white">
                    {titulo}
                </h2>
            )}
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {peliculas.map((peli) => (
                    <PeliculaCard key={peli.id} peli={peli} />
                ))}
            </div>
        </section>
    );
};

export default ListaPeliculas;
