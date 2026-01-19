import { useMyAccounts } from "../../../hooks/useMyAccounts";
import { useDeleteAccount } from "../../../hooks/useDeleteAccount";

export default function AccountsSection() {
  const { data: accounts = [] } = useMyAccounts();
  const { mutate: deleteAccount } = useDeleteAccount();

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Mis cuentas</h1>

      {accounts.length === 0 ? (
        <p className="text-gray-400">No has publicado cuentas aún.</p>
      ) : (
        <div className="space-y-4">
          {accounts.map((acc: any) => {
            const hasActiveSubscription =
              acc.subscriptions && acc.subscriptions.length > 0;

            const subscriber = hasActiveSubscription
              ? acc.subscriptions[0].user
              : null;

            const isInReview = acc.reviewStatus === "IN_REVIEW";

            return (
              <div
                key={acc.id}
                className={`rounded-xl p-4 space-y-3 border
                  ${
                    isInReview
                      ? "bg-yellow-500/5 border-yellow-500/20"
                      : "bg-[#13112e] border-white/5"
                  }`}
              >
                {/* ================= HEADER ================= */}
                <div className="flex justify-between items-start gap-4">
                  <div>
                    <p className="font-semibold">{acc.title}</p>
                    <p className="text-sm text-gray-400">
                      {acc.platform} · {acc.console}
                    </p>
                  </div>

                  {isInReview && (
                    <span className="px-2 py-1 rounded-full text-xs font-medium
                                     bg-yellow-500/20 text-yellow-400">
                      En revisión
                    </span>
                  )}
                </div>

                {/* ================= STATUS ================= */}
                {isInReview ? (
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 text-sm">
                    <p className="text-yellow-400 font-medium">
                      Cuenta en revisión
                    </p>

                    <p className="text-gray-300">
                      Esta cuenta fue reportada por un comprador y está siendo
                      evaluada por el equipo de soporte.
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      No puedes eliminarla ni modificarla hasta que finalice la
                      revisión.
                    </p>
                  </div>
                ) : hasActiveSubscription ? (
                  <div className="bg-yellow-500/10 border border-yellow-500/20 rounded-lg p-3 text-sm">
                    <p className="text-yellow-400 font-medium">
                      Cuenta con suscripción activa
                    </p>

                    <p className="text-gray-300">
                      Usuario suscrito:{" "}
                      <span className="font-semibold">
                        @{subscriber.username}
                      </span>
                    </p>

                    <p className="text-xs text-gray-400 mt-1">
                      Si hay problemas con el acceso o la contraseña, contacta
                      con soporte.
                    </p>
                  </div>
                ) : (
                  <p className="text-xs text-green-400">
                    Sin suscripciones activas
                  </p>
                )}

                {/* ================= ACTIONS ================= */}
                <div className="pt-2">
                  <button
                    onClick={() => {
                      if (isInReview) {
                        alert(
                          "No puedes eliminar esta cuenta.\n\n" +
                            "La cuenta está actualmente en revisión por un reporte.\n\n" +
                            "Debes esperar a que el equipo de soporte finalice el proceso."
                        );
                        return;
                      }

                      if (hasActiveSubscription) {
                        alert(
                          "No puedes eliminar esta cuenta.\n\n" +
                            "Existe una suscripción activa.\n\n" +
                            "Usuario suscrito: @" +
                            subscriber.username +
                            "\n\n" +
                            "Si hay problemas con el acceso o la contraseña, " +
                            "por favor contacta con soporte."
                        );
                        return;
                      }

                      if (
                        confirm(
                          "¿Eliminar esta cuenta?\n\n" +
                            "Esta acción no se puede deshacer."
                        )
                      ) {
                        deleteAccount(acc.id);
                      }
                    }}
                    className={`px-4 py-2 rounded-lg text-sm ${
                      isInReview || hasActiveSubscription
                        ? "bg-gray-500/10 text-gray-400 cursor-not-allowed"
                        : "bg-red-500/10 hover:bg-red-500/20 text-red-400"
                    }`}
                  >
                    Eliminar
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </section>
  );
}
