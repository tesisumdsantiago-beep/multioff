interface Props {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export default function ReportProblemModal({
  open,
  onCancel,
  onConfirm,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="bg-[#0f1224] rounded-2xl p-6 w-full max-w-md border border-white/10">
        <h2 className="text-lg font-semibold text-red-400">
          Reportar problema con la cuenta
        </h2>

        <p className="mt-4 text-sm text-gray-300 leading-relaxed">
          Al reportar un problema con esta cuenta:
        </p>

        <ul className="mt-3 text-sm text-gray-400 list-disc pl-5 space-y-2">
          <li>
            El dinero de la suscripción será <strong>reembolsado</strong>.
          </li>
          <li>
            La cuenta será <strong>revisada por el equipo de soporte</strong>.
          </li>
          <li>
            Si se confirma un incumplimiento o fraude, el usuario que publicó
            la cuenta podrá recibir <strong>sanciones</strong>.
          </li>
          <li>
            El uso indebido de esta opción puede generar restricciones en tu
            cuenta.
          </li>
        </ul>

        <p className="mt-4 text-sm text-gray-300">
          ¿Deseas continuar?
        </p>

        <div className="mt-6 flex gap-3">
          <button
            onClick={onCancel}
            className="flex-1 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 transition text-sm"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className="flex-1 px-4 py-2 rounded-lg bg-red-500/20 text-red-400 hover:bg-red-500/30 transition text-sm"
          >
            Reportar problema
          </button>
        </div>
      </div>
    </div>
  );
}
