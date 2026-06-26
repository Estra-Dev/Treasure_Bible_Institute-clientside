import { UserButton, useUser } from "@clerk/clerk-react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user } = useUser();

  return (
    <div className=" border-b">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between">
        <h1>TBI</h1>

        <div className="flex gap-5">
          <Link to={"/"}>Home</Link>
          <Link to={"/about"}>About</Link>
          <Link to={"/contact"}>Contact Us</Link>
          {user && <Link to={"/redirect"}>Me</Link>}
          {user ? <UserButton /> : <Link to={"/sign-in"}>Sign In</Link>}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
