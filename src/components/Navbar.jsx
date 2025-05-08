import React from "react";
import { FaBarsStaggered } from "react-icons/fa6";
import { Link, NavLink } from "react-router";

const Navbar = () => {
  const links = (
    <>
      <li>
        <NavLink to="/">Apps</NavLink>
      </li>

      <li>
        <NavLink to="/profile">Profile</NavLink>
      </li>
    </>
  );
  return (
    <div className="navbar bg-base-100 shadow-sm">
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost md:hidden">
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
          <span className="text-3xl font-bold">ZAPP</span>
        </Link>
      </div>
      <div className="navbar-center hidden md:flex">
        <ul className="menu menu-horizontal px-1">{links}</ul>
      </div>
      <div className="navbar-end">
        <img
          className="w-10 mr-4"
          src="https://i.ibb.co.com/Cs13Xyvv/icons8-avatar-96.png"
          alt=""
        />
        <a className="btn">Login</a>
      </div>
    </div>
  );
};

export default Navbar;
