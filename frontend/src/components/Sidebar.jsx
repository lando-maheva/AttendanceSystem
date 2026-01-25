import {
  FaTachometerAlt,
  FaMapMarkerAlt,
  FaUserShield,
  FaUsers,
  FaUserTie,
  FaClipboardList,
  FaHistory,
  FaCreditCard,
  FaFileInvoice,
  FaCog,
} from "react-icons/fa";
import { NavLink } from "react-router-dom";

const menu = [
  { name: "Dashboard", icon: FaTachometerAlt, path: "/dashboard" },
  { name: "Locations / Devices", icon: FaMapMarkerAlt, path: "/locations" },
  { name: "Roles", icon: FaUserShield, path: "/roles" },
  { name: "Users", icon: FaUsers, path: "/users" },
  { name: "Employees", icon: FaUserTie, path: "/employees" },
  { name: "Attendance Log", icon: FaClipboardList, path: "/attendance" },
  { name: "Audit Log", icon: FaHistory, path: "/audit" },
  { name: "Subscription", icon: FaCreditCard, path: "/subscription" },
  { name: "Invoices", icon: FaFileInvoice, path: "/invoices" },
  { name: "Settings", icon: FaCog, path: "/settings" },
];

export default function Sidebar() {
  return (
    <aside className="w-64 bg-blue-700 text-white min-h-screen flex flex-col">
      {/* Logo / User */}
      <div className="px-6 py-6 border-b border-blue-600">
        <h1 className="text-xl font-bold leading-tight">
          Andrew Bennet
        </h1>
        <p className="text-sm text-blue-200">Admin Panel</p>
      </div>

      {/* Menu */}
      <nav className="flex-1 py-4 space-y-1">
        {menu.map(({ name, icon: Icon, path }) => (
          <NavLink
            key={name}
            to={path}
            className={({ isActive }) =>
              `flex items-center gap-3 px-6 py-3 text-sm transition
               ${
                 isActive
                   ? "bg-blue-600 font-semibold"
                   : "text-blue-100 hover:bg-blue-600"
               }`
            }
          >
            <Icon className="text-lg" />
            {name}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-6 py-4 border-t border-blue-600 text-sm text-blue-200">
        © 2026 Attendance
      </div>
    </aside>
  );
}
