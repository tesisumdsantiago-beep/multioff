import { useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import { deleteMyAccount } from "../../../services/user.service";
import DeleteAccountModal from "../../../components/DeleteAccountModal";

export default function DeleteAccountSection() {
  const { logout } = useAuth();
  const [open, setOpen] = useState(false);

  const confirmDelete = async (password: string) => {
    await deleteMyAccount(password);
    logout();
  };

  return (
    <section className="space-y-4">
      <h1 className="text-2xl font-bold text-red-400">Eliminar cuenta</h1>

      <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 text-sm space-y-3">
        <p>⚠️ Esta acción es permanente.</p>
        <ul className="list-disc list-inside text-red-400">
          <li>Se eliminarán tus suscripciones</li>
          <li>Se eliminarán tus cuentas</li>
          <li>Se eliminará tu usuario</li>
        </ul>
      </div>

      <button
        onClick={() => setOpen(true)}
        className="bg-red-600 hover:bg-red-700 px-5 py-2 rounded-lg"
      >
        Eliminar definitivamente mi cuenta
      </button>

      <DeleteAccountModal
        open={open}
        onClose={() => setOpen(false)}
        onConfirm={confirmDelete}
      />
    </section>
  );
}
