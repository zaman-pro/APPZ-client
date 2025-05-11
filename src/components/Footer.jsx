import React, { use } from "react";
import { FaFacebook, FaGithub, FaLinkedin } from "react-icons/fa6";
import { NavLink } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Footer = () => {
  const { user } = use(AuthContext);
  return (
    <div className="bg-secondary/10">
      {/* Top Section */}
      <footer className="flex flex-col md:flex-row justify-between md:items-start mx-auto p-4 md:px-20 md:py-10 gap-10">
        {/* Branding */}
        <div>
          <a className="text-4xl text-secondary font-bold italic">APPZ</a>
          <p className="text-accent italic">Your AppHub. No Cap.</p>
        </div>

        {/* Navigation Links */}
        <div>
          <h6 className="text-xl font-semibold text-primary/80">
            Essential Links
          </h6>
          <div className="mt-2 space-y-1">
            <NavLink to="/" className="block text-primary/80 text-lg">
              Home
            </NavLink>
            {user && (
              <>
                <NavLink
                  to="/profile"
                  className="block text-primary/80 text-lg"
                >
                  Profile
                </NavLink>
                <NavLink
                  to="/edit/profile"
                  className="block text-primary/80 text-lg"
                >
                  Edit Profile
                </NavLink>
              </>
            )}

            {!user && (
              <NavLink to="/login" className="block text-primary/80 text-lg">
                Login
              </NavLink>
            )}
          </div>
        </div>

        {/* Legal and Developer Links */}
        <div>
          <h6 className="text-xl font-semibold text-primary/80">
            Legal & Resources
          </h6>
          <div className="mt-2 space-y-1 footerLink">
            <NavLink to="/terms" className="block text-primary/80 text-lg">
              Terms of Service
            </NavLink>
            <NavLink to="/privacy" className="block text-primary/80 text-lg">
              Privacy Policy
            </NavLink>
            <NavLink
              to="/developer-resources"
              className="block text-primary/80 text-lg"
            >
              Developer Resources
            </NavLink>
          </div>
        </div>
      </footer>

      {/* Divider */}
      <div className="border border-primary/50 mx-4 md:mx-20"></div>

      {/* Bottom Section */}
      <footer className="items-center py-4 md:py-8 md:px-20">
        <div className="flex flex-col md:flex-row justify-between items-center gap-5 text-center text-accent">
          <p className="text-xs">
            © {new Date().getFullYear()} - zaman-pro. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-secondary transition"
            >
              <FaFacebook size={24} />
            </a>
            <a
              href="https://linkedin.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-secondary transition"
            >
              <FaLinkedin size={24} />
            </a>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-accent hover:text-secondary transition"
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
