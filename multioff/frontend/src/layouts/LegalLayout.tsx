import { Outlet } from "react-router-dom";
import Footer from "../components/layout/Footer";

export default function LegalLayout() {
  return (
    <div className="min-h-screen bg-[#0B0E14] text-white flex flex-col">
      <main className="flex-1 px-6 py-16 max-w-5xl mx-auto">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
