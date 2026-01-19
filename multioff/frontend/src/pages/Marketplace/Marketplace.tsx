import { useState, useEffect } from "react";
import { useMarketplace } from "../../hooks/useMarketplace";
import AccountCard from "../../components/marketplace/AccountCard";
import MarketplaceFilters from "./MarketplaceFilters";
import { useLocation } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";

/* ================= TIPOS ================= */

interface Filters {
  platform?: string;
  game?: string;
  available?: boolean;
  plan?: "WEEK" | "MONTH" | "TRIMESTER";
}

/* ================= MAPA DE PLANES ================= */

const PLAN_PRICE_MAP = {
  WEEK: 5,
  MONTH: 12,
  TRIMESTER: 30,
};

/* ================= COMPONENTE ================= */

export default function Marketplace() {
  const { data: accounts = [], isLoading } = useMarketplace();
  const [filters, setFilters] = useState<Filters>({});
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);

  const location = useLocation();
  const [autoCheckoutId, setAutoCheckoutId] = useState<number | null>(null);

  useEffect(() => {
    if (location.state?.highlightAccountId) {
      setAutoCheckoutId(location.state.highlightAccountId);
      return;
    }

    const stored = localStorage.getItem("intendedAccountId");
    if (stored) {
      setAutoCheckoutId(Number(stored));
      localStorage.removeItem("intendedAccountId");
    }
  }, [location.state]);

  if (isLoading) {
    return (
      <div className="text-center text-gray-400 py-20">
        Cargando cuentas...
      </div>
    );
  }

  const filteredAccounts = accounts.filter((account: any) => {
    if (filters.platform && account.platform !== filters.platform) {
      return false;
    }

    if (
      filters.game &&
      !account.games.some((g: any) =>
        g.name.toLowerCase().includes(filters.game!.toLowerCase())
      )
    ) {
      return false;
    }

    if (filters.plan) {
      const expectedPrice = PLAN_PRICE_MAP[filters.plan];
      if (account.price !== expectedPrice) {
        return false;
      }
    }

    if (filters.available !== undefined) {
      const occupied = account.subscriptions?.length > 0;
      if (filters.available && occupied) return false;
      if (!filters.available && !occupied) return false;
    }

    return true;
  });

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <header className="space-y-1">
        <h1 className="text-3xl font-bold leading-tight">
          Marketplace
        </h1>
        <p className="text-sm text-gray-400">
          Explora cuentas digitales listas para usar
        </p>
      </header>

      {/* BOTÓN FILTROS MÓVIL */}
      <button
        onClick={() => setShowFiltersMobile((v) => !v)}
        className="
          lg:hidden
          flex items-center gap-2
          px-4 py-3
          rounded-xl
          bg-white/10
          hover:bg-white/20
          transition
          text-sm
        "
      >
        <SlidersHorizontal size={16} />
        Filtros
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* FILTROS */}
        <aside
          className={`
            lg:col-span-1
            ${showFiltersMobile ? "block" : "hidden"}
            lg:block
          `}
        >
          <MarketplaceFilters
            filters={filters}
            onChange={(f) => {
              setFilters(f);
              setShowFiltersMobile(false); // cerrar en móvil
            }}
          />
        </aside>

        {/* RESULTADOS */}
        <section className="lg:col-span-3">
          {filteredAccounts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400 gap-3">
              <Search size={36} strokeWidth={1.6} />
              <p>No se encontraron cuentas con estos filtros</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredAccounts.map((account: any) => (
                <AccountCard
                  key={account.id}
                  account={account}
                  variant="marketplace"
                  autoOpen={account.id === autoCheckoutId}
                  onAutoOpenConsumed={() => setAutoCheckoutId(null)}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
