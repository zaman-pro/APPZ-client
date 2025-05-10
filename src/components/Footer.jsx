import React from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa6";
import { NavLink } from "react-router";
const Footer = () => {
  return (
    <div className="bg-secondary/10">
      <footer className="flex flex-col md:flex-row justify-between md:items-center mx-auto p-4 md:px-20 md:py-10">
        <div>
          <a className="text-4xl text-secondary font-bold italic">APPZ</a>
          <p className="text-accent italic">Your AppHub. No Cap.</p>
        </div>

        <div className="pt-5">
          <h6 className="text-xl font-semibold text-primary/80 hidden md:block">
            Essential Links
          </h6>
          <div className="">
            <NavLink to="/" className="block text-primary/80 text-lg">
              Home
            </NavLink>
            <NavLink to="/profile" className="block text-primary/80 text-lg">
              Profile
            </NavLink>
            <NavLink
              to="/edit/profile"
              className="block text-primary/80 text-lg"
            >
              Edit Profile
            </NavLink>
            <NavLink to="/Login" className="block text-primary/80 text-lg">
              Login
            </NavLink>
          </div>
        </div>
      </footer>
      <div className="border border-primary/50 mx-20"></div>
      <footer className="items-center py-2 md:py-8 md:px-20">
        <div className="flex flex-col md:flex-row justify-between gap-5 text-center text-accent">
          <p className="text-xs">
            Copyright © {new Date().getFullYear()} - zaman-pro
          </p>
          <div className="flex justify-center pt-4 sm:pt-0 gap-3">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <FaFacebook size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="block"
            >
              <FaGithub size={24} />
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Footer;
