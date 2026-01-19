export default function StatCard({ value, label }) {
  return (
    <div className="bg-white rounded-xl shadow p-6 flex flex-col items-center">
      <p className="text-2xl font-bold">{value}</p>
      <p className="text-gray-500 text-sm mt-1">{label}</p>
    </div>
  );
}
