import { Link } from "react-router-dom";
import AccountCard from "../../components/marketplace/AccountCard";
import { useAvailableAccounts } from "../../hooks/useAvailableAccounts";

export default function AvailableAccounts() {
  const { data: accounts = [], isLoading, isError } =
    useAvailableAccounts();

  /* ======================
     LOADING
  ====================== */
  if (isLoading) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg md:text-xl font-semibold">
          Cuentas disponibles ahora
        </h2>
        <p className="text-sm text-gray-400">
          Cargando cuentas disponibles...
        </p>
      </section>
    );
  }

  /* ======================
     EMPTY / ERROR
  ====================== */
  if (isError || accounts.length === 0) {
    return (
      <section className="space-y-4">
        <h2 className="text-lg md:text-xl font-semibold">
          Cuentas disponibles ahora
        </h2>
        <p className="text-sm text-gray-400">
          No hay cuentas disponibles en este momento
        </p>
      </section>
    );
  }

  return (
    <section className="space-y-4">
      {/* HEADER */}
      <div className="flex items-center justify-between">
        <h2 className="text-lg md:text-xl font-semibold">
          Cuentas disponibles ahora
        </h2>

        <Link
          to="/marketplace"
          className="
            text-sm
            px-3 py-2
            rounded-lg
            bg-white/5
            hover:bg-white/10
            transition
          "
        >
          Ver todas
        </Link>
      </div>

      {/* GRID */}
      <div
        className="
          grid
          grid-cols-1
          sm:grid-cols-2
          md:grid-cols-5
          gap-4 md:gap-6
        "
      >
        {accounts.map((account: any) => (
          <AccountCard
            key={account.id}
            account={account}
            variant="dashboard"
          />
        ))}
      </div>
    </section>
  );
}
