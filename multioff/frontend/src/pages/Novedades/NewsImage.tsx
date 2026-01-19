import { Newspaper } from "lucide-react";

type Props = {
  src?: string | null;
  title: string;
};

export function NewsImage({ src, title }: Props) {
  if (src) {
    return (
      <img
        src={src}
        alt={title}
        className="h-40 w-full object-cover"
        loading="lazy"
      />
    );
  }

  // FALLBACK CUANDO NO HAY IMAGEN
  return (
    <div className="h-40 w-full flex items-center justify-center bg-gradient-to-br from-[#1a1f3c] to-[#0f1224]">
      <div className="flex flex-col items-center gap-2 text-gray-400">
        <Newspaper size={28} strokeWidth={1.6} />
        <span className="text-xs tracking-wide">
          Gaming News
        </span>
      </div>
    </div>
  );
}
