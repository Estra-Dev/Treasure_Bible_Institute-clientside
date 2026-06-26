const ApplicationStatus = ({ student }) => {
  return (
    <div className="border rounded-lg p-6 mt-8">
      <h2 className="text-xl font-bold mb-4">Application Progress</h2>
      <div className="space-y-3">
        <p>✅ Account Created</p>

        <p>✅ Registration Completed</p>
        <p>
          {student.paymentStatus === "Paid"
            ? "✅ Payment Confirmed"
            : "⏳ Awaiting Payment"}
        </p>
        <p>
          {student.registrationStatus === "Approved"
            ? "✅ Registration Approved"
            : "⏳ Awaiting Approval"}
        </p>
        {student.registrationStatus === "Approved" && (
          <p>Approved By: {student.approvedBy}</p>
        )}
        {student.registrationStatus === "Approved" && (
          <p>
            Approved By:{" "}
            {new Date(student.approvedAt).toLocaleDateString("en-GB")}
          </p>
        )}
      </div>
    </div>
  );
};

export default ApplicationStatus;
