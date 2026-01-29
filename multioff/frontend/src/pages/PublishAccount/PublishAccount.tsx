import { useForm } from "react-hook-form";
import { useCreateAccount } from "../../hooks/useCreateAccount";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import GameSelector from "../../components/GameSelector";
import PublishAgreementModal from "../../components/PublishAgreementModal";
import PublishErrorModal from "../../components/PublishErrorModal";

/* ================= TIPOS ================= */

interface SelectedGame {
  id: number;
  name: string;
  background_image: string;
}

interface PublishAccountForm {
  title: string;
  platform: "PlayStation" | "Xbox" | "Steam";
  consoleType: string;
  subscriptionPlan: "WEEK" | "MONTH" | "TRIMESTER";
}

interface PendingPublishData {
  title: string;
  platform: string;
  console: string;
  price: number; // ✅ AÑADIDO
  subscriptionPlan: "WEEK" | "MONTH" | "TRIMESTER";
  games: SelectedGame[];
  credentials?: {
    login: string;
    password: string;
    loginType: "EMAIL" | "PHONE";
  };
}


/* ================= CONFIG ================= */

const CONSOLES_BY_PLATFORM: Record<string, string[]> = {
  PlayStation: ["PS4", "PS5"],
  Xbox: ["Xbox One", "Xbox Series S", "Xbox Series X"],
  Steam: ["PC"],
};

const SUBSCRIPTION_PLANS = {
  WEEK: {
    label: "7 días",
    price: 5,
    description: "Acceso corto / prueba",
  },
  MONTH: {
    label: "30 días",
    price: 12,
    description: "Más popular",
  },
  TRIMESTER: {
    label: "90 días",
    price: 30,
    description: "Ahorra $6",
  },
};

/* ================= COMPONENTE ================= */

export default function PublishAccount() {
  const navigate = useNavigate();
  const { mutate: createAccount, isPending } = useCreateAccount();

  const [selectedGames, setSelectedGames] = useState<SelectedGame[]>([]);
  const [showAgreement, setShowAgreement] = useState(false);
  const [pendingData, setPendingData] =
    useState<PendingPublishData | null>(null);
  const [success, setSuccess] = useState(false);

  /* Credenciales */
  const [loginType, setLoginType] =
    useState<"EMAIL" | "PHONE">("EMAIL");
  const [login, setLogin] = useState("");
  const [password, setPassword] = useState("");

  /* Error modal */
  const [errorOpen, setErrorOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const {
    register,
    handleSubmit,
    watch,
    resetField,
  } = useForm<PublishAccountForm>();

  const platform = watch("platform");
  const subscriptionPlan = watch("subscriptionPlan");

  /* ================= EFECTOS ================= */

  useEffect(() => {
    resetField("consoleType");
    setSelectedGames([]);
  }, [platform, resetField]);

  /* ================= JUEGOS ================= */

  const addGame = (game: SelectedGame) => {
    if (selectedGames.some((g) => g.id === game.id)) return;
    setSelectedGames((prev) => [...prev, game]);
  };

  const removeGame = (id: number) => {
    setSelectedGames((prev) => prev.filter((g) => g.id !== id));
  };

  /* ================= SUBMIT ================= */

const onSubmit = (data: PublishAccountForm) => {
  if (selectedGames.length === 0) return;

  const plan = SUBSCRIPTION_PLANS[data.subscriptionPlan];

  setPendingData({
    title: data.title,
    platform: data.platform,
    console: data.consoleType,
    price: plan.price, // ✅ CLAVE
    subscriptionPlan: data.subscriptionPlan,
    games: selectedGames,
    credentials:
      login && password
        ? { login, password, loginType }
        : undefined,
  });

  setShowAgreement(true);
};


  const confirmPublish = () => {
    if (!pendingData) return;

    createAccount(pendingData, {
      onSuccess: () => {
        setShowAgreement(false);
        setSuccess(true);
        setTimeout(() => navigate("/marketplace"), 1500);
      },
      onError: (error: any) => {
        setShowAgreement(false);

        const message =
          error?.response?.data?.message ||
          "Esta cuenta ya existe o no cumple con las políticas de publicación.";

        setErrorMessage(message);
        setErrorOpen(true);
      },
    });
  };

  /* ================= RENDER ================= */

  return (
    <div className="min-h-[calc(100vh-220px)] flex justify-center">
      <div className="w-full max-w-xl space-y-6">
        {/* HEADER */}
        <header className="text-center sm:text-left">
          <h1 className="text-2xl sm:text-3xl font-bold">
            Publicar cuenta
          </h1>
          <p className="text-sm text-gray-400 mt-1">
            Completa los datos para publicar tu cuenta
          </p>
        </header>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6 bg-[#0f1320] p-4 sm:p-8 rounded-2xl border border-white/5"
        >
          {/* DATOS */}
          <section className="space-y-4">
            <input
              {...register("title", { required: true })}
              placeholder="Título de la cuenta"
              className="bg-[#13112e] px-4 py-2 rounded-lg w-full"
            />

            <select
              {...register("platform", { required: true })}
              className="w-full bg-[#13112e] px-4 py-2 rounded-lg"
            >
              <option value="">Plataforma</option>
              <option value="PlayStation">PlayStation</option>
              <option value="Xbox">Xbox</option>
              <option value="Steam">PC (Steam)</option>
            </select>

            <select
              {...register("consoleType", { required: true })}
              disabled={!platform}
              className="w-full bg-[#13112e] px-4 py-2 rounded-lg disabled:opacity-50"
            >
              <option value="">Consola</option>
              {platform &&
                CONSOLES_BY_PLATFORM[platform].map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
            </select>
          </section>

          {/* JUEGOS */}
          <section className="space-y-3">
            <GameSelector platform={platform} onSelect={addGame} />

            {selectedGames.length > 0 && (
              <div className="flex flex-wrap gap-2">
                {selectedGames.map((game) => (
                  <span
                    key={game.id}
                    className="flex items-center gap-2 bg-[#13112e] px-3 py-1 rounded-full text-sm"
                  >
                    {game.name}
                    <button
                      type="button"
                      onClick={() => removeGame(game.id)}
                      className="text-red-400"
                    >
                      ✕
                    </button>
                  </span>
                ))}
              </div>
            )}
          </section>

          {/* PLAN */}
          <select
            {...register("subscriptionPlan", { required: true })}
            className="w-full bg-[#13112e] px-4 py-2 rounded-lg"
          >
            <option value="">Selecciona un plan</option>
            {Object.entries(SUBSCRIPTION_PLANS).map(
              ([key, plan]) => (
                <option key={key} value={key}>
                  {plan.label} — ${plan.price}
                </option>
              )
            )}
          </select>

          {subscriptionPlan && (
            <p className="text-xs text-gray-400">
              {SUBSCRIPTION_PLANS[subscriptionPlan].description}
            </p>
          )}

          {/* CREDENCIALES */}
          <section className="bg-[#13112e] p-4 rounded-xl space-y-4">
            <div className="flex gap-4 text-sm">
              <label>
                <input
                  type="radio"
                  checked={loginType === "EMAIL"}
                  onChange={() => setLoginType("EMAIL")}
                />{" "}
                Email
              </label>
              <label>
                <input
                  type="radio"
                  checked={loginType === "PHONE"}
                  onChange={() => setLoginType("PHONE")}
                />{" "}
                Teléfono
              </label>
            </div>

            <input
              className="w-full bg-[#0f1320] px-4 py-2 rounded-lg"
              placeholder={
                loginType === "EMAIL"
                  ? "Correo"
                  : "Teléfono"
              }
              value={login}
              onChange={(e) => setLogin(e.target.value)}
            />

            <input
              type="password"
              className="w-full bg-[#0f1320] px-4 py-2 rounded-lg"
              placeholder="Contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </section>

          <button
            type="submit"
            disabled={isPending || selectedGames.length === 0}
            className="w-full bg-[#4e5fff] py-3 rounded-xl font-semibold disabled:opacity-40"
          >
            Publicar cuenta
          </button>
        </form>

        {/* MODALES */}
        <PublishAgreementModal
          open={showAgreement}
          onCancel={() => setShowAgreement(false)}
          onAccept={confirmPublish}
        />

        <PublishErrorModal
          open={errorOpen}
          message={errorMessage}
          onClose={() => setErrorOpen(false)}
        />

        {success && (
          <div className="fixed bottom-6 right-6 bg-green-600 text-white px-4 py-3 rounded-xl">
            ✅ Cuenta publicada correctamente
          </div>
        )}
      </div>
    </div>
  );
}
