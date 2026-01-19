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

  const {
    register: registerField,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterInput>({
    resolver: zodResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterInput) => {
    try {
      await register({
        username: data.username,
        email: data.email,
        password: data.password,
        termsAccepted: data.termsAccepted,
      });

      navigate("/login", {
        state: { message: "¡Registro exitoso! Inicia sesión." },
      });
    } catch {
      // el error ya se muestra abajo
    }
  };

  return (
    <>
      <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] bg-[#0B0E14] text-white">
        {/* LEFT IMAGE */}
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
        </div>

        {/* FORM */}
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

            {/* ERROR BACKEND */}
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
                {...registerField("username")}
              />

              <Input
                label="Correo electrónico"
                type="email"
                error={errors.email}
                disabled={isPending}
                {...registerField("email")}
              />

              <Input
                label="Contraseña"
                type="password"
                error={errors.password}
                disabled={isPending}
                {...registerField("password")}
              />

              <Input
                label="Confirmar contraseña"
                type="password"
                error={errors.confirmPassword}
                disabled={isPending}
                {...registerField("confirmPassword")}
              />
            </div>

            {/* ✅ CHECKBOX LEGAL */}
            <div className="mt-4">
              <label className="flex items-start gap-2 text-sm text-gray-300">
                <input
                  type="checkbox"
                  className="mt-1 accent-[#5B6CFF]"
                  {...registerField("termsAccepted")}
                />
                <span>
                  He leído y acepto los{" "}
                  <button
                    type="button"
                    onClick={() => setShowTerms(true)}
                    className="text-[#5B6CFF] hover:underline"
                  >
                    Términos y Condiciones
                  </button>{" "}
                  y la{" "}
                  <Link
                    to="/legal/privacy"
                    target="_blank"
                    className="text-[#5B6CFF] hover:underline"
                  >
                    Política de Privacidad
                  </Link>
                  .
                </span>
              </label>

              {errors.termsAccepted && (
                <p className="mt-1 text-sm text-red-400">
                  {errors.termsAccepted.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              loading={isPending}
              disabled={isPending}
              className="w-full mt-5 bg-[#5B6CFF]"
            >
              Crear cuenta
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

      {/* MODAL SOLO INFORMATIVO */}
      <TermsModal
        open={showTerms}
        onAccept={() => setShowTerms(false)}
        onClose={() => setShowTerms(false)}
      />
    </>
  );
}
