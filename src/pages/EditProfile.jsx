import React, { use } from "react";
import { AuthContext } from "../provider/AuthProvider";
import toast from "react-hot-toast";
import { Link, useNavigate } from "react-router";
import useTitle from "../utils/useTitle";

const EditProfile = () => {
  const { user, setUser, updateUser } = use(AuthContext);
  const navigate = useNavigate();

  useTitle("Edit Profile - APPZ");

  const handleUpdateProfile = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;

    updateUser({ displayName: name, photoURL: photo })
      .then(() => {
        setUser({ ...user, displayName: name, photoURL: photo });
        toast.success("Update successful!");

        navigate("/profile");
      })
      .catch((error) => {
        console.log(error);
        setUser(user);
        toast.error("Please try again.");
      });

    console.log(name, photo);
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-2">
      <div className="card w-full max-w-sm shrink-0 py-5 border-2 border-secondary/30 rounded-xl">
        <h1 className="text-3xl font-bold text-center">
          <span className=" text-secondary">Profile</span> Update
        </h1>
        <form onSubmit={handleUpdateProfile} className="card-body">
          <fieldset className="fieldset">
            <label className="label font-semibold">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Enter your name"
              required
            />

            <label className="label font-semibold">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="New photo url"
              required
            />

            <div>
              <Link
                to="/forgot-password"
                state={location.state}
                className="link link-hover text-secondary"
              >
                Forgot password?
              </Link>
            </div>

            <button
              type="submit"
              className="btn mt-4 bg-secondary/90 text-white"
            >
              Save
            </button>
          </fieldset>
        </form>
      </div>
    </div>
  );
};

export default EditProfile;
