import { UserButton, useUser } from "@clerk/clerk-react";
import { useState } from "react";
import { Link } from "react-router-dom";

const Navbar = () => {
  const { user } = useUser();
  const [isActive, setIsActive] = useState("/");

  console.log(isActive);
  return (
    <div className=" border-b">
      <div className="max-w-7xl mx-auto px-6 py-2 flex justify-between items-center">
        <div className="w-12.5 overflow-hidden">
          <img
            src="/tbi_logo.png"
            alt="logo"
            className="w-full h-full rounded-full"
          />
        </div>

        <div className="flex gap-5 text-sm font-semibold items-center">
          <Link
            to={"/"}
            onClick={() => setIsActive("/")}
            className={`${isActive === "/" && "text-blue-500"}`}
          >
            Home
          </Link>
          <Link
            to={"/about"}
            onClick={() => setIsActive("/about")}
            className={`${isActive === "/about" && "text-blue-500"}`}
          >
            About
          </Link>
          <Link
            to={"/contact"}
            onClick={() => setIsActive("/contact")}
            className={`${isActive === "/contact" && "text-blue-500"}`}
          >
            Contact Us
          </Link>
          {user && (
            <Link
              to={"/redirect"}
              onClick={() => setIsActive("/redirect")}
              className={`${isActive === "/redirect" && "text-blue-500"}`}
            >
              Me
            </Link>
          )}
          {user ? (
            <UserButton />
          ) : (
            <Link
              to={"/sign-in"}
              onClick={() => setIsActive("/sign-in")}
              className={`${isActive === "/sign-in" && "text-blue-500"}`}
            >
              Sign In
            </Link>
          )}
        </div>
      </div>
    </div>
  );
};

export default Navbar;
