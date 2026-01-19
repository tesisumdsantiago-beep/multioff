const colors: Record<string, string> = {
  PlayStation: "bg-blue-600",
  Xbox: "bg-green-600",
  PC: "bg-purple-600",
};

export default function PlatformBadge({ platform }: { platform: string }) {
  return (
    <span
      className={`text-xs px-3 py-1 rounded-full text-white ${
        colors[platform] ?? "bg-gray-600"
      }`}
    >
      {platform}
    </span>
  );
}
