interface Props {
  games: any[];
}

export default function GameMosaic({ games }: Props) {
  if (!Array.isArray(games) || games.length === 0) {
    return (
      <div className="aspect-video rounded-xl bg-[#1a1f3c]" />
    );
  }

  const images = games
    .filter((g) => g.background_image)
    .slice(0, 4);

  return (
    <div
      className="
        grid grid-cols-2 gap-2
        rounded-xl
        overflow-hidden
        bg-[#1a1f3c]
      "
    >
      {images.map((game, index) => (
        <div
          key={game.id ?? index}
          className="relative aspect-video overflow-hidden"
        >
          <img
            src={game.background_image}
            alt={game.name}
            className="
              absolute inset-0
              w-full h-full
              object-cover
              transition
              duration-500
            "
          />

          <div
            className="
              absolute inset-0
              bg-gradient-to-t
              from-black/40
              to-transparent
            "
          />
        </div>
      ))}

      {games.length > images.length && (
        <div
          className="
            absolute bottom-2 right-2
            bg-black/60
            backdrop-blur
            text-xs
            px-2 py-1
            rounded-full
            text-white
          "
        >
          +{games.length - images.length}
        </div>
      )}
    </div>
  );
}
