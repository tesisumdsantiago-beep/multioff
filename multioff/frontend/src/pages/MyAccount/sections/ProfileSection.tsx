import { useState } from "react";
import { useAuth } from "../../../contexts/AuthContext";
import ChangePasswordModal from "../../../components/ChangePasswordModal";

export default function ProfileSection() {
  const { user } = useAuth();
  const [openPasswordModal, setOpenPasswordModal] = useState(false);

  return (
    <section className="space-y-6">
      <h1 className="text-2xl font-bold">Mi perfil</h1>

      <div className="bg-[#13112e] rounded-xl p-4 space-y-4">
        <p>
          <strong>Usuario:</strong> @{user?.username}
        </p>

        <div className="space-y-2">
          <label className="text-sm text-gray-400">Correo electrónico</label>
          <input
            type="email"
            value={user?.email || ""}
            disabled
            className="w-full px-4 py-2 rounded-lg bg-[#0f1224] border border-white/10 text-gray-300 cursor-not-allowed"
          />
        </div>

        <button
          onClick={() => setOpenPasswordModal(true)}
          className="bg-[#4e5fff]/20 hover:bg-[#4e5fff]/30 text-[#4e5fff] px-4 py-2 rounded-lg text-sm"
        >
          🔒 Cambiar contraseña
        </button>
      </div>

      <ChangePasswordModal
        open={openPasswordModal}
        onClose={() => setOpenPasswordModal(false)}
      />
    </section>
  );
}
