import { useEffect, useRef, useState } from "react";
import { useRawgGames } from "../hooks/useRawgGames";

interface Game {
  id: number;
  name: string;
  background_image: string;
}

interface Props {
  platform?: "PlayStation" | "Xbox" | "Steam";
  onSelect: (game: Game) => void;
}

export default function GameSelector({ platform, onSelect }: Props) {
  const [search, setSearch] = useState("");
  const [openUp, setOpenUp] = useState(false);

  const containerRef = useRef<HTMLDivElement>(null);

  const { data: games = [], isLoading } =
    useRawgGames(search, platform);

  /* ================================
     Detectar espacio disponible
  ================================= */
  useEffect(() => {
    if (!containerRef.current) return;

    const rect = containerRef.current.getBoundingClientRect();
    const spaceBelow = window.innerHeight - rect.bottom;

    setOpenUp(spaceBelow < 260);
  }, [search]);

  return (
    <div ref={containerRef} className="relative space-y-2">
      {/* INPUT + INDICADOR */}
      <div className="relative">
        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder={
            platform
              ? "Buscar videojuegos..."
              : "Selecciona una plataforma primero"
          }
          disabled={!platform}
          className="
            w-full px-4 py-2 pr-10 rounded-lg
            bg-[#13112e] border border-white/10
            text-sm
            focus:outline-none focus:ring-2 focus:ring-[#4e5fff]
            disabled:opacity-50
          "
        />

        {/* INDICADOR DE DIRECCIÓN */}
        {search && games.length > 0 && (
          <span
            className="
              pointer-events-none
              absolute right-3 top-1/2 -translate-y-1/2
              text-xs text-gray-400
            "
          >
            {openUp ? "▲" : "▼"}
          </span>
        )}
      </div>

      {/* LOADING */}
      {isLoading && (
        <p className="text-xs text-gray-400">
          Buscando juegos...
        </p>
      )}

      {/* TEXTO AYUDA CUANDO ABRE ARRIBA */}
      {openUp && search && games.length > 0 && (
        <p className="text-[11px] text-gray-400">
          Resultados mostrados arriba
        </p>
      )}

      {/* DROPDOWN */}
      {search && games.length > 0 && (
        <div
          className={`
            absolute z-50 w-full
            bg-[#0f1224] border border-white/10
            rounded-lg
            max-h-64 overflow-y-auto
            custom-scrollbar
            ${
              openUp
                ? "bottom-full mb-2 shadow-[0_-10px_30px_rgba(0,0,0,0.5)]"
                : "top-full mt-2 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            }
          `}
        >
          {games.slice(0, 6).map((game) => (
            <button
              key={game.id}
              type="button"
              onClick={() => {
                onSelect({
                  id: game.id,
                  name: game.name,
                  background_image: game.background_image,
                });
                setSearch("");
              }}
              className="
                w-full flex items-center gap-3
                px-4 py-2 text-left
                hover:bg-[#4e5fff]/10
              "
            >
              <img
                src={game.background_image}
                alt={game.name}
                className="w-8 h-8 rounded object-cover"
              />
              <span className="text-sm">{game.name}</span>
            </button>
          ))}
        </div>
      )}

      {/* SIN RESULTADOS */}
      {search && !isLoading && games.length === 0 && (
        <p className="text-xs text-gray-400">
          No se encontraron juegos
        </p>
      )}
    </div>
  );
}
