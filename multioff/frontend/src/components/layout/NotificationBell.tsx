import { useState, useRef, useEffect } from "react";
import { useNotifications } from "../../hooks/useNotifications";
import type { Notification } from "../../types/notification";
import { formatDistanceToNow } from "date-fns";
import { es } from "date-fns/locale";

export default function NotificationBell() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  const {
    notifications,
    unreadCount,
    isLoading,
    markAsRead,
    markAllAsRead,
  } = useNotifications();

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () =>
      document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <div ref={ref} className="relative">
      {/* Botón campana */}
      <button
        onClick={() => setOpen((prev) => !prev)}
        className="relative p-2 rounded-full hover:bg-white/10 transition"
        aria-label="Notificaciones"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="w-5 h-5 text-white"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth={1.8}
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M15 17h5l-1.4-1.4A2 2 0 0118 14.2V11a6 6 0 10-12 0v3.2c0 .5-.2 1-.6 1.4L4 17h5m6 0a3 3 0 01-6 0"
          />
        </svg>

        {unreadCount > 0 && (
          <span className="absolute -top-1 -right-1 bg-white text-black text-xs font-semibold rounded-full px-1.5">
            {unreadCount}
          </span>
        )}
      </button>

      {/* Dropdown */}
      {open && (
        <div
          className="
            absolute
            z-50
            mt-3
            bg-[#111827]
            border border-white/10
            rounded-xl
            shadow-xl
            animate-in
            fade-in
            zoom-in-95

            /* 📱 MÓVIL */
            left-1/2
            -translate-x-1/2
            w-[95vw]
            max-w-[95vw]

            /* 💻 DESKTOP */
            md:left-auto
            md:translate-x-0
            md:right-0
            md:w-80
          "
        >
          {/* Header */}
          <div className="flex items-center justify-between px-4 py-3 border-b border-white/10">
            <span className="text-sm font-semibold text-white">
              Notificaciones
            </span>

            {unreadCount > 0 && (
              <button
                onClick={() => markAllAsRead()}
                className="text-xs text-gray-400 hover:text-white transition"
              >
                Marcar todas
              </button>
            )}
          </div>

          {/* Lista */}
          <div className="max-h-[70vh] overflow-y-auto">
            {isLoading && (
              <p className="px-4 py-4 text-sm text-gray-400">
                Cargando...
              </p>
            )}

            {!isLoading && notifications.length === 0 && (
              <p className="px-4 py-4 text-sm text-gray-400">
                No tienes notificaciones
              </p>
            )}

            {!isLoading &&
              notifications.map((n: Notification) => (
                <div
                  key={n.id}
                  onMouseEnter={() => {
                    if (!n.read) {
                      markAsRead(n.id);
                    }
                  }}
                  className={`px-4 py-3 border-b border-white/5 hover:bg-white/5 transition cursor-pointer ${
                    !n.read ? "bg-white/5" : ""
                  }`}
                >
                  <p className="text-sm font-medium text-white">
                    {n.title}
                  </p>

                  <p className="text-xs text-gray-400 mt-1">
                    {n.message}
                  </p>

                  <p className="text-[11px] text-gray-500 mt-1">
                    {formatDistanceToNow(new Date(n.createdAt), {
                      addSuffix: true,
                      locale: es,
                    })}
                  </p>
                </div>
              ))}
          </div>
        </div>
      )}
    </div>
  );
}
