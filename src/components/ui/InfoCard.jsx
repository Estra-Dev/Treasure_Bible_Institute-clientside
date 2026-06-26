export default function InfoCard({ title, children }) {
  return (
    <div
      className="
        border
        rounded-xl
        p-6
        shadow-sm
      "
    >
      <h2
        className="
          text-xl
          font-semibold
          mb-4
        "
      >
        {title}
      </h2>

      {children}
    </div>
  );
}
