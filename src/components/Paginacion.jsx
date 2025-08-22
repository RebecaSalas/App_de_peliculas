import React from "react";

function Paginacion({ currentPage, totalPages, onPageChange }) {
    const visiblePages = 5;
    const pages = [];

    const startPage = Math.max(2, currentPage - 2);
    const endPage = Math.min(totalPages - 1, currentPage + 2);

    const scrollTop = () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const cambiarPagina = (page) => {
        if (page !== currentPage && page >= 1 && page <= totalPages) {
            onPageChange(page);
            scrollTop();
        }
    };

    pages.push(1);

    if (startPage > 2) pages.push("prev-ellipsis");

    for (let i = startPage; i <= endPage; i++) {
        pages.push(i);
    }

    if (endPage < totalPages - 1) pages.push("next-ellipsis");

    if (totalPages > 1) pages.push(totalPages);

    return (
        <nav
            className="flex items-center justify-center gap-2 mt-6 flex-wrap"
            role="navigation"
            aria-label="Paginación de resultados"
        >
            {/* Botón anterior */}
            <button
                onClick={() => cambiarPagina(currentPage - 1)}
                disabled={currentPage === 1}
                className="px-2 py-1 text-sm border rounded text-gray-600 hover:text-gray-800 disabled:opacity-50 focus:outline-none focus:ring focus:ring-red-400"
                aria-label="Página anterior"
            >
                «
            </button>

            {/* Números de página y puntos clickeables */}
            {pages.map((page, idx) => {
                if (page === "prev-ellipsis") {
                    const target = Math.max(1, startPage - visiblePages);
                    return (
                        <button
                            key={`ellipsis-prev-${idx}`}
                            onClick={() => cambiarPagina(target)}
                            className="px-2 text-sm text-gray-500 select-none bg-transparent border-none cursor-pointer"
                            aria-label={`Saltar hacia atrás a página ${target}`}
                        >
                            ...
                        </button>
                    );
                }

                if (page === "next-ellipsis") {
                    const target = Math.min(totalPages, endPage + 1);
                    return (
                        <button
                            key={`ellipsis-next-${idx}`}
                            onClick={() => cambiarPagina(target)}
                            className="px-2 text-sm text-gray-500 select-none bg-transparent border-none cursor-pointer"
                            aria-label={`Saltar hacia adelante a página ${target}`}
                        >
                            ...
                        </button>
                    );
                }

                return (
                    <button
                        key={`page-${page}`}
                        onClick={() => cambiarPagina(page)}
                        className={`px-2 py-1 text-sm border rounded focus:outline-none focus:ring focus:ring-red-400 ${
                            page === currentPage
                                ? "bg-red-500 text-white font-bold"
                                : "text-gray-600 hover:text-gray-800"
                        }`}
                        aria-label={`Ir a página ${page}`}
                        aria-current={page === currentPage ? "page" : undefined}
                    >
                        {page}
                    </button>
                );
            })}

            {/* Botón siguiente */}
            <button
                onClick={() => cambiarPagina(currentPage + 1)}
                disabled={currentPage === totalPages}
                className="px-2 py-1 text-sm border rounded text-gray-600 hover:text-gray-800 disabled:opacity-50 focus:outline-none focus:ring focus:ring-red-400"
                aria-label="Página siguiente"
            >
                »
            </button>
        </nav>
    );
}

export default Paginacion;
