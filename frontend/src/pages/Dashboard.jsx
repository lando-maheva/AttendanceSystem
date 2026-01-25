import StatsGrid from "../components/dashboard/StatsGrid";
import ChartPlaceholder from "../components/dashboard/ChartPlaceholder";
import Calendar from "../components/dashboard/Calendar";

export default function Dashboard() {
  return (
    <div className="space-y-6">
      {/* Top stat cards */}
      <StatsGrid />

      {/* Main section */}
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Chart (left, wide) */}
        <div className="xl:col-span-2">
          <ChartPlaceholder />
        </div>

        {/* Calendar (right) */}
        <Calendar />
      </div>
    </div>
  );
}
