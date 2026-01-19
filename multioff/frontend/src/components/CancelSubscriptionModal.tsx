interface Props {
  open: boolean;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function CancelSubscriptionModal({
  open,
  onConfirm,
  onCancel,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-[#0f1224] max-w-lg w-full rounded-2xl p-6 space-y-4">

        <h2 className="text-xl font-bold text-red-400">
          ⚠️ Cancelar suscripción
        </h2>

        <div className="text-sm text-gray-300 space-y-3">
          <p>
            Al cancelar esta suscripción, <strong>el dinero no será reembolsado</strong>,
            ya que el acceso a la cuenta fue concedido inmediatamente tras la compra.
          </p>

          <p>
            Solo en caso de <strong>incumplimiento por parte del propietario de la cuenta</strong>
            (por ejemplo, cambio de contraseña, bloqueo de acceso o información incorrecta),
            podrás solicitar una revisión del caso.
          </p>

          <div className="bg-[#13112e] rounded-xl p-3 space-y-1">
            <p className="font-semibold text-white">
              📩 Contacto de soporte
            </p>
            <p className="text-xs">
              support@multioff.app
            </p>
            <p className="text-xs text-gray-400">
              Incluye en el correo:
            </p>
            <ul className="list-disc pl-5 text-xs text-gray-400">
              <li>ID de la suscripción</li>
              <li>Correo registrado</li>
              <li>Descripción del problema</li>
              <li>Evidencia (capturas, mensajes, etc.)</li>
            </ul>
          </div>

          <p className="text-xs text-gray-500">
            Al confirmar, aceptas estas condiciones.
          </p>
        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20"
          >
            Volver
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-red-500 hover:bg-red-600 text-white"
          >
            Confirmar cancelación
          </button>
        </div>
      </div>
    </div>
  );
}
