import { useState, useMemo } from "react";
import { useGamingNews } from "../../hooks/useGamingNews";
import { NewsCard } from "./NewsCard";
import { NewsSkeleton } from "./NewsSkeleton";

type FilterType = "all" | "article" | "game";

const FILTERS: { label: string; value: FilterType }[] = [
  { label: "Todos", value: "all" },
  { label: "Noticias", value: "article" },
  { label: "Juegos nuevos", value: "game" },
];

export default function Novedades() {
  const [filter, setFilter] = useState<FilterType>("all");
  const { data, isLoading } = useGamingNews();

  const filteredNews = useMemo(() => {
    if (!data) return [];
    if (filter === "all") return data;
    return data.filter((item: any) => item.type === filter);
  }, [data, filter]);

  return (
    <div className="space-y-8">
      {/* HEADER */}
      <header className="space-y-1">
        <h1 className="text-2xl font-bold leading-tight">
          Novedades Gaming
        </h1>
        <p className="text-sm text-gray-400">
          Noticias y lanzamientos del mundo gamer
        </p>
      </header>

      {/* FILTROS */}
      <div className="flex gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.value}
            onClick={() => setFilter(f.value)}
            className={`px-4 py-2 rounded-lg text-sm transition ${
              filter === f.value
                ? "bg-indigo-600 text-white"
                : "bg-zinc-800 text-zinc-300 hover:bg-zinc-700"
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* GRID */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {isLoading &&
          Array.from({ length: 6 }).map((_, i) => (
            <NewsSkeleton key={i} />
          ))}

        {!isLoading &&
          filteredNews.map((news: any) => (
            <NewsCard
              key={news.id}
              title={news.title}
              image={news.image}
              publishedAt={news.publishedAt}
              sourceUrl={news.sourceUrl}
              type={news.type}
              source={news.source}
            />
          ))}

        {!isLoading && filteredNews.length === 0 && (
          <p className="text-zinc-400 col-span-full text-center">
            No hay novedades para mostrar.
          </p>
        )}
      </div>
    </div>
  );
}
