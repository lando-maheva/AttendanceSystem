import StatCard from "./StatCard";
import {
  FaMapMarkerAlt,
  FaUsers,
  FaCheckCircle,
  FaTabletAlt,
} from "react-icons/fa";

export default function StatsGrid() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
      <StatCard
        title="LOCATIONS"
        value="40"
        icon={<FaMapMarkerAlt />}
        color="border-blue-500"
      />
      <StatCard
        title="EMPLOYEES"
        value="4000"
        icon={<FaUsers />}
        color="border-green-500"
      />
      <StatCard
        title="ATTENDANCE"
        value="1200"
        icon={<FaCheckCircle />}
        color="border-yellow-500"
      />
      <StatCard
        title="ACTIVE DEVICES"
        value="500"
        icon={<FaTabletAlt />}
        color="border-purple-500"
      />
    </div>
  );
}
