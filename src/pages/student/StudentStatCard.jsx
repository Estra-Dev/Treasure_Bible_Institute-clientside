export default function StudentStatCard({ title, value }) {
  return (
    <div
      className="
        border
        rounded-xl
        p-6
      "
    >
      <p className="text-gray-500">{title}</p>

      <h2 className="text-2xl font-bold">{value}</h2>
    </div>
  );
}
