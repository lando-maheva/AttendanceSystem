export default function StatCard({ title, value, icon, color }) {
  return (
    <div
      className={`bg-white border-l-4 ${color} p-5 rounded-lg shadow`}
    >
      <div className="flex justify-between items-center">
        <div>
          <p className="text-gray-500 text-sm">{title}</p>
          <h2 className="text-2xl font-bold">{value}</h2>
        </div>
        <div className="text-3xl text-gray-400">{icon}</div>
      </div>
    </div>
  );
}
