export default function PaymentBadge({ status }) {
  const styles = {
    Paid: "bg-green-100 text-green-700",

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
