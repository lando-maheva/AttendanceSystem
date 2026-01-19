export default function Topbar() {
  return (
    <div className="flex justify-between items-center mb-6">
      <div>
        <h1 className="text-xl font-bold">DASHBOARD</h1>
        <p className="text-sm text-gray-500">Welcome back, Andrew</p>
      </div>

      <input
        type="text"
        placeholder="Search"
        className="border rounded-lg px-4 py-2 w-64"
      />
    </div>
  );
}
