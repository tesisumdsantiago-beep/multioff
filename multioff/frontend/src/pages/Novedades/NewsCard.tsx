import { Newspaper, Gamepad2 } from "lucide-react";

type NewsCardProps = {
  title: string;
  image?: string | null;
  publishedAt?: string;
  sourceUrl: string;
  type?: "article" | "game";
  source?: string;
};

export function NewsCard({
  title,
  image,
  publishedAt,
  sourceUrl,
  type,
  source,
}: NewsCardProps) {
  // DEFENSIVO TOTAL
  const safeType: "article" | "game" =
    type === "article" ? "article" : "game";

  const Icon = safeType === "article" ? Newspaper : Gamepad2;

  const formattedDate = publishedAt
    ? new Date(publishedAt).toLocaleDateString()
    : "Fecha no disponible";

  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-xl overflow-hidden hover:border-zinc-700 transition">
      {/* IMAGEN / PLACEHOLDER */}
      {image ? (
        <img
          src={image}
          alt={title}
          className="h-40 w-full object-cover"
          loading="lazy"
        />
      ) : (
        <div className="h-40 w-full flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
          <div className="flex flex-col items-center gap-2 text-zinc-400">
            <Icon size={28} strokeWidth={1.6} />
            <span className="text-xs tracking-wide">
              {safeType === "article"
                ? "Gaming News"
                : "Nuevo Juego"}
            </span>
          </div>
        </div>
      )}

      {/* CONTENIDO */}
      <div className="p-4 flex flex-col gap-3">
        <h3 className="text-white font-semibold line-clamp-2 text-sm">
          {title}
        </h3>

        <div className="flex items-center justify-between text-xs text-zinc-400">
          <span>{formattedDate}</span>

          <span
            className={`px-2 py-0.5 rounded-full ${
              safeType === "article"
                ? "bg-blue-500/10 text-blue-400"
                : "bg-purple-500/10 text-purple-400"
            }`}
          >
            {safeType === "article" ? "Noticia" : "Juego"}
          </span>
        </div>

        {source && (
          <span className="text-[11px] text-zinc-500">
            Fuente: {source}
          </span>
        )}

        <a
          href={sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs text-indigo-400 hover:underline mt-1"
        >
          Ver fuente →
        </a>
      </div>
    </div>
  );
}
