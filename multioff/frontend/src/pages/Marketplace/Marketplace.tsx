import { useState, useEffect } from "react";
import { useMarketplace } from "../../hooks/useMarketplace";
import AccountCard from "../../components/marketplace/AccountCard";
import MarketplaceFilters from "./MarketplaceFilters";
import { useLocation } from "react-router-dom";
import { Search, SlidersHorizontal } from "lucide-react";
import { useAuth } from "../../contexts/AuthContext";

interface Filters {
  platform?: string;
  game?: string;
  available?: boolean;
  plan?: "WEEK" | "MONTH" | "TRIMESTER";
}

const PLAN_PRICE_MAP = {
  WEEK: 5,
  MONTH: 12,
  TRIMESTER: 30,
};

export default function Marketplace() {
  const { data: accounts = [], isLoading } = useMarketplace();
  const { isAuthenticated } = useAuth();

  const [filters, setFilters] = useState<Filters>({});
  const [showFiltersMobile, setShowFiltersMobile] = useState(false);
  const [autoCheckoutId, setAutoCheckoutId] = useState<number | null>(null);

  const location = useLocation();

  // ✅ FIX DEFINITIVO
  useEffect(() => {
    // 🚫 NO logueado → nunca auto-abrir checkout
    if (!isAuthenticated) {
      localStorage.removeItem("intendedAccountId");
      setAutoCheckoutId(null);
      return;
    }

    // Desde dashboard
    if (location.state?.highlightAccountId) {
      setAutoCheckoutId(location.state.highlightAccountId);
      return;
    }

    // Desde login exitoso
    const stored = localStorage.getItem("intendedAccountId");
    if (stored) {
      setAutoCheckoutId(Number(stored));
      localStorage.removeItem("intendedAccountId");
    }
  }, [isAuthenticated, location.state]);

  if (isLoading) {
    return (
      <div className="text-center text-gray-400 py-20">
        Cargando cuentas...
      </div>
    );
  }

  const filteredAccounts = accounts.filter((account: any) => {
    if (filters.platform && account.platform !== filters.platform) return false;

    if (
      filters.game &&
      !account.games.some((g: any) =>
        g.name.toLowerCase().includes(filters.game!.toLowerCase())
      )
    ) {
      return false;
    }

    if (filters.plan) {
      if (account.price !== PLAN_PRICE_MAP[filters.plan]) return false;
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
      <header>
        <h1 className="text-3xl font-bold">Marketplace</h1>
        <p className="text-sm text-gray-400">
          Explora cuentas digitales listas para usar
        </p>
      </header>

      <button
        onClick={() => setShowFiltersMobile((v) => !v)}
        className="lg:hidden flex items-center gap-2 px-4 py-3 rounded-xl bg-white/10"
      >
        <SlidersHorizontal size={16} />
        Filtros
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <aside
          className={`lg:col-span-1 ${
            showFiltersMobile ? "block" : "hidden"
          } lg:block`}
        >
          <MarketplaceFilters
            filters={filters}
            onChange={(f) => {
              setFilters(f);
              setShowFiltersMobile(false);
            }}
          />
        </aside>

        <section className="lg:col-span-3">
          {filteredAccounts.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-64 text-gray-400">
              <Search size={36} />
              <p>No se encontraron cuentas</p>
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
