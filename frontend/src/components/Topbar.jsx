import { FaSearch, FaSignOutAlt, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

export default function Topbar() {
  const navigate = useNavigate();

  const logout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };

  return (
    <div className="flex justify-between items-center mb-6">
      {/* Search */}
      <div className="relative">
        <FaSearch className="absolute left-3 top-3 text-gray-400" />
        <input
          type="text"
          placeholder="Search..."
          className="pl-10 pr-4 py-2 border rounded-lg"
        />
      </div>

      {/* Profile */}
      <div className="flex items-center gap-4">
        <FaUserCircle size={28} className="text-gray-600" />
        <button
          onClick={logout}
          className="flex items-center gap-2 text-red-600 hover:text-red-800"
        >
          <FaSignOutAlt />
          Logout
        </button>
      </div>
    </div>
  );
}