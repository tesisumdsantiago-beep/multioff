import { Outlet, Link, NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import { useState } from "react";
import { Wallet } from "lucide-react"; 
import UserMenu from "../components/layout/UserMenu";
import NotificationBell from "../components/layout/NotificationBell";
import Footer from "../components/layout/Footer";
import logo from "../assets/logo.png";

const MainLayout = () => {
  const { isAuthenticated, isLoading } = useAuth();
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#0b0e14] text-white flex flex-col">
      {/* NAVBAR */}
      <nav className="sticky top-0 z-50 backdrop-blur-xl bg-[#0b0e14]/80 border-b border-white/5">
        <div className="mx-auto max-w-7xl px-4 md:px-6 h-16 flex items-center justify-between">
          
          {/* IZQUIERDA */}
          <div className="flex items-center gap-4">
            <Link to="/" className="flex items-center gap-2 font-bold text-lg">
              <img
                src={logo}
                alt="Multioff logo"
                className="w-8 h-8 rounded-lg object-contain"
              />
              <span>Multioff</span>
            </Link>

            {/* LINKS DESKTOP */}
            <div className="hidden md:flex items-center gap-5">
              <div className="w-px h-6 bg-white/10" />

              <Link
                to="/marketplace"
                className="text-sm text-gray-400 hover:text-white transition"
              >
                Explorar
              </Link>

              <NavLink
                to="/novedades"
                className={({ isActive }) =>
                  `text-sm transition ${
                    isActive
                      ? "text-white font-medium"
                      : "text-gray-400 hover:text-white"
                  }`
                }
              >
                Novedades
              </NavLink>

              {isAuthenticated && (
                <Link
                  to="/publish"
                  className="text-sm text-gray-400 hover:text-white transition"
                >
                  Publicar
                </Link>
              )}
            </div>
          </div>

          {/* DERECHA */}
          <div className="flex items-center gap-2">
            {/* DESKTOP AUTH */}
            {!isAuthenticated && !isLoading ? (
              <div className="hidden md:flex items-center gap-3">
                <Link
                  to="/login"
                  className="px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-sm transition"
                >
                  Ingresar
                </Link>

                <Link
                  to="/register"
                  className="px-4 py-2 rounded-lg bg-[#4e5fff] hover:bg-[#3b4cff] text-sm transition"
                >
                  Registrarse
                </Link>
              </div>
            ) : (
              !isLoading && (
                <div className="hidden md:flex items-center gap-3">
                  {/* BILLETERA */}
                  <Link
                    to="/wallet"
                    className="text-white hover:text-gray-300 transition"
                    title="Mi billetera"
                  >
                    <Wallet size={22} />
                  </Link>

                  {/* NOTIFICACIONES */}
                  <NotificationBell />

                  {/* USUARIO */}
                  <UserMenu />
                </div>
              )
            )}

            {/* MÓVIL: ICONOS ARRIBA */}
            {!isLoading && isAuthenticated && (
              <div className="flex md:hidden items-center gap-2">
                {/* BILLETERA */}
                <Link
                  to="/wallet"
                  className="text-white hover:text-gray-300 transition"
                  title="Mi billetera"
                >
                  <Wallet size={22} />
                </Link>

                {/* NOTIFICACIONES */}
                <NotificationBell />

                {/* USUARIO */}
                <UserMenu />
              </div>
            )}

            {/* BOTÓN MENÚ */}
            <button
              onClick={() => setOpen(!open)}
              className="md:hidden p-2 rounded-lg hover:bg-white/10"
              aria-label="Abrir menú"
            >
              ☰
            </button>
          </div>
        </div>

        {/* MENÚ MÓVIL*/}
        {open && (
          <div className="md:hidden border-t border-white/10">
            <div className="flex flex-col px-4 py-4 gap-3 text-base">
              <Link to="/marketplace" onClick={() => setOpen(false)}>
                Explorar
              </Link>

              <Link to="/novedades" onClick={() => setOpen(false)}>
                Novedades
              </Link>

              {isAuthenticated && (
                <Link to="/publish" onClick={() => setOpen(false)}>
                  Publicar
                </Link>
              )}

              {!isAuthenticated && !isLoading && (
                <>
                  <div className="h-px bg-white/10 my-2" />

                  <Link
                    to="/login"
                    onClick={() => setOpen(false)}
                    className="text-center px-4 py-3 rounded-lg bg-white/5"
                  >
                    Ingresar
                  </Link>

                  <Link
                    to="/register"
                    onClick={() => setOpen(false)}
                    className="text-center px-4 py-3 rounded-lg bg-[#4e5fff]"
                  >
                    Registrarse
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </nav>

      {/* CONTENIDO */}
      <main className="flex-1 w-full">
        <div className="mx-auto max-w-7xl px-4 md:px-6 pt-4 pb-12">
          <Outlet />
        </div>
      </main>

      {/* FOOTER */}
      <Footer />
    </div>
  );
};

export default MainLayout;
