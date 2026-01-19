interface Props {
  open: boolean;
  onAccept: () => void;
  onClose: () => void;
}

export default function TermsModal({ open, onAccept, onClose }: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-[#121826] border border-white/10 rounded-xl w-full max-w-lg p-6 text-white">
        <h2 className="text-xl font-semibold mb-4">
          Términos y condiciones
        </h2>

        <div className="h-48 overflow-y-auto text-sm text-gray-300 space-y-3 mb-4">
          <p>
            Multioff es una plataforma de suscripción de cuentas digitales.
            El acceso a una cuenta no garantiza disponibilidad permanente.
          </p>
          <p>
            El uso indebido de la plataforma puede ocasionar la suspensión
            de la cuenta sin reembolso.
          </p>
          <p>
            El correo electrónico es un dato privado y solo se utilizará
            para autenticación y soporte.
          </p>
        </div>

        <div className="flex justify-end gap-3">
          <button
            onClick={onClose}
            className="px-4 py-2 text-sm text-gray-400 hover:text-white"
          >
            Cancelar
          </button>

          <button
            onClick={onAccept}
            className="px-4 py-2 bg-[#5B6CFF] rounded-lg hover:bg-[#6F7DFF]"
          >
            Aceptar y continuar
          </button>
        </div>
      </div>
    </div>
  );
}
