import { useState, useEffect } from "react";
import { NavLink } from "react-router-dom";

const Header = () => {
    const [menuAbierto, setMenuAbierto] = useState(false);

    // Links de navegación principal
    const links = [
        { to: "/inicio", label: "Inicio" },
        { to: "/nuevas", label: "Últimos lanzamientos" },
        { to: "/populares", label: "Populares" },
        { to: "/buscar", label: "Buscar" },
    ];

    // Cerrar el menú con la tecla Escape
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setMenuAbierto(false);
        };
        if (menuAbierto) window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, [menuAbierto]);

    return (
        <header className="bg-red-700 text-white p-4 shadow-md sticky top-0 z-50">
            <div className="max-w-6xl mx-auto flex justify-between items-center">
                {/* Logo visual*/}
                <h1 className="text-5xl font-bold" aria-label="Logo">
                    🎬
                </h1>

                {/* Menú de navegación para escritorio */}
                <nav className="space-x-6 hidden md:flex">
                    {links.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            className={({ isActive }) =>
                                `no-underline cursor-pointer ${
                                    isActive
                                        ? "font-semibold text-white"
                                        : "hover:text-red-300"
                                }`
                            }
                            aria-label={label} // Mejora de accesibilidad
                        >
                            {label}
                        </NavLink>
                    ))}
                </nav>

                {/* Botón hamburguesa visible solo en móviles */}
                <button
                    onClick={() => setMenuAbierto(true)}
                    className="md:hidden text-2xl"
                    aria-label="Abrir menú"
                >
                    <i className="fa-solid fa-bars" aria-hidden="true"></i>
                </button>
            </div>

            {/* Menú móvil en forma de modal */}
            {menuAbierto && (
                <div
                    className="fixed inset-0 bg-black/80 flex flex-col items-center justify-center text-white text-xl gap-6 z-50"
                    role="dialog"
                    aria-modal="true"
                >
                    {/* Botón para cerrar el menú móvil */}
                    <button
                        onClick={() => setMenuAbierto(false)}
                        className="absolute top-4 right-6 text-3xl hover:text-red-400"
                        aria-label="Cerrar menú"
                    >
                        &times;
                    </button>

                    {/* Links del menú móvil. Se cierra al hacer clic en uno */}
                    {links.map(({ to, label }) => (
                        <NavLink
                            key={to}
                            to={to}
                            onClick={() => setMenuAbierto(false)}
                            className={({ isActive }) =>
                                `no-underline cursor-pointer ${
                                    isActive
                                        ? "font-semibold text-white"
                                        : "hover:text-red-300"
                                }`
                            }
                            aria-label={label}
                        >
                            {label}
                        </NavLink>
                    ))}
                </div>
            )}
        </header>
    );
};

export default Header;
