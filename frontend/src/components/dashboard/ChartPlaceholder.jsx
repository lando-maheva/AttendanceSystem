export default function ChartPlaceholder() {
  return (
    <div className="bg-white rounded-xl shadow p-6 h-[420px]">
      <div className="flex justify-between items-center mb-4">
        <p className="font-semibold">Today Attendance</p>
        <span className="text-sm text-gray-400">View</span>
      </div>

      <div className="h-full flex items-center justify-center text-gray-400">
        📊 Attendance chart goes here
      </div>
    </div>
  );
}
