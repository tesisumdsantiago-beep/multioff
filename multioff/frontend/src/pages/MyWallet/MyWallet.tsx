import { Wallet, ArrowDownCircle, ArrowUpCircle } from "lucide-react";
import { useWallet } from "../../hooks/useWallet";

const MyWallet = () => {
  const { data, isLoading, error } = useWallet();

  if (isLoading) {
    return (
      <div className="flex justify-center items-center h-64 text-gray-400">
        Cargando billetera...
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-red-500 text-center">
        Error al cargar la billetera
      </div>
    );
  }

  const { balance, transactions } = data;

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <div className="flex items-center gap-3">
        <Wallet className="text-[#4e5fff]" size={28} />
        <h1 className="text-2xl font-semibold">Mi billetera</h1>
      </div>

      {/* SALDOS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* DISPONIBLE */}
        <div className="rounded-xl bg-[#121826] border border-white/5 p-6">
          <p className="text-sm text-gray-400">Disponible</p>
          <p className="text-3xl font-bold text-green-400 mt-2">
            ${balance.available}
          </p>
        </div>

        {/* RETENIDO */}
        <div className="rounded-xl bg-[#121826] border border-white/5 p-6">
          <p className="text-sm text-gray-400">Retenido</p>
          <p className="text-3xl font-bold text-yellow-400 mt-2">
            ${balance.pending}
          </p>
        </div>

        {/* TOTAL */}
        <div className="rounded-xl bg-[#121826] border border-white/5 p-6">
          <p className="text-sm text-gray-400">Total</p>
          <p className="text-3xl font-bold text-blue-400 mt-2">
            ${balance.total}
          </p>
        </div>
      </div>

      {/* HISTORIAL */}
      <div className="rounded-xl bg-[#121826] border border-white/5 p-6">
        <h2 className="text-lg font-medium mb-4">Movimientos</h2>

        {transactions.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-10 text-gray-500">
            <Wallet size={40} className="mb-3 opacity-50" />
            <p>No tienes movimientos todavía</p>
            <span className="text-sm mt-1">
              Aquí aparecerán tus ingresos y retiros
            </span>
          </div>
        ) : (
          <ul className="divide-y divide-white/5">
            {transactions.map((tx: any) => {
              const isCredit = tx.type === "CREDIT";

              return (
                <li
                  key={tx.id}
                  className="flex items-center justify-between py-4"
                >
                  <div className="flex items-center gap-3">
                    {isCredit ? (
                      <ArrowDownCircle className="text-green-400" size={22} />
                    ) : (
                      <ArrowUpCircle className="text-red-400" size={22} />
                    )}

                    <div>
                      <p className="font-medium">
                        {tx.description || tx.type}
                      </p>
                      <p className="text-xs text-gray-500">
                        {new Date(tx.createdAt).toLocaleString()}
                      </p>
                    </div>
                  </div>

                  <p
                    className={`font-semibold ${
                      isCredit ? "text-green-400" : "text-red-400"
                    }`}
                  >
                    {isCredit ? "+" : "-"}${tx.amount}
                  </p>
                </li>
              );
            })}
          </ul>
        )}
      </div>
    </div>
  );
};

export default MyWallet;
