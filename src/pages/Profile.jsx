import React, { use } from "react";
import useTitle from "../utils/useTitle";
import { Link } from "react-router";
import { AuthContext } from "../provider/AuthProvider";

const Profile = () => {
  const { user } = use(AuthContext);

  useTitle("Profile - APPZ");
  return (
    <div className="flex justify-center items-center min-h-screen p-2">
      <div className="card w-full max-w-sm shrink-0 py-5 border-2 border-secondary/30 rounded-xl gap-5">
        <div className="text-center text-2xl font-bold">
          <h2 className="text-primary">Welcome</h2>
          <h1 className="text-xl md:text-3xl text-secondary italic text-center">
            {user?.displayName || "Guest User"}
          </h1>
        </div>

        <div className="avatar flex justify-center">
          <div className="w-24 lg:w-40 rounded-full overflow-hidden">
            <img
              src={
                user?.photoURL ||
                "https://img.daisyui.com/images/profile/demo/yellingcat@192.webp"
              }
              alt="User Avatar"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        <p className="text-sm md:text-2xl text-accent text-center font-medium">
          {user?.email || "No email available"}
        </p>

        <Link to="/edit/profile" className="flex justify-center items-center">
          <button type="submit" className="btn bg-secondary/90 text-white">
            Edit Profile
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Profile;
