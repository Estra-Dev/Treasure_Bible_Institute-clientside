import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import api from "../../api/axios";

const AdminRoute = ({ children }) => {
  const { getToken } = useAuth();
  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdmin = async () => {
      try {
        const token = await getToken();

        const admin = await api.get("/admin/admin-dashboard", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        console.log(admin);

        setIsAdmin(true);
      } catch (error) {
        console.log(error);
        setIsAdmin(false);
      }

      setLoading(false);
    };

    checkAdmin();
  }, []);

  if (loading) {
    return <h1>Loading...</h1>;
  }

  if (!isAdmin) {
    return <p>Access Denied</p>;
  }

  return children;
};

export default AdminRoute;
