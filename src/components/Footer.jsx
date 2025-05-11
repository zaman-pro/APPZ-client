import React, { use } from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa6";
import { NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Footer = () => {
  const { user } = use(AuthContext);
  return (
    <div className="bg-secondary/10">
      <footer className="flex flex-col md:flex-row justify-between md:items-start mx-auto p-4 md:px-20 md:py-10 gap-10">
        <div>
          <a className="text-4xl text-secondary font-bold italic">APPZ</a>
          <p className="text-accent italic">Your AppHub. No Cap.</p>
        </div>

        <div>
          <h6 className="text-xl font-semibold text-primary/80">
            Essential Links
          </h6>
          <div className="mt-2 space-y-1">
            <NavLink to="/" className="block text-lg text-primary/80">
              Home
            </NavLink>
            {user ? (
              <>
                <NavLink
                  to="/profile"
                  className="block text-lg text-primary/80"
                >
                  Profile
                </NavLink>
                <NavLink
                  to="/edit/profile"
                  className="block text-lg text-primary/80"
                >
                  Edit Profile
                </NavLink>
              </>
            ) : (
              <NavLink to="/login" className="block text-lg text-primary/80">
                Login
              </NavLink>
            )}
          </div>
        </div>

        <div>
          <h6 className="text-xl font-semibold text-primary/80">
            Legal & Resources
          </h6>
          <div className="mt-2 space-y-1 footerLink">
            <NavLink to="/terms" className="block text-lg text-primary/80">
              Terms of Service
            </NavLink>
            <NavLink to="/privacy" className="block text-lg text-primary/80">
              Privacy Policy
            </NavLink>
            <NavLink
              to="/developer-resources"
              className="block text-lg text-primary/80"
            >
              Developer Resources
            </NavLink>
          </div>
        </div>
      </footer>

      <div className="border-t border-primary/50 mx-4 md:mx-20"></div>

      <footer className="py-4 md:py-8 md:px-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 text-center text-accent">
          <p className="text-xs">
            © {new Date().getFullYear()} - zaman-pro. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition"
            >
              <FaFacebook size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-secondary transition"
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
