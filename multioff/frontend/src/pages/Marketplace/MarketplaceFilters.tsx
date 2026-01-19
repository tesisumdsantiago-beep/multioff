type SubscriptionPlan = "WEEK" | "MONTH" | "TRIMESTER";

interface Filters {
  platform?: string;
  game?: string;
  available?: boolean;
  plan?: SubscriptionPlan;
}

interface Props {
  filters: Filters;
  onChange: (filters: Filters) => void;
}

export default function MarketplaceFilters({
  filters,
  onChange,
}: Props) {
  return (
    <div
      className="
        bg-[#0f1224]
        border border-white/5
        rounded-2xl
        p-4
        space-y-4

        /* Sticky SOLO en desktop */
        lg:sticky lg:top-6
      "
    >
      <h3 className="text-lg font-semibold">Filtros</h3>

      {/* PLATAFORMA */}
      <div className="space-y-1">
        <label className="text-xs text-gray-400">
          Plataforma
        </label>
        <select
          value={filters.platform || ""}
          onChange={(e) =>
            onChange({
              ...filters,
              platform: e.target.value || undefined,
            })
          }
          className="w-full bg-[#13112e] px-3 py-2 rounded-lg"
        >
          <option value="">Todas</option>
          <option value="PlayStation">PlayStation</option>
          <option value="Xbox">Xbox</option>
          <option value="Steam">PC</option>
        </select>
      </div>

      {/* JUEGO */}
      <div className="space-y-1">
        <label className="text-xs text-gray-400">
          Juego
        </label>
        <input
          placeholder="Ej: God of War"
          value={filters.game || ""}
          onChange={(e) =>
            onChange({
              ...filters,
              game: e.target.value || undefined,
            })
          }
          className="w-full bg-[#13112e] px-3 py-2 rounded-lg"
        />
      </div>

      {/* PLAN */}
      <div className="space-y-1">
        <label className="text-xs text-gray-400">
          Plan de suscripción
        </label>
        <select
          value={filters.plan || ""}
          onChange={(e) =>
            onChange({
              ...filters,
              plan: e.target.value
                ? (e.target.value as SubscriptionPlan)
                : undefined,
            })
          }
          className="w-full bg-[#13112e] px-3 py-2 rounded-lg"
        >
          <option value="">Todos</option>
          <option value="WEEK">7 días — $5</option>
          <option value="MONTH">30 días — $12</option>
          <option value="TRIMESTER">90 días — $30</option>
        </select>
      </div>

      {/* DISPONIBILIDAD */}
      <div className="space-y-1">
        <label className="text-xs text-gray-400">
          Disponibilidad
        </label>
        <select
          value={
            filters.available === undefined
              ? ""
              : filters.available.toString()
          }
          onChange={(e) =>
            onChange({
              ...filters,
              available:
                e.target.value === ""
                  ? undefined
                  : e.target.value === "true",
            })
          }
          className="w-full bg-[#13112e] px-3 py-2 rounded-lg"
        >
          <option value="">Todas</option>
          <option value="true">Disponibles</option>
          <option value="false">Ocupadas</option>
        </select>
      </div>

      {/* RESET */}
      <button
        onClick={() => onChange({})}
        className="
          w-full
          bg-white/10
          hover:bg-white/20
          rounded-lg
          py-2
          text-sm
          transition
        "
      >
        Limpiar filtros
      </button>
    </div>
  );
}
