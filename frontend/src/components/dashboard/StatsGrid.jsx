import StatCard from "./StatCard";

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-4 gap-6 mb-6">
      <StatCard value="40" label="LOCATIONS" />
      <StatCard value="4000" label="EMPLOYEES" />
      <StatCard value="1200" label="ATTENDANCE" />
      <StatCard value="500" label="ACTIVE DEVICES" />
    </div>
  );
}
