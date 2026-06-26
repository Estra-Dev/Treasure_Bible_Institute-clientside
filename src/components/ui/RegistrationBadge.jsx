export default function RegistrationBadge({ status }) {
  const styles = {
    Approved: "bg-blue-100 text-blue-700",

    Pending: "bg-yellow-100 text-yellow-700",
  };

  return (
    <span
      className={`
        px-3
        py-1
        rounded-full
        text-sm
        font-medium
        ${styles[status]}
      `}
    >
      {status}
    </span>
  );
}
