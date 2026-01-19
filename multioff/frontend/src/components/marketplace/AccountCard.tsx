import { useState, useEffect } from "react";
import PlatformBadge from "./PlatformBadge";
import AvailabilityBadge from "./AvailabilityBadge";
import GameMosaic from "./GameMosaic";
import { useAuth } from "../../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import CheckoutModal from "../CheckoutModal";

interface Props {
  account: any;
  variant?: "marketplace" | "dashboard";
  autoOpen?: boolean;
  onAutoOpenConsumed?: () => void;
}

export default function AccountCard({
  account,
  variant = "marketplace",
  autoOpen = false,
  onAutoOpenConsumed,
}: Props) {
  const occupied = account.subscriptions?.length > 0;
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  const [openCheckout, setOpenCheckout] = useState(false);

  // Auto abrir checkout
  useEffect(() => {
    if (autoOpen && variant === "marketplace") {
      setOpenCheckout(true);
      onAutoOpenConsumed?.();
    }
  }, [autoOpen, variant, onAutoOpenConsumed]);

  const handleSubscribeClick = () => {
    // NO LOGUEADO
    if (!isAuthenticated) {
      localStorage.setItem(
        "intendedAccountId",
        String(account.id)
      );
      navigate("/login");
      return;
    }

    // DASHBOARD → Marketplace
    if (variant === "dashboard") {
      navigate("/marketplace", {
        state: {
          highlightAccountId: account.id,
        },
      });
      return;
    }

    // Marketplace → Checkout
    setOpenCheckout(true);
  };

  return (
    <>
      <div className="group rounded-2xl bg-[#13172a] p-4 border border-white/5 hover:border-[#4e5fff]/40 hover:shadow-lg transition flex flex-col gap-4">
        <GameMosaic games={account.games} />

        <div className="flex justify-between items-center">
          <PlatformBadge platform={account.platform} />
          <AvailabilityBadge occupied={occupied} />
        </div>

        <h3 className="font-semibold text-lg truncate">
          {account.title}
        </h3>

        <p className="text-sm text-gray-400">
          Por @{account.owner?.username}
        </p>

        <div className="flex justify-between items-center mt-auto">
          <span className="text-lg font-bold text-[#4e5fff]">
            ${account.price}
          </span>

          <button
            disabled={occupied}
            onClick={handleSubscribeClick}
            className="px-4 py-2 rounded-xl text-sm font-medium bg-[#4e5fff] hover:bg-[#3b4cff] transition disabled:opacity-40"
          >
            {variant === "dashboard" ? "Ver cuenta" : "Suscribirme"}
          </button>
        </div>
      </div>

      {variant === "marketplace" && (
        <CheckoutModal
          open={openCheckout}
          onClose={() => setOpenCheckout(false)}
          account={account}
        />
      )}
    </>
  );
}
