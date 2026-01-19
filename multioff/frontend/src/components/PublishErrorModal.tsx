interface Props {
  open: boolean;
  title?: string;
  message: string;
  onClose: () => void;
}

export default function PublishErrorModal({
  open,
  title = "No se pudo publicar la cuenta",
  message,
  onClose,
}: Props) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-[#0f1224] w-full max-w-md rounded-2xl p-6 border border-white/10 space-y-4">
        <h2 className="text-xl font-bold text-red-400">
          {title}
        </h2>

        <p className="text-gray-300 leading-relaxed">
          {message}
        </p>

        <div className="pt-4 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 rounded-lg bg-[#4e5fff] hover:bg-[#3b4cff] transition text-sm"
          >
            Entendido
          </button>
        </div>
      </div>
    </div>
  );
}
