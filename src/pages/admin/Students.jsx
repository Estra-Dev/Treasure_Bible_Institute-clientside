import { useAuth } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import {
  // approveStudent,
  getStudents,
  // markPaid,
} from "../../services/adminService";
import StudentsTable from "../../components/admin/StudentsTable";
import StatsCard from "../../components/ui/StatsCard";

const Students = () => {
  const { getToken } = useAuth();

  const [studs, setStuds] = useState([]);
  const [search, setSearch] = useState("");

  const fetchStudents = async () => {
    const token = await getToken();
    try {
      const data = await getStudents(token, search);
      setStuds(data.students);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    fetchStudents();
  }, [search]);

  // const handlePaid = async (id) => {
  //   const token = await getToken();

  //   await markPaid(id, token);
  //   fetchStudents();
  // };

  // const handleApprove = async (id) => {
  //   const token = await getToken();

  //   await approveStudent(id, token);
  //   fetchStudents();
  // };

  return (
    <div className="p-10">
      <h1 className="font-bold text-3xl mb-6">Students</h1>

      <input
        type="text"
        placeholder="Search Students..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        className="border p-2 rounded mb-4 w-full"
      />

      {/* <div className="border rounded p-5">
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
      </div> */}

      <StudentsTable students={studs} />
    </div>
  );
};

export default Students;
