import { useState } from "react";
import { createPortal } from "react-dom";
import { useMyPaymentMethods } from "../hooks/useMyPaymentMethods";
import AddPaymentMethodForm from "./AddPaymentMethodForm";
import ProcessingOverlay from "./ProcessingOverlay";
import Button from "./ui/Button";
import { usePayment } from "../hooks/usePayment";
import GameMosaic from "./marketplace/GameMosaic";

/* ================= UTIL ================= */

function calculateExpiration(price: number) {
  const date = new Date();
  if (price === 5) date.setDate(date.getDate() + 7);
  if (price === 12) date.setDate(date.getDate() + 30);
  if (price === 30) date.setDate(date.getDate() + 90);

  return date.toLocaleDateString("es-CO", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export default function CheckoutModal({
  open,
  onClose,
  account,
}: any) {
  const { data: methods = [], refetch } = useMyPaymentMethods();
  const { createIntent, confirmIntent } = usePayment();

  const [selected, setSelected] = useState<number | null>(null);
  const [adding, setAdding] = useState(false);
  const [processing, setProcessing] = useState(false);
  const [captchaOk, setCaptchaOk] = useState(false);

  if (!open) return null;

  const handlePay = async () => {
    if (!selected) return alert("Selecciona un método de pago");
    if (!captchaOk) return alert("Confirma que no eres un robot");

    setProcessing(true);
    try {
      const intent = await createIntent.mutateAsync({
        accountId: account.id,
        method: "CARD",
      });

      await new Promise((r) => setTimeout(r, 1000));

      await confirmIntent.mutateAsync({
        intentId: intent.id,
        success: true,
      });

      alert("✅ Pago exitoso. Suscripción activada.");
      onClose();
    } finally {
      setProcessing(false);
    }
  };

  return createPortal(
    <>
      <ProcessingOverlay open={processing} />

      <div className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center px-4">
        <div className="relative w-full max-w-5xl rounded-2xl bg-gradient-to-br from-[#0f1224] to-[#0b0e1a] border border-white/10">

          {/* CERRAR */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 text-white text-xl hover:opacity-70"
          >
            ✕
          </button>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 p-8">

            {/* ================= LEFT ================= */}
            <div className="space-y-4">
              <h2 className="text-2xl font-semibold text-white">
                Confirmar suscripción
              </h2>

              <p className="text-gray-300">
                {account.title} · <span className="text-white">${account.price}</span>
              </p>

              <p className="text-xs text-gray-400">
                Acceso válido hasta{" "}
                <span className="text-white">
                  {calculateExpiration(account.price)}
                </span>
              </p>

              <GameMosaic games={account.games} />

              <div>
                <p className="text-xs text-gray-400 mb-1">Juegos incluidos</p>
                <ul className="text-sm text-white space-y-1">
                  {account.games.map((g: any) => (
                    <li key={g.id}>• {g.name}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* ================= RIGHT ================= */}
            <div className="space-y-6">

              {/* MÉTODO */}
              {!adding && (
                <div>
                  <h3 className="text-sm font-semibold text-white mb-2">
                    Método de pago
                  </h3>

                  {methods.map((m: any) => (
                    <button
                      key={m.id}
                      onClick={() => setSelected(m.id)}
                      className={`w-full px-4 py-3 rounded-xl text-left text-white transition ${
                        selected === m.id
                          ? "bg-[#4e5fff]/30"
                          : "bg-white/5 hover:bg-white/10"
                      }`}
                    >
                      💳 {m.brand ?? m.type} **** {m.last4}
                    </button>
                  ))}

                  <button
                    onClick={() => setAdding(true)}
                    className="mt-2 text-sm text-[#5B6CFF] hover:underline"
                  >
                    + Agregar nuevo método
                  </button>
                </div>
              )}

              {adding && (
                <AddPaymentMethodForm
                  onCancel={() => setAdding(false)}
                  onSuccess={async () => {
                    await refetch();
                    setAdding(false);
                  }}
                />
              )}

              {/* CAPTCHA */}
              {!adding && (
                <label className="flex items-center gap-3 text-sm text-gray-300">
                  <input
                    type="checkbox"
                    checked={captchaOk}
                    onChange={(e) => setCaptchaOk(e.target.checked)}
                    className="accent-[#4e5fff]"
                  />
                  No soy un robot
                </label>
              )}

              {/* POLICY */}
              {!adding && (
                <p className="text-xs text-gray-400">
                  ⚠️ No hay reembolsos una vez activada la suscripción.
                </p>
              )}

              {/* CTA */}
              {!adding && (
                <Button
                  onClick={handlePay}
                  disabled={!captchaOk}
                  className="w-full bg-[#5B6CFF] text-lg py-3 mt-2"
                >
                  Pagar
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>
    </>,
    document.body
  );
}
