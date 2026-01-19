import Topbar from "../components/Topbar";
import StatsGrid from "../components/dashboard/StatsGrid";
import ChartPlaceholder from "../components/dashboard/ChartPlaceholder";
import Calendar from "../components/dashboard/Calendar";

export default function Dashboard() {
  return (
    <div>
      <Topbar />
      <StatsGrid />

      <div className="flex gap-6">
        <ChartPlaceholder />
        <Calendar />
      </div>
    </div>
  );
}
