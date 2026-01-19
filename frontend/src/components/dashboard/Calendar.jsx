export default function Calendar() {
  return (
    <div className="bg-white rounded-xl shadow p-6 w-80">
      <p className="font-semibold mb-4 text-center">July 2018</p>

      <div className="grid grid-cols-7 gap-2 text-center text-sm">
        {["S","M","T","W","T","F","S"].map(d => (
          <div key={d} className="font-semibold">{d}</div>
        ))}

        {[...Array(31)].map((_, i) => (
          <div
            key={i}
            className={`p-2 rounded-full cursor-pointer ${
              i + 1 === 10
                ? "bg-yellow-400 text-white"
                : i + 1 === 25
                ? "bg-blue-500 text-white"
                : "hover:bg-gray-100"
            }`}
          >
            {i + 1}
          </div>
        ))}
      </div>
    </div>
  );
}
