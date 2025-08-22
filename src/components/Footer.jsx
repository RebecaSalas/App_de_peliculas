function Footer() {
    return (
        <footer className="fixed bottom-0 w-full z-50 bg-red-600 text-white shadow-inner py-2"> 
            <div className="max-w-screen-md mx-auto text-center">
                <nav className="flex justify-center gap-4 mb-1">
                    <a
                        href="https://github.com/RebecaSalas?tab=repositories"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-red-300"
                    >
                        <i className="fab fa-github text-base"></i>
                    </a>
                    <a
                        href="https://www.linkedin.com/in/rebeca-salas-molina-economista/"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-red-300"
                    >
                        <i className="fab fa-linkedin text-base"></i>
                    </a>
                    <a
                        href="mailto:rebecasalasm90@gmail.com"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-red-300"
                    >
                        <i className="fas fa-envelope text-base"></i>
                    </a>
                </nav>
                <p className="text-xs mt-1">
                    <strong>
                        Hecho con 🖤 por{" "}
                        <span className="font-bold">Rebeca Salas 👩🏻‍💻</span>
                    </strong>
                </p>
            </div>
        </footer>
    );
}

export default Footer;
