import React, { use, useEffect } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import useTitle from "../utils/useTitle";

const Register = () => {
  const { createUser, user, setUser } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  useTitle("Register - My App");

  // console.log(location);

  useEffect(() => {
    if (user) {
      navigate(`${location.state ? location.state : "/profile"}`);
    }
  }, [user, navigate, location.state]);

  const handleRegister = (e) => {
    e.preventDefault();
    const form = e.target;
    const name = form.name.value;
    const photo = form.photo.value;
    const email = form.email.value;
    const password = form.password.value;

    // console.log(name, photo, email, password);
    createUser(email, password)
      .then((result) => {
        const user = result.user;
        // console.log(user);
        setUser(user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;

        alert(errorMessage);
      });
  };
  return (
    <div className="flex justify-center items-center min-h-screen">
      <div className="card w-full max-w-sm shrink-0 py-5 border-2 border-secondary/30 rounded-xl">
        <h1 className="text-3xl font-bold text-center text-secondary">
          Create Account
        </h1>
        <form onSubmit={handleRegister} className="card-body">
          <fieldset className="fieldset">
            {/* name */}
            <label className="label font-semibold">Name</label>
            <input
              name="name"
              type="text"
              className="input"
              placeholder="Enter your name"
              required
            />
            {/* {nameError && <p className="text-xs text-error">{nameError}</p>} */}

            {/* Photo URL */}
            <label className="label font-semibold">Photo URL</label>
            <input
              name="photo"
              type="text"
              className="input"
              placeholder="Enter your photo url"
              required
            />
            {/* email */}
            <label className="label font-semibold">Email</label>
            <input
              name="email"
              type="email"
              className="input w-full"
              placeholder="Enter your email address"
              required
            />
            {/* password */}
            <label className="label font-semibold">Password</label>
            <input
              name="password"
              type="password"
              className="input w-full"
              placeholder="Enter your password"
              required
            />

            {/* {error && <p className="text-secondary text-sm">{error}</p>} */}

            <button
              type="submit"
              className="btn mt-4 bg-secondary/90 text-white"
            >
              Register
            </button>
            <p className="text-center font-bold text-primary/60">Or</p>
            {/* Google */}
            <button className="btn bg-white text-black border-[#e5e5e5]">
              <FcGoogle size={20} />
              Login with Google
            </button>
          </fieldset>
          <p className="font-medium text-center text-accent">
            Already have an account ?{" "}
            <Link className="text-secondary" to="/login">
              Login
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Register;
