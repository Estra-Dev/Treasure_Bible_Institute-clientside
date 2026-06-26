import { useAuth, useUser } from "@clerk/clerk-react";
import { useState } from "react";
import { registerStudent } from "../../services/studentService";
import { useNavigate } from "react-router-dom";

const RegisterStudents = () => {
  const { user } = useUser();

  const { getToken } = useAuth();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    gender: "",
    address: "",
    stateOfOrigin: "",
    nationality: "",
    churchName: "",
    pastorName: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = await getToken();

      const register = await registerStudent(token, {
        email: user.primaryEmailAddress?.emailAddress,
        ...formData,
      });

      console.log("registered", register);
      if (register.status === 201) {
        navigate("/dashboard");
      }

      // alert("Registration Successful");
    } catch (error) {
      console.log(error);
    }
  };

  // console.log(dBuser);

  return (
    <div className="max-w-xl mx-auto p-10">
      {/* <p className="text-xl font-bold mb-4">Welcome</p> */}
      <h1 className="text-3xl font-bold mb-6">Student Registration</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          type="text"
          name="firstName"
          placeholder="First Name"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="lastName"
          placeholder="Last Name"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="phone"
          placeholder="Phone Number"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="gender"
          placeholder="Gender"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="stateOfOrigin"
          placeholder="State Of Origin"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="nationality"
          placeholder="Nationality"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="churchName"
          placeholder="Church Name"
          className=" w-full border p-3"
          onChange={handleChange}
        />
        <input
          type="text"
          name="pastorName"
          placeholder="Pastor Name"
          className=" w-full border p-3"
          onChange={handleChange}
        />

        <button className="bg-black text-white px-5 py-3 rounded">
          Submit Form
        </button>
      </form>
    </div>
  );
};

export default RegisterStudents;
