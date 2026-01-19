import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, Link } from "react-router-dom";
import { useLoginMutation } from "../../hooks/useAuthMutations";
import { loginSchema, type LoginInput } from "../../schemas/auth.schema";
import Input from "../../components/ui/Input";
import Button from "../../components/ui/Button";
import { useAuth } from "../../contexts/AuthContext";
import { useState } from "react";

export default function Login() {
  const navigate = useNavigate();
  const { login: authLogin } = useAuth();
  const { mutateAsync: loginMutation, isPending } = useLoginMutation();

  const [formError, setFormError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: LoginInput) => {
    try {
      setFormError(null);

      const response = await loginMutation(data);
      authLogin(response.token);

      navigate("/marketplace", { replace: true });
    } catch (error: any) {
      setFormError(
        error?.response?.data?.message ||
          "Error al iniciar sesión"
      );
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-[#0B0E14] text-white">

      {/* ================= LEFT IMAGE ================= */}
      <div className="hidden lg:block relative overflow-hidden">
        <img
          src="https://i.ibb.co/Jw8dgNj6/imagen-2025-12-24-154212976-1.png"
          alt="Gaming background"
          className="absolute inset-0 w-full h-full object-cover"
        />

        <div className="absolute inset-0 bg-black/40" />

        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(to right, rgba(11,14,20,0) 55%, rgba(11,14,20,0.75) 80%, rgba(11,14,20,1) 100%)",
          }}
        />

        <div className="relative z-10 p-12 h-full flex flex-col justify-end">
          <h1 className="text-4xl font-bold leading-tight">
            Bienvenido a <span className="text-[#5B6CFF]">Multioff</span>
          </h1>
          <p className="mt-4 text-gray-300 max-w-md">
            Accede a cuentas digitales listas para jugar,
            compartidas de forma segura.
          </p>
        </div>
      </div>

      {/* ================= FORM ================= */}
      <div className="flex items-center justify-center px-6">
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full max-w-md bg-[#121826] border border-white/10 rounded-2xl p-8 shadow-2xl"
        >
          <h2 className="text-2xl font-semibold mb-2">
            Iniciar sesión
          </h2>
          <p className="text-sm text-gray-400 mb-4">
            Ingresa tus credenciales para continuar
          </p>

          {formError && (
            <div className="mb-4 p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded">
              {formError}
            </div>
          )}

          <div className="space-y-4">
            <Input
              label="Correo electrónico"
              type="email"
              error={errors.email}
              disabled={isPending}
              className="bg-[#1A2033] border-white/10 text-white"
              {...register("email")}
            />

            <Input
              label="Contraseña"
              type="password"
              error={errors.password}
              disabled={isPending}
              className="bg-[#1A2033] border-white/10 text-white"
              {...register("password")}
            />
          </div>

          <Button
            type="submit"
            loading={isPending}
            disabled={isPending}
            className="w-full mt-6 bg-[#5B6CFF] hover:bg-[#6F7DFF]"
          >
            Entrar
          </Button>

          <div className="flex justify-between items-center mt-6 text-sm">
            <span className="text-gray-400">
              ¿No tienes cuenta?
            </span>
            <Link
              to="/register"
              className="text-[#5B6CFF] hover:underline"
            >
              Regístrate
            </Link>
          </div>
        </form>
      </div>
    </div>
  );
}
