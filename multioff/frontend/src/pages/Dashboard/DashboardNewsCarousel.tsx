import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGamingNews } from "../../hooks/useGamingNews";
import { NewsCard } from "../Novedades/NewsCard";
import { NewsSkeleton } from "../Novedades/NewsSkeleton";

/* ======================
   TIPOS (alineados con NewsCardProps)
====================== */
interface NewsItem {
  id: string | number;
  title: string;
  description?: string;
  image?: string;
  url?: string;
  sourceUrl: string; // 🔴 OBLIGATORIO para NewsCard
}

export default function DashboardNewsCarousel() {
  // ❌ NO usar genérico (el hook no lo soporta)
  const { data = [], isLoading } = useGamingNews();

  /* ======================
     ESTADOS SOLO DESKTOP
  ====================== */
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);

  /* ======================
     LOADING
  ====================== */
  if (isLoading) {
    return (
      <section className="mb-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
          {Array.from({ length: 3 }).map((_, i) => (
            <NewsSkeleton key={i} />
          ))}
        </div>
      </section>
    );
  }

  // Cast seguro una sola vez
  const newsData = data as NewsItem[];

  if (!newsData || newsData.length === 0) return null;

  /* ======================
     LÓGICA DESKTOP
  ====================== */
  const total = newsData.length;

  const prev = () => {
    setDirection(-1);
    setIndex((i) => (i - 1 + total) % total);
  };

  const next = () => {
    setDirection(1);
    setIndex((i) => (i + 1) % total);
  };

  const visible: NewsItem[] =
    total >= 3
      ? [
          newsData[(index - 1 + total) % total],
          newsData[index],
          newsData[(index + 1) % total],
        ]
      : newsData;

  return (
    <section className="relative mb-16">
      {/* ======================
          HEADER
      ====================== */}
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg md:text-xl font-semibold text-white flex items-center gap-2">
          📰 Novedades Gaming
        </h2>

        {/* BOTONES SOLO DESKTOP */}
        <div className="hidden md:flex gap-2">
          <ArrowButton onClick={prev}>
            <ChevronLeft size={18} />
          </ArrowButton>
          <ArrowButton onClick={next}>
            <ChevronRight size={18} />
          </ArrowButton>
        </div>
      </div>

      {/* ======================
          MÓVIL 
      ====================== */}
      <div className="flex gap-4 overflow-x-auto pb-2 md:hidden">
        {newsData.map((news: NewsItem) => (
          <div
            key={news.id}
            className="min-w-[260px] max-w-[260px] flex-shrink-0"
          >
            <NewsCard {...news} />
          </div>
        ))}
      </div>

      {/* ======================
          DESKTOP 
      ====================== */}
      {total >= 3 && (
        <div className="hidden md:grid grid-cols-3 gap-6 items-center overflow-hidden">
          <AnimatePresence initial={false} mode="popLayout">
            {visible.map((news: NewsItem, i: number) => {
              const isCenter = i === 1;

              return (
                <motion.div
                  key={news.id}
                  initial={{
                    opacity: 0,
                    x: direction === 1 ? 120 : -120,
                    scale: 0.9,
                  }}
                  animate={{
                    opacity: 1,
                    x: 0,
                    scale: isCenter ? 1.05 : 0.95,
                  }}
                  exit={{
                    opacity: 0,
                    x: direction === 1 ? -120 : 120,
                    scale: 0.9,
                  }}
                  transition={{
                    duration: 0.35,
                    ease: "easeOut",
                  }}
                  className={isCenter ? "z-10" : "opacity-70"}
                >
                  <NewsCard {...news} />
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </section>
  );
}

/* ======================
   BOTÓN FLECHA (DESKTOP)
====================== */
function ArrowButton({
  children,
  onClick,
}: {
  children: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className="
        w-9 h-9
        rounded-full
        bg-zinc-800
        border border-zinc-700
        hover:bg-zinc-700
        hover:border-zinc-500
        transition
        flex items-center justify-center
        text-white
      "
      aria-label="Cambiar noticia"
    >
      {children}
    </button>
  );
}
