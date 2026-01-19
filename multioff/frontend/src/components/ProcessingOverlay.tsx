import { createPortal } from "react-dom";

export default function ProcessingOverlay({
  open,
  text = "Procesando pago...",
}: {
  open: boolean;
  text?: string;
}) {
  if (!open) return null;

  return createPortal(
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/80 backdrop-blur-sm">
      <div className="flex flex-col items-center gap-4">
        {/* SPINNER */}
        <div className="w-12 h-12 border-4 border-white/20 border-t-[#5B6CFF] rounded-full animate-spin" />

        <p className="text-gray-200 text-sm">{text}</p>
      </div>
    </div>,
    document.body
  );
}
