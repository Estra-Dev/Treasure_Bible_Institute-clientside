import { useNavigate } from "react-router-dom";
import PaymentBadge from "../ui/PaymentBadge";
import RegistrationBadge from "../ui/RegistrationBadge";

export default function StudentsTable({ students }) {
  const navigate = useNavigate();

  if (!students.length) {
    return (
      <div className="border rounded-xl p-8 text-center">
        <h3 className="text-lg font-semibold">No students found</h3>

        <p className="text-gray-500 mt-2">
          Students will appear here after registration.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead>
          <tr className="border-b bg-gray-50">
            <th className="text-left p-4">Student ID</th>

            <th className="text-left p-4">Name</th>

            <th className="text-left p-4">Phone</th>

            <th className="text-left p-4">Payment</th>

            <th className="text-left p-4">Registration</th>

            <th className="text-left p-4">Actions</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student._id} className="border-b">
              <td className="p-4">{student.studentId}</td>

              <td className="p-4">
                {student.firstName} {student.lastName}
              </td>

              <td className="p-4">{student.phone}</td>

              <td className="p-4">
                <PaymentBadge status={student.paymentStatus} />
              </td>

              <td className="p-4">
                <RegistrationBadge status={student.registrationStatus} />
              </td>

              <td className="p-4">
                <button
                  onClick={() => navigate(`/admin/students/${student._id}`)}
                  className="
                      bg-black
                      text-white
                      px-4
                      py-2
                      rounded-lg
                    "
                >
                  View
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
