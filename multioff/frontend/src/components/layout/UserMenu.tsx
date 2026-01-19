import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../contexts/AuthContext";
import {
  User,
  Gamepad2,
  KeyRound,
  LogOut,
} from "lucide-react";

export default function UserMenu() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  if (!user) return null;

  const goTo = (tab: string) => {
    navigate(`/account?tab=${tab}`);
    setOpen(false);
  };

  return (
    <div className="relative">
      {/* ICONO USUARIO */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="
          w-10 h-10
          rounded-full
          bg-[#1a1f3c]
          flex items-center justify-center
          hover:bg-[#23285a]
          transition
        "
        aria-label="Menú de usuario"
      >
        <User size={18} strokeWidth={1.8} className="text-white" />
      </button>

      {/* DROPDOWN */}
      {open && (
        <div
          className="
            absolute right-0 mt-3 w-56
            bg-[#0f1224]
            border border-white/5
            rounded-xl
            shadow-lg
            overflow-hidden
            z-50
          "
        >
          {/* EMAIL */}
          <div className="px-4 py-3 border-b border-white/5">
            <p className="text-sm font-medium text-gray-300 truncate">
              {user.email}
            </p>
          </div>

          {/* ITEMS */}
          <MenuItem
            icon={User}
            label="Mi perfil"
            onClick={() => goTo("profile")}
          />

          <MenuItem
            icon={Gamepad2}
            label="Mis cuentas"
            onClick={() => goTo("accounts")}
          />

          <MenuItem
            icon={KeyRound}
            label="Mis suscripciones"
            onClick={() => goTo("subscriptions")}
          />

          <div className="border-t border-white/5" />

          <MenuItem
            icon={LogOut}
            label="Cerrar sesión"
            onClick={logout}
            danger
          />
        </div>
      )}
    </div>
  );
}

/* ================= MENU ITEM ================= */

function MenuItem({
  icon: Icon,
  label,
  onClick,
  danger = false,
}: {
  icon: React.ElementType;
  label: string;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`
        w-full flex items-center gap-3
        px-4 py-2 text-sm text-left
        transition
        ${
          danger
            ? "text-red-400 hover:bg-red-500/10"
            : "text-gray-300 hover:bg-white/5"
        }
      `}
    >
      <Icon size={16} strokeWidth={1.8} />
      <span>{label}</span>
    </button>
  );
}
