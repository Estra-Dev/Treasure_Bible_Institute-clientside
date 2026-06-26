import { UserButton } from "@clerk/clerk-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const StudentLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex" onClick={() => open && setOpen(false)}>
      <aside className="hidden md:block w-64 border-r p-5">
        <h2 className="font-bold text-xl mb-10">Student Portal</h2>
        <nav className="space-y-3">
          <NavLink to="/dashboard" className="block">
            Dashboard
          </NavLink>

          <NavLink to="/profile" className="block">
            Profile
          </NavLink>
          <NavLink to="/admission-letter" className="block">
            Admission Letter
          </NavLink>
        </nav>
      </aside>
      {open && (
        <div
          className="
            md:hidden
            border
            bg-white
            p-4
          "
        >
          <nav className="space-y-3 flex flex-col gap-6 mt-12">
            <NavLink to="/dashboard">Dashboard</NavLink>

            <NavLink to="/profile">Profile</NavLink>

            <NavLink to="/admission-letter">Admission Letter</NavLink>
          </nav>
        </div>
      )}
      <main className="flex-1">
        <header className="border-b p-4 flex justify-between">
          <button className="md:hidden" onClick={() => setOpen(!open)}>
            ☰
          </button>
          <UserButton />
        </header>

        <div className="p-6">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

export default StudentLayout;
