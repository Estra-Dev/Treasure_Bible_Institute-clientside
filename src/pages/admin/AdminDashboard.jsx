import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getStat } from "../../services/adminService";
import StatsCard from "../../components/ui/StatsCard";

const AdminDashboard = () => {
  const { getToken } = useAuth();
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const loadStats = async () => {
      const token = await getToken();
      const data = await getStat(token);

      setStats(data.stats);
    };

    loadStats();
  }, []);

  if (!stats) {
    return <p>Loading...</p>;
  }

  return (
    <div className="p-10">
      <h1 className="text-3xl font-bold">Admin Dashboard</h1>

      <div className="grid md:grid-cols-4 gap-4">
        <div className="border rounded p-5">
          <StatsCard title={"Total Students"} value={stats.totalStudents} />
        </div>
        <div className="border rounded p-5">
          <StatsCard title={"Paid Students"} value={stats.paidStudents} />
        </div>
        <div className="border rounded p-5">
          <StatsCard title={"Pending Payments"} value={stats.pendingStudents} />
        </div>
        <div className="border rounded p-5">
          <StatsCard title={"Approved"} value={stats.approvedStudents} />
        </div>
      </div>

      <div className="mt-6">
        <Link
          className="bg-black text-white px-5 py-3 rounded"
          to={"/admin/students"}
        >
          Manage Students
        </Link>
      </div>
    </div>
  );
};

export default AdminDashboard;
