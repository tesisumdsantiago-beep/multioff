import { useState } from "react";
import { useSubscriptionHistory } from "../../../hooks/useSubscriptionHistory";
import { useCancelSubscription } from "../../../hooks/useCancelSubscription";
import CancelSubscriptionModal from "../../../components/CancelSubscriptionModal";
import { ViewCredentialsModal } from "../../../components/ViewCredentialsModal";
import EscrowActions from "../../../components/escrow/EscrowActions";

/* ===== UTILS ===== */

function formatDate(date: string | Date) {
  return new Date(date).toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function getRemainingDays(endDate: string | Date) {
  const now = new Date();
  const end = new Date(endDate);
  const diff = end.getTime() - now.getTime();
  return Math.ceil(diff / (1000 * 60 * 60 * 24));
}

export default function SubscriptionsSection() {
  const { data: subscriptions = [] } = useSubscriptionHistory();
  const { mutate: cancelSubscription } = useCancelSubscription();

  const [openCancelModal, setOpenCancelModal] = useState(false);
  const [selectedSubscriptionId, setSelectedSubscriptionId] =
    useState<number | null>(null);

  const [selectedAccountId, setSelectedAccountId] =
    useState<number | null>(null);

  const confirmCancelSubscription = () => {
    if (!selectedSubscriptionId) return;

    cancelSubscription(selectedSubscriptionId, {
      onSuccess: () => {
        setOpenCancelModal(false);
        setSelectedSubscriptionId(null);

        alert(
          "La suscripción fue cancelada correctamente.\n\n" +
            "El dinero no es reembolsable. Si tienes un problema, contacta a soporte."
        );
      },
    });
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold">Mis suscripciones</h1>

      {subscriptions.length === 0 ? (
        <p className="text-gray-400">
          No tienes historial de suscripciones.
        </p>
      ) : (
        <div className="space-y-4">
          {subscriptions.map((sub: any) => {
            const isActive = sub.status === "ACTIVE";
            const isCanceled = sub.status === "CANCELED";
            const isExpired = sub.status === "EXPIRED";

            const isEscrowPending = sub.escrowStatus === "PENDING";
            const isEscrowConfirmed = sub.escrowStatus === "CONFIRMED";

            const remainingDays = getRemainingDays(sub.endDate);

            return (
              <div
                key={sub.id}
                className="bg-[#13112e] rounded-xl p-4 space-y-4"
              >
                {/* =====================
                    HEADER
                   ===================== */}
                <div>
                  <p className="font-semibold text-lg">
                    {sub.account.title}
                  </p>
                  <p className="text-sm text-gray-400">
                    {sub.account.platform}
                  </p>
                </div>

                {/* =====================
                    INFO
                   ===================== */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-sm">
                  <div>
                    <p className="text-gray-400">Inicio</p>
                    <p>{formatDate(sub.startDate)}</p>
                  </div>

                  <div>
                    <p className="text-gray-400">Fin</p>
                    <p>{formatDate(sub.endDate)}</p>
                  </div>

                  <div>
                    <p className="text-gray-400">Estado</p>
                    <p
                      className={
                        isActive
                          ? "text-green-400"
                          : isCanceled
                          ? "text-red-400"
                          : isExpired
                          ? "text-yellow-400"
                          : "text-gray-400"
                      }
                    >
                      {isActive
                        ? `${remainingDays} días restantes`
                        : isCanceled
                        ? "Cancelada"
                        : "Expirada"}
                    </p>
                  </div>
                </div>

                {/* =====================
                    ESCROW (solo si ACTIVA)
                   ===================== */}
                {isActive && isEscrowPending && (
                  <EscrowActions
                    subscriptionId={sub.id}
                    escrowStatus={sub.escrowStatus}
                    escrowCreatedAt={sub.escrowCreatedAt}
                    subscriptionStatus={sub.status}
                  />
                )}

                {/* =====================
                    ACCIONES (SOLO SI ACTIVA)
                   ===================== */}
                {isActive && (
                  <div className="flex gap-3 pt-2">
                    {/* VER CREDENCIALES */}
                    <button
                      onClick={() =>
                        setSelectedAccountId(sub.account.id)
                      }
                      className="flex-1 text-sm px-4 py-2 rounded-lg bg-[#4e5fff]/20 text-[#4e5fff]"
                    >
                      Ver credenciales
                    </button>

                    {/* CANCELAR (solo si escrow confirmado) */}
                    {isEscrowConfirmed && (
                      <button
                        onClick={() => {
                          setSelectedSubscriptionId(sub.id);
                          setOpenCancelModal(true);
                        }}
                        className="flex-1 text-sm px-4 py-2 rounded-lg bg-red-500/10 text-red-400"
                      >
                        Cancelar
                      </button>
                    )}
                  </div>
                )}

                {/* =====================
                    MENSAJES DE ESTADO
                   ===================== */}
                {isCanceled && (
                  <p className="text-sm text-red-400 italic">
                    Esta suscripción fue cancelada.
                  </p>
                )}

                {isExpired && (
                  <p className="text-sm text-yellow-400 italic">
                    Esta suscripción ha expirado.
                  </p>
                )}
              </div>
            );
          })}
        </div>
      )}

      {/* =====================
          MODAL CANCELAR
         ===================== */}
      <CancelSubscriptionModal
        open={openCancelModal}
        onCancel={() => {
          setOpenCancelModal(false);
          setSelectedSubscriptionId(null);
        }}
        onConfirm={confirmCancelSubscription}
      />

      {/* =====================
          MODAL CREDENCIALES
         ===================== */}
      {selectedAccountId && (
        <ViewCredentialsModal
          accountId={selectedAccountId}
          open={true}
          onClose={() => setSelectedAccountId(null)}
        />
      )}
    </section>
  );
}
