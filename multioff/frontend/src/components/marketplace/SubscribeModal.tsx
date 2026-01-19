interface Props {
  open: boolean;
  account: any;
  onConfirm: () => void;
  onCancel: () => void;
}

export default function SubscribeModal({
  open,
  account,
  onConfirm,
  onCancel,
}: Props) {
  if (!open || !account) return null;

  const games = Array.isArray(account.games) ? account.games : [];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70">
      <div className="bg-[#0f1224] w-full max-w-lg rounded-2xl p-6 space-y-5">

        {/* HEADER */}
        <h2 className="text-xl font-bold">
          Confirmar suscripción
        </h2>

        {/* INFO */}
        <div className="space-y-2 text-sm text-gray-300">
          <p>
            <strong>Título:</strong> {account.title}
          </p>

          <p>
            <strong>Plataforma:</strong> {account.platform}
          </p>

          <p>
            <strong>Consola:</strong> {account.console}
          </p>

          <p>
            <strong>Publicado por:</strong>{" "}
            {account.owner?.username ?? "Usuario"}
          </p>

          {/* JUEGOS */}
          <div>
            <strong>Juegos incluidos:</strong>

            {games.length > 0 ? (
              <ul className="list-disc pl-5 mt-1 max-h-32 overflow-y-auto">
                {games.map((game: any) => (
                  <li key={game.id}>
                    {game.name}
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-xs text-gray-400 mt-1">
                Juegos no especificados
              </p>
            )}
          </div>

          {/* PRECIO */}
          <p className="text-[#4e5fff] font-semibold text-lg pt-2">
            Precio: ${account.price}
          </p>

          <p className="text-xs text-gray-400">
            Al suscribirte aceptas utilizar la cuenta de forma responsable
            y cumplir las normas de la plataforma.
          </p>
        </div>

        {/* ACTIONS */}
        <div className="flex justify-end gap-3 pt-4">
          <button
            onClick={onCancel}
            className="px-4 py-2 rounded-lg bg-white/10 hover:bg-white/20"
          >
            Cancelar
          </button>

          <button
            onClick={onConfirm}
            className="px-4 py-2 rounded-lg bg-[#4e5fff] hover:bg-[#3b4cff]"
          >
            Confirmar suscripción
          </button>
        </div>
      </div>
    </div>
  );
}
