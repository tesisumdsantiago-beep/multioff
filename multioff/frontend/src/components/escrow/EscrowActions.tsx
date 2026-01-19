import {
  CheckCircle,
  AlertTriangle,
  Clock,
  ShieldCheck,
} from "lucide-react";
import { useState } from "react";
import { useConfirmEscrow, useDisputeEscrow } from "../../hooks/useEscrow";
import ReportProblemModal from "./ReportProblemModal";
import EscrowCountdown from "./EscrowCountdown";
import type { ReactNode } from "react";

interface Props {
  subscriptionId: number;
  escrowStatus: string;
  escrowCreatedAt: string;
  subscriptionStatus: string; // 👈 NUEVO
}

const statusMap: Record<
  string,
  { label: string; icon: ReactNode; color: string }
> = {
  PENDING: {
    label: "En verificación (24h)",
    icon: <Clock size={16} />,
    color: "text-yellow-400",
  },
  CONFIRMED: {
    label: "Confirmada",
    icon: <ShieldCheck size={16} />,
    color: "text-green-400",
  },
  AUTO_RELEASE: {
    label: "Confirmada automáticamente",
    icon: <ShieldCheck size={16} />,
    color: "text-blue-400",
  },
  DISPUTED: {
    label: "Problema reportado",
    icon: <AlertTriangle size={16} />,
    color: "text-red-400",
  },
};

const EscrowActions = ({
  subscriptionId,
  escrowStatus,
  escrowCreatedAt,
  subscriptionStatus,
}: Props) => {
  const confirm = useConfirmEscrow();
  const dispute = useDisputeEscrow();

  const [openReportModal, setOpenReportModal] = useState(false);

  const status = statusMap[escrowStatus];
  const isSubscriptionActive = subscriptionStatus === "ACTIVE";

  if (!status) return null;

  return (
    <div className="mt-3 space-y-2">
      {/* ESTADO */}
      <div className={`flex items-center gap-2 text-sm ${status.color}`}>
        {status.icon}
        <span>{status.label}</span>
      </div>

      {/* INFO SI ESTÁ CANCELADA */}
      {!isSubscriptionActive && (
        <p className="text-xs text-zinc-400 italic">
          Esta suscripción ya no está activa.
        </p>
      )}

      {/* CONTADOR */}
      {escrowStatus === "PENDING" && escrowCreatedAt && isSubscriptionActive && (
        <EscrowCountdown escrowCreatedAt={escrowCreatedAt} />
      )}

      {/* ACCIONES */}
      {escrowStatus === "PENDING" && isSubscriptionActive && (
        <div className="flex gap-3 pt-1">
          <button
            onClick={() => confirm.mutate(subscriptionId)}
            disabled={confirm.isPending}
            className="flex items-center gap-2 px-3 py-2 rounded-lg
                       bg-green-600/20 text-green-400
                       hover:bg-green-600/30
                       disabled:opacity-50 disabled:cursor-not-allowed
                       transition text-sm"
          >
            <CheckCircle size={16} />
            {confirm.isPending ? "Confirmando..." : "Confirmar"}
          </button>

          <button
            onClick={() => setOpenReportModal(true)}
            className="flex items-center gap-2 px-3 py-2 rounded-lg
                       bg-red-600/20 text-red-400
                       hover:bg-red-600/30
                       transition text-sm"
          >
            <AlertTriangle size={16} />
            Reportar problema
          </button>
        </div>
      )}

      {/* MODAL */}
      <ReportProblemModal
        open={openReportModal}
        onCancel={() => setOpenReportModal(false)}
        onConfirm={() => {
          dispute.mutate(subscriptionId);
          setOpenReportModal(false);
        }}
      />
    </div>
  );
};

export default EscrowActions;
