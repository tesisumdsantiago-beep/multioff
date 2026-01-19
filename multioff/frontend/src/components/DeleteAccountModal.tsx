import { useState } from "react";
import Input from "./ui/Input";
import Button from "./ui/Button";

interface Props {
  open: boolean;
  onClose: () => void;
  onConfirm: (password: string) => Promise<void>;
}

export default function DeleteAccountModal({
  open,
  onClose,
  onConfirm,
}: Props) {
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);

  if (!open) return null;

  const handleConfirm = async () => {
    if (!password) {
      setError("Debes ingresar tu contraseña");
      return;
    }

    try {
      setError(null);
      await onConfirm(password);
    } catch (err: any) {
      setError(
        err?.response?.data?.message ||
          "Error al eliminar la cuenta"
      );
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-[#121826] border border-red-500/30 rounded-xl w-full max-w-md p-6 text-white">
        <h2 className="text-xl font-semibold text-red-400 mb-3">
          Eliminar cuenta
        </h2>

        <p className="text-sm text-gray-300 mb-4">
          Esta acción es <strong>permanente</strong>. Se eliminarán
          todas tus cuentas publicadas y suscripciones activas.
        </p>

        {error && (
          <div className="mb-3 p-2 bg-red-500/10 text-red-400 rounded text-sm">
            {error}
          </div>
        )}

        <Input
          label="Contraseña actual"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          className="bg-[#1A2033] border-white/10 text-white"
        />

        <div className="flex justify-end gap-3 mt-5">
          <button
            onClick={onClose}
            className="text-sm text-gray-400 hover:text-white"
          >
            Cancelar
          </button>

          <Button
            onClick={handleConfirm}
            className="bg-red-600 hover:bg-red-700"
          >
            Eliminar definitivamente
          </Button>
        </div>
      </div>
    </div>
  );
}
