interface Props {
  open: boolean;
  onAccept: () => void;
  onCancel: () => void;
}

export default function PublishAgreementModal({
  open,
  onAccept,
  onCancel,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-[#0f1224] max-w-lg w-full rounded-2xl p-6 space-y-4">

        <h2 className="text-xl font-bold">
          📄 Acuerdo de publicación de cuenta
        </h2>

        <div className="max-h-80 overflow-y-auto space-y-4 text-sm text-gray-300">

          <section>
            <h3 className="font-semibold text-white">
              🔐 Seguridad de la cuenta
            </h3>
            <ul className="list-disc pl-5">
              <li>Se recomienda activar la autenticación en dos pasos (2FA).</li>
              <li>No utilice contraseñas personales o reutilizadas.</li>
              <li>No comparta la información de la cuenta fuera de Multioff.</li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-white">
              ⏳ Al finalizar la suscripción
            </h3>
            <ul className="list-disc pl-5">
              <li>Cambiar la contraseña de la cuenta.</li>
              <li>Revocar accesos y dispositivos conectados.</li>
              <li>Revisar actividad reciente de la cuenta.</li>
            </ul>
          </section>

          <section>
            <h3 className="font-semibold text-white">
              ⚠️ Responsabilidad del usuario
            </h3>
            <p>
              El propietario de la cuenta es responsable del uso que se haga
              durante el período de suscripción. Multioff actúa únicamente
              como intermediario y no se responsabiliza por usos indebidos
              derivados del incumplimiento de estas recomendaciones.
            </p>
          </section>

        </div>

        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20"
          >
            Cancelar
          </button>
          <button
            onClick={onAccept}
            className="px-4 py-2 rounded-lg bg-[#4e5fff] hover:bg-[#3b4cff]"
          >
            Aceptar y publicar
          </button>
        </div>
      </div>
    </div>
  );
}
