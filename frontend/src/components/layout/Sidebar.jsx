export default function Sidebar() {
  return (
    <aside className="w-64 bg-indigo-700 text-white min-h-screen">
      
      {/* Profile */}
      <div className="p-6 flex items-center gap-3 border-b border-indigo-600">
        <div className="w-12 h-12 rounded-full bg-pink-400 flex items-center justify-center font-bold">
          A
        </div>
        <div>
          <p className="font-semibold">Andrew Bennet</p>
          <p className="text-xs text-indigo-200">Admin</p>
        </div>
      </div>

      {/* Menu */}
      <nav className="p-4 space-y-2 text-sm">
        {[
          "Dashboard",
          "Locations / Device",
          "Roles",
          "Users",
          "Employee",
          "Attendance Log",
          "Audit Log",
          "Subscription",
          "Invoices",
          "Settings",
        ].map((item) => (
          <div
            key={item}
            className="px-4 py-2 rounded hover:bg-indigo-600 cursor-pointer"
          >
            {item}
          </div>
        ))}
      </nav>
    </aside>
  );
}
