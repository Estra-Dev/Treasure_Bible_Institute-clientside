import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { getMyProfile } from "../../services/studentService";
import { Link } from "react-router-dom";

const Profile = () => {
  const { getToken } = useAuth();

  const [student, setStudent] = useState(null);

  useEffect(() => {
    const loadProfile = async () => {
      const token = await getToken();
      const data = await getMyProfile(token);

      setStudent(data.student);
    };

    loadProfile();
  }, []);

  if (!student) return <p>Loading...</p>;

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">My Profile</h1>
      <div className="mt-6 space-y-2">
        <p>
          Name: {student.firstName} {student.lastName}
        </p>
        <p>Email: {student.email} </p>
        <p>Phone: {student.phone} </p>
        <p>Church: {student.churchName}</p>
        <p>Pastor: {student.pastorName}</p>
      </div>
      <div className="mt-6">
        <Link
          to="/profile/edit"
          className="bg-black text-white px-5 py-3 rounded"
        >
          Edit Profile
        </Link>
      </div>
    </div>
  );
};

export default Profile;
