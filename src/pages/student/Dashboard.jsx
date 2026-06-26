import { useAuth, useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { getMyProfile } from "../../services/studentService";
import { Link, Navigate } from "react-router-dom";
import ApplicationStatus from "../../components/ApplicationStatus";
import StudentStatCard from "./StudentStatCard";

const Dashboard = () => {
  const { user } = useUser();

  const [student, setStudent] = useState(null);
  const [loading, setLoading] = useState(true);

  const { getToken } = useAuth();

  useEffect(() => {
    const loadStudent = async () => {
      try {
        const token = await getToken();

        const data = await getMyProfile(token);
        setStudent(data.student);
      } catch (error) {
        console.log(error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      loadStudent();
    }
  }, [user, getToken]);

  if (loading) {
    return <p>Loading...</p>;
  }

  if (!student) {
    return <Navigate to={"/student-registration"} replace />;
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Welcome {student?.firstName}</h1>
      <div className="mt-5 space-y-2">
        <StudentStatCard title={"Student ID:"} value={student.studentId} />
      </div>
      <div className="mt-5 space-y-2">
        <StudentStatCard title={"Payment:"} value={student.paymentStatus} />
      </div>
      <div className="mt-5 space-y-2">
        <StudentStatCard
          title={"Admission:"}
          value={student.registrationStatus}
        />
      </div>
      <ApplicationStatus student={student} />
      {student.registrationStatus === "Approved" && (
        <Link
          to={"/admission-letter"}
          className="
          bg-green-600
          text-white
            px-5
            py-3
            rounded-lg
          "
        >
          View Admission Letter
        </Link>
      )}
    </div>
  );
};

export default Dashboard;
