import { Link } from "react-router-dom";
import { Facebook, Twitter, Github } from "lucide-react";
import logo from "../../assets/logo.png";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-white/5 bg-[#0b0e14]">
      <div className="mx-auto max-w-7xl px-6 py-10 text-sm text-gray-400 space-y-6">

        {/* PARTE SUPERIOR */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div className="flex items-center gap-3">
            <img
              src={logo}
              alt="Multioff logo"
              className="w-9 h-9 rounded-lg object-contain"
            />
            <span className="font-medium text-white">
              Multioff
            </span>
          </div>

          <div className="flex items-center gap-4 text-gray-400">
            <a href="#" aria-label="Facebook" className="hover:text-white">
              <Facebook size={18} />
            </a>
            <a href="#" aria-label="Twitter / X" className="hover:text-white">
              <Twitter size={18} />
            </a>
            <a href="#" aria-label="GitHub" className="hover:text-white">
              <Github size={18} />
            </a>
          </div>
        </div>

        {/* LINKS */}
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs">
          <Link to="/about" className="hover:text-white">Acerca de</Link>
          <Link to="/support" className="hover:text-white">Soporte</Link>

          {/* 🔐 LEGALES */}
          <Link to="/legal/terms" className="hover:text-white">
            Términos y Condiciones
          </Link>
          <Link to="/legal/privacy" className="hover:text-white">
            Política de Privacidad
          </Link>
        </div>

        {/* COPYRIGHT */}
        <div className="text-xs text-gray-500 leading-relaxed">
          © {new Date().getFullYear()} Multioff.  
          Todos los derechos reservados. Las marcas y nombres
          pertenecen a sus respectivos propietarios.
        </div>

      </div>
    </footer>
  );
}
