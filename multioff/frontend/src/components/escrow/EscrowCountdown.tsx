import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { getEscrowRemainingTime } from "../../utils/escrowTime";

interface Props {
  escrowCreatedAt: string;
}

const EscrowCountdown = ({ escrowCreatedAt }: Props) => {
  const [time, setTime] = useState(() =>
    getEscrowRemainingTime(escrowCreatedAt)
  );

  useEffect(() => {
    const interval = setInterval(() => {
      setTime(getEscrowRemainingTime(escrowCreatedAt));
    }, 60_000); // cada minuto

    return () => clearInterval(interval);
  }, [escrowCreatedAt]);

  if (time.expired) return null;

  // COLOR SEGÚN URGENCIA
  let color = "text-green-400";
  if (time.hours <= 6) color = "text-yellow-400";
  if (time.hours <= 2) color = "text-red-400";

  return (
    <div className={`flex items-center gap-2 text-sm ${color}`}>
      <Clock size={14} />
      <span>
        Quedan {time.hours}h {time.minutes}m
      </span>
    </div>
  );
};

export default EscrowCountdown;
