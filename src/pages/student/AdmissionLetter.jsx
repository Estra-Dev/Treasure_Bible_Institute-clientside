import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { getMyProfile } from "../../services/studentService";

const AdmissionLetter = () => {
  const { getToken } = useAuth();
  const [student, setStudent] = useState(null);

  useEffect(() => {
    const loadStudent = async () => {
      const token = await getToken();

      const data = await getMyProfile(token);

      setStudent(data.student);
    };

    loadStudent();
  }, []);

  if (!student) {
    return <h1>Loading...</h1>;
  }

  if (student.registrationStatus !== "Approved") {
    <div className="max-w-3xl mx-auto p-10">
      <h1 className="text-2xl font-bold">Admission Letter</h1>
      <p className="mt-4">Your admission has not yet been approved.</p>
    </div>;
  }

  return (
    <div
      id="admission-letter"
      className="max-w-4xl
        mx-auto
      bg-white
        p-10
        border
      "
    >
      <div className="text-center">
        <h1 className="text-4xl font-bold">Treasure Bible Institute</h1>
        <p className="mt-2">Official Admission Letter</p>
      </div>
      <div className="mt-10">
        <p>
          Dear{" "}
          <strong>
            {student.firstName} {student.lastName}
          </strong>
        </p>
        <p className="mt-6">
          Congratulations. We are pleased to inform you that you have been
          offered admission into Treasure Bible Institute.
        </p>
        <p className="mt-6">
          We look forward to helping you grow spiritually and academically as
          you study God's Word.
        </p>
        <p className="mt-8">Student ID: {student.studentId}</p>
      </div>
      <div className="mt-16">
        <p>Registrar</p>

        <p>Treasure Bible Institute</p>
      </div>
      <button
        onClick={() => window.print()}
        className="
        bg-black
        text-white
          px-5
          py-3
          rounded-lg
          mb-6
        "
      >
        Print Letter
      </button>
    </div>
  );
};

export default AdmissionLetter;
