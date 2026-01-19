import Hero from "./Hero";
import DashboardNewsCarousel from "./DashboardNewsCarousel";
import AvailableAccounts from "./AvailableAccounts";

export default function Dashboard() {
  return (
    <>
      <Hero />
      <DashboardNewsCarousel />
      <div className="mt-20">
        <AvailableAccounts />
      </div>
    </>
  );
}
