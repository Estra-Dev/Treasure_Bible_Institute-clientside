import { UserButton } from "@clerk/clerk-react";
import { useState } from "react";
import { NavLink, Outlet } from "react-router-dom";

const AdminLayout = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="min-h-screen flex">
      <aside className="hidden md:block w-64 border-r p-5">
        <h2 className="font-bold text-xl mb-8">Admin Portal</h2>

        <nav className="space-y-3">
          <NavLink to="/admin" className="block">
            Dashboard
          </NavLink>

          <NavLink to="/admin/students" className="block">
            Students
          </NavLink>
        </nav>
      </aside>
      {open && (
        <div className="md:hidden border bg-white p-4">
          <nav className="space-y-3 flex flex-col gap-6 mt-12">
            <NavLink to="/admin" className="block">
              Dashboard
            </NavLink>

            <NavLink to="/admin/students" className="block">
              Students
            </NavLink>
          </nav>
        </div>
      )}
      <main className="flex-1">
        <header className="border-b p-4 flex justify-between">
          <button className="ml-4 md:hidden" onClick={() => setOpen(!open)}>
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

export default AdminLayout;
