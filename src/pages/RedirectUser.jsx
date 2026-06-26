import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";
import { getCurrentUser } from "../services/userService";

export default function RedirectUser() {
  const { getToken } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    async function checkUser() {
      const token = await getToken();

      const user = await getCurrentUser(token);

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/dashboard");
      }
    }

    checkUser();
  }, []);

  return <p>Loading...</p>;
}
