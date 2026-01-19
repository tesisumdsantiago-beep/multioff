import { useAccountCredentials } from "../hooks/useAccountCredentials";

interface Props {
  accountId: number;
  open: boolean;
  onClose: () => void;
}

export const ViewCredentialsModal = ({
  accountId,
  open,
  onClose,
}: Props) => {
  // SOLO se llama si el modal está abierto
  const { data, isLoading, error } = useAccountCredentials(
    accountId,
    open
  );

  if (!open) return null;

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50">
      <div className="bg-zinc-900 p-6 rounded-lg w-full max-w-md">
        <h2 className="text-xl font-bold mb-4">
          Credenciales de la cuenta
        </h2>

        {isLoading && (
          <p className="text-sm text-gray-400">
            Cargando credenciales...
          </p>
        )}

        {error && (
          <p className="text-sm text-red-400">
            No tienes permiso para ver estas credenciales.
          </p>
        )}

        {data && (
          <div className="space-y-3">
            <div>
              <p className="text-sm text-zinc-400">
                Tipo de acceso
              </p>
              <p>{data.loginType}</p>
            </div>

            <div>
              <p className="text-sm text-zinc-400">Login</p>
              <p className="break-all">{data.login}</p>
            </div>

            <div>
              <p className="text-sm text-zinc-400">
                Contraseña
              </p>
              <p className="break-all">{data.password}</p>
            </div>
          </div>
        )}

        <button
          className="mt-6 w-full bg-red-600 hover:bg-red-700 py-2 rounded"
          onClick={onClose}
        >
          Cerrar
        </button>
      </div>
    </div>
  );
};
