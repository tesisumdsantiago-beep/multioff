export default function AvailabilityBadge({
  occupied,
}: {
  occupied: boolean;
}) {
  return (
    <span
      className={`text-xs font-medium ${
        occupied ? "text-red-400" : "text-green-400"
      }`}
    >
      {occupied ? "Ocupada" : "Disponible"}
    </span>
  );
}
