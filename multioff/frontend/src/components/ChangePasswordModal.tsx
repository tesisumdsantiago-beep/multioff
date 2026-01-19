import { useState } from "react";
import { createPortal } from "react-dom";
import Input from "./ui/Input";
import Button from "./ui/Button";
import { useChangePassword } from "../hooks/useChangePassword";

interface Props {
  open: boolean;
  onClose: () => void;
}

export default function ChangePasswordModal({ open, onClose }: Props) {
  const { mutateAsync, isPending } = useChangePassword();

  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);

    /* ===== VALIDACIONES FRONTEND ===== */
    if (newPassword !== confirmPassword) {
      setError("Las contraseñas no coinciden");
      return;
    }

    if (newPassword.length < 6) {
      setError("La nueva contraseña debe tener al menos 6 caracteres");
      return;
    }

    if (!/[A-Z]/.test(newPassword)) {
      setError("Debe contener al menos una mayúscula");
      return;
    }

    if (!/[a-z]/.test(newPassword)) {
      setError("Debe contener al menos una minúscula");
      return;
    }

    if (!/\d/.test(newPassword)) {
      setError("Debe contener al menos un número");
      return;
    }

    try {
      await mutateAsync({
        currentPassword,
        newPassword,
      });

      setSuccess("Contraseña actualizada correctamente");

      setCurrentPassword("");
      setNewPassword("");
      setConfirmPassword("");

      setTimeout(() => {
        onClose();
        setSuccess(null);
      }, 1200);
    } catch (err: any) {
      setError(
        err?.response?.data?.message || "Error al cambiar contraseña"
      );
    }
  };

  return createPortal(
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      {/* OVERLAY */}
      <div
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
        onClick={onClose}
      />

      {/* MODAL */}
      <form
        onSubmit={handleSubmit}
        className="relative z-10 w-full max-w-md bg-[#0f1224] border border-white/10 rounded-2xl p-6 shadow-2xl animate-fadeIn"
      >
        <h2 className="text-xl font-semibold mb-1">
          Cambiar contraseña
        </h2>

        <p className="text-sm text-gray-400 mb-4">
          Ingresa tu contraseña actual y define una nueva.
        </p>

        {error && (
          <div className="mb-3 p-2 text-sm bg-red-500/10 text-red-400 rounded">
            {error}
          </div>
        )}

        {success && (
          <div className="mb-3 p-2 text-sm bg-green-500/10 text-green-400 rounded">
            {success}
          </div>
        )}

        <div className="space-y-3">
          <Input
            label="Contraseña actual"
            type="password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            disabled={isPending}
            className="bg-[#1A2033] border-white/10 text-white"
          />

          <Input
            label="Nueva contraseña"
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            disabled={isPending}
            className="bg-[#1A2033] border-white/10 text-white"
          />

          <Input
            label="Confirmar nueva contraseña"
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            disabled={isPending}
            className="bg-[#1A2033] border-white/10 text-white"
          />
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            type="button"
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm text-gray-400 hover:bg-white/5"
            disabled={isPending}
          >
            Cancelar
          </button>

          <Button
            type="submit"
            loading={isPending}
            disabled={isPending}
            className="bg-[#5B6CFF] hover:bg-[#6F7DFF]"
          >
            Actualizar
          </Button>
        </div>
      </form>
    </div>,
    document.body
  );
}
