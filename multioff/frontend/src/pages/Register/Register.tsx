// frontend/src/pages/Register/Register.tsx

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import { useRegisterMutation } from "../../hooks/useAuthMutations";
import { registerSchema, type RegisterInput } from "../../schemas/auth.schema";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useState } from "react";
import TermsModal from "../../components/TermsModal";

export default function Register() {
  const navigate = useNavigate();
  const { mutateAsync: register, isPending, error } =
    useRegisterMutation();

  const [showTerms, setShowTerms] = useState(false);
  const [pendingData, setPendingData] =
    useState<RegisterInput | null>(null);

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    setPendingData(data);
    setShowTerms(true);
  };

  const acceptTermsAndRegister = async () => {
    if (!pendingData) return;

    await register({
      username: pendingData.username,
      email: pendingData.email,
      password: pendingData.password,
      termsAccepted: true,
    });

    setShowTerms(false);
    navigate("/login", {
      state: { message: "¡Registro exitoso! Inicia sesión." },
    });
  };

  return (
    <>
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] bg-[#0B0E14] text-white">
        {/* ================= LEFT IMAGE ================= */}
        <div className="hidden lg:block relative overflow-hidden">
          <img
            src="https://4kwallpapers.com/images/walls/thumbs_3t/24321.jpg"
            alt="Gaming background"
            className="absolute inset-0 w-full h-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />

          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, rgba(11,14,20,0) 45%, rgba(11,14,20,0.8) 70%, rgba(11,14,20,1) 100%)",
            }}
          />

          <div className="relative z-10 p-12 h-full flex flex-col justify-end">
            <h1 className="text-4xl font-bold leading-tight">
              Únete a{" "}
              <span className="text-[#5B6CFF]">Multioff</span>
            </h1>
            <p className="mt-4 text-gray-300 max-w-md">
              Crea tu cuenta y accede a un marketplace de cuentas
              digitales listo para jugar.
            </p>
          </div>
        </div>

        {/* ================= FORM ================= */}
        <div className="flex items-center justify-center px-6">
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="w-full max-w-lg bg-[#121826] border border-white/10 rounded-2xl px-8 py-6 shadow-2xl"
          >
            <h2 className="text-2xl font-semibold mb-1">
              Crear cuenta
            </h2>
            <p className="text-sm text-gray-400 mb-5">
              Completa los datos para registrarte
            </p>

            {error && (
              <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded">
                {(error as any)?.response?.data?.message ||
                  "Error al registrar usuario"}
              </div>
            )}

            <div className="space-y-3">
              <Input
                label="Nombre de usuario"
                error={errors.username}
                disabled={isPending}
                className="bg-[#1A2033] border-white/10 text-white"
                {...registerField("username")}
              />

              <Input
                label="Correo electrónico"
                type="email"
                error={errors.email}
                disabled={isPending}
                className="bg-[#1A2033] border-white/10 text-white"
                {...registerField("email")}
              />

              <Input
                label="Contraseña"
                type="password"
                error={errors.password}
                disabled={isPending}
                className="bg-[#1A2033] border-white/10 text-white"
                {...registerField("password")}
              />

              <Input
                label="Confirmar contraseña"
                type="password"
                error={errors.confirmPassword}
                disabled={isPending}
                className="bg-[#1A2033] border-white/10 text-white"
                {...registerField("confirmPassword")}
              />
            </div>

            <Button
              type="submit"
              loading={isPending}
              disabled={isPending}
              className="w-full mt-5 bg-[#5B6CFF] hover:bg-[#6F7DFF]"
            >
              Continuar
            </Button>

            <div className="flex justify-between items-center mt-5 text-sm">
              <span className="text-gray-400">
                ¿Ya tienes cuenta?
              </span>
              <Link
                to="/login"
                className="text-[#5B6CFF] hover:underline"
              >
                Inicia sesión
              </Link>
            </div>
          </form>
        </div>
      </div>

      <TermsModal
        open={showTerms}
        onAccept={acceptTermsAndRegister}
        onClose={() => setShowTerms(false)}
      />
    </>
  );
}
