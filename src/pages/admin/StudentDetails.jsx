import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import {
  approveStudent,
  deleteStudent,
  getStudentById,
  markPaid,
} from "../../services/adminService";
import InfoCard from "../../components/ui/InfoCard";
import PaymentBadge from "../../components/ui/PaymentBadge";
import RegistrationBadge from "../../components/ui/RegistrationBadge";

const StudentDetails = () => {
  const { id } = useParams();

  const { getToken } = useAuth();

  const [student, setStudent] = useState(null);

  const loadStudent = async () => {
    const token = await getToken();
    const data = await getStudentById(id, token);
    setStudent(data.student);
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    loadStudent();
  }, []);

  const handlePaid = async () => {
    const token = await getToken();

    await markPaid(id, token);
    loadStudent();
  };

  const handleApprove = async () => {
    const token = await getToken();

    await approveStudent(id, token);
    loadStudent();
  };

  const handleDelete = async () => {
    const token = await getToken();

    await deleteStudent(id, token);
    loadStudent();
  };

  if (!student) {
    return <p>Loading...</p>;
  }

  return (
    <div className="space-y-6 my-12 px-6">
      <InfoCard title="Student Profile">
        <div className="space-y-3">
          <p>
            <strong>ID:</strong> {student.studentId}
          </p>

          <p>
            <strong>Name:</strong> {student.firstName} {student.lastName}
          </p>

          <p>
            <strong>Email:</strong> {student.email}
          </p>

          <p>
            <strong>Phone:</strong> {student.phone}
          </p>
        </div>
      </InfoCard>

      <InfoCard title="Church Information">
        <div className="space-y-3">
          <p>
            <strong>Church:</strong> {student.churchName}
          </p>

          <p>
            <strong>Pastor:</strong> {student.pastorName}
          </p>
        </div>
      </InfoCard>

      <InfoCard title="Admission Status">
        <div className="space-y-3">
          <div>
            <span className="mr-3">Payment:</span>

            <PaymentBadge status={student.paymentStatus} />
          </div>

          <div>
            <span className="mr-3">Registration:</span>

            <RegistrationBadge status={student.registrationStatus} />
          </div>
        </div>
      </InfoCard>

      <div className="flex gap-4 mt-6">
        {student.paymentStatus !== "Paid" && (
          <button
            onClick={handlePaid}
            className="
            bg-green-600
            text-white
              px-5
              py-3
              rounded-lg
            "
          >
            Mark Paid
          </button>
        )}
        {student.registrationStatus !== "Approved" && (
          <button
            onClick={handleApprove}
            className="
            bg-blue-600
            text-white
              px-5
              py-3
              rounded-lg
            "
          >
            Approve
          </button>
        )}

        <button
          onClick={handleDelete}
          className="
          bg-red-600
          text-white
            px-5
            py-3
            rounded-lg
        "
        >
          Delete Student
        </button>
      </div>
    </div>
  );
};

export default StudentDetails;
