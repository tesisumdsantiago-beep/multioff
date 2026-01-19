import { useSearchParams } from "react-router-dom";
import {
  User,
  Gamepad2,
  KeyRound,
  CreditCard,
  Shield,
  Trash2,
} from "lucide-react";

import ProfileSection from "./sections/ProfileSection";
import AccountsSection from "./sections/AccountsSection";
import SubscriptionsSection from "./sections/SubscriptionsSection";
import TransactionsSection from "./sections/TransactionsSection";
import SecuritySection from "./sections/SecuritySection";
import DeleteAccountSection from "./sections/DeleteAccountSection";

type Tab =
  | "profile"
  | "accounts"
  | "subscriptions"
  | "transactions"
  | "security"
  | "delete";

const TABS: { value: Tab; label: string }[] = [
  { value: "profile", label: "Perfil" },
  { value: "accounts", label: "Mis cuentas" },
  { value: "subscriptions", label: "Mis suscripciones" },
  { value: "transactions", label: "Pagos" },
  { value: "security", label: "Seguridad" },
  { value: "delete", label: "Eliminar cuenta" },
];

export default function MyAccount() {
  const [searchParams, setSearchParams] = useSearchParams();
  const activeTab = (searchParams.get("tab") as Tab) || "profile";

  const setActiveTab = (tab: Tab) => {
    setSearchParams({ tab });
  };

  return (
    <div className="max-w-6xl mx-auto px-4 md:px-6 py-8 lg:grid lg:grid-cols-4 lg:gap-8">
      
      {/* =======================
          MOBILE SELECTOR
         ======================= */}
      <div className="lg:hidden mb-6">
        <select
          value={activeTab}
          onChange={(e) => setActiveTab(e.target.value as Tab)}
          className="w-full bg-[#13112e] border border-white/10 rounded-xl px-4 py-3 text-sm"
        >
          {TABS.map((tab) => (
            <option key={tab.value} value={tab.value}>
              {tab.label}
            </option>
          ))}
        </select>
      </div>

      {/* =======================
          SIDEBAR (DESKTOP)
         ======================= */}
      <aside className="hidden lg:block bg-[#0f1224] rounded-2xl p-4 space-y-2 border border-white/5">
        <SidebarItem
          label="Perfil"
          icon={User}
          active={activeTab === "profile"}
          onClick={() => setActiveTab("profile")}
        />
        <SidebarItem
          label="Mis cuentas"
          icon={Gamepad2}
          active={activeTab === "accounts"}
          onClick={() => setActiveTab("accounts")}
        />
        <SidebarItem
          label="Mis suscripciones"
          icon={KeyRound}
          active={activeTab === "subscriptions"}
          onClick={() => setActiveTab("subscriptions")}
        />
        <SidebarItem
          label="Pagos"
          icon={CreditCard}
          active={activeTab === "transactions"}
          onClick={() => setActiveTab("transactions")}
        />
        <SidebarItem
          label="Seguridad"
          icon={Shield}
          active={activeTab === "security"}
          onClick={() => setActiveTab("security")}
        />
        <SidebarItem
          label="Eliminar cuenta"
          icon={Trash2}
          danger
          active={activeTab === "delete"}
          onClick={() => setActiveTab("delete")}
        />
      </aside>

      {/* =======================
          CONTENT
         ======================= */}
      <main className="lg:col-span-3 bg-[#0f1224] rounded-2xl p-5 md:p-6 border border-white/5">
        {activeTab === "profile" && <ProfileSection />}
        {activeTab === "accounts" && <AccountsSection />}
        {activeTab === "subscriptions" && <SubscriptionsSection />}
        {activeTab === "transactions" && <TransactionsSection />}
        {activeTab === "security" && <SecuritySection />}
        {activeTab === "delete" && <DeleteAccountSection />}
      </main>
    </div>
  );
}

/* ================= SIDEBAR ITEM ================= */

function SidebarItem({
  label,
  icon: Icon,
  active,
  onClick,
  danger = false,
}: {
  label: string;
  icon: React.ElementType;
  active: boolean;
  onClick: () => void;
  danger?: boolean;
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg transition
        ${
          active
            ? danger
              ? "bg-red-500/20 text-red-400"
              : "bg-[#4e5fff]/20 text-[#4e5fff]"
            : danger
            ? "hover:bg-red-500/10 text-red-400"
            : "hover:bg-white/5 text-gray-300"
        }
      `}
    >
      <Icon size={18} strokeWidth={1.8} />
      <span>{label}</span>
    </button>
  );
}
