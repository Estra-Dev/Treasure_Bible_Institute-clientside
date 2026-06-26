import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getMyProfile, updateProfile } from "../../services/studentService";

const EditProfile = () => {
  const { getToken } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    phone: "",
    address: "",
    churchName: "",
    pastorName: "",
  });

  useEffect(() => {
    const loadProfile = async () => {
      const token = await getToken();
      const data = await getMyProfile(token);

      setFormData({
        phone: data.student.phone || "",
        address: data.student.address || "",
        churchName: data.student.churchName || "",
        pastorName: data.student.pastorName || "",
      });
    };

    loadProfile();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const token = await getToken();

    await updateProfile(formData, token);

    navigate("/profile");
  };

  return (
    <div className="max-w-xl mx-auto p-10">
      <h1 className="text-3xl font-bold mb-6">Edit Profile</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          name="phone"
          value={formData.phone}
          onChange={handleChange}
          placeholder="Phone"
          className="w-full border p-3"
        />
        <input
          name="address"
          value={formData.address}
          onChange={handleChange}
          placeholder="Address"
          className="w-full border p-3"
        />
        <input
          name="churchName"
          value={formData.churchName}
          onChange={handleChange}
          placeholder="Church Name"
          className="w-full border p-3"
        />
        <input
          name="pastorName"
          value={formData.pastorName}
          onChange={handleChange}
          placeholder="Pastor Name"
          className="w-full border p-3"
        />
        <button className="bg-black text-white px-5 py-3 rounded">
          Save Changes
        </button>
      </form>
    </div>
  );
};

export default EditProfile;
