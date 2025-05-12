import React, { use } from "react";
import { FaBarsStaggered } from "react-icons/fa6";
import { Link, NavLink, useLocation } from "react-router";

import "../index.css";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";

const Navbar = () => {
  const location = useLocation();
  const { user, logOut } = use(AuthContext);

  const handleLogout = () => {
    logOut()
      .then(() => {
        toast.success("Logout successful!");
      })
      .catch((error) => {
        console.log(error);
        toast.error("Something is wrong.");
      });
  };
  const links = (
    <>
      <li>
        <NavLink className="text-lg font-medium" to="/">
          Apps
        </NavLink>
      </li>

      <li>
        <NavLink className="text-lg font-medium" to="/profile">
          Profile
        </NavLink>
      </li>

      <li>
        <NavLink className="text-lg font-medium" to="/wishlist">
          Wishlist
        </NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-md fixed top-0 left-0 z-50 lg:px-10">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="md:hidden pl-0 p-3">
            <FaBarsStaggered />
          </div>
          <ul
            tabIndex={0}
            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow"
          >
            {links}
          </ul>
        </div>
        <Link to="/" className="flex items-center">
          <img
            className="w-10 mr-2 hidden md:flex"
            src="https://i.ibb.co.com/Q76Bpf2B/icon-512.png"
            alt=""
          />
          <span className="text-3xl italic font-bold text-secondary">APPZ</span>
        </Link>
      </div>
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <div
          className="lg:tooltip lg:tooltip-bottom bg-white"
          data-tip={user?.displayName || "Guest"}
        >
          <div className="w-10 h-10 md:w-12 md:h-12 rounded-full overflow-hidden">
            <img
              src={
                user?.photoURL ||
                "https://i.ibb.co.com/Cs13Xyvv/icons8-avatar-96.png"
              }
              className="w-full h-full object-cover"
              alt="User Avatar"
            />
          </div>
        </div>

        {!["/login", "/register"].includes(location.pathname) &&
          (user ? (
            <button
              onClick={handleLogout}
              className="btn btn-outline btn-secondary ml-1 md:ml-3"
            >
              Log Out
            </button>
          ) : (
            <Link
              to="/login"
              className="btn btn-outline btn-secondary ml-1 md:ml-3"
            >
              Login
            </Link>
          ))}
      </div>
    </div>
  );
};

export default Navbar;
