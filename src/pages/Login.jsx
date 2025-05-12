import React, { use, useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import useTitle from "../utils/useTitle";
import { FaEye, FaEyeSlash } from "react-icons/fa6";
import toast from "react-hot-toast";

const Login = () => {
  const { user, logIn, googleLogIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  useTitle("Login - APPZ");

  const [ShowPassword, setShowPassword] = useState(false);

  useEffect(() => {
    if (user) {
      navigate(`${location.state ? location.state : "/profile"}`);
    }
  }, [user, navigate, location.state]);

  const handleLogin = (e) => {
    e.preventDefault();
    const form = e.target;
    const email = form.email.value;
    const password = form.password.value;

    if (!email || !password) {
      toast.error("Please fill in all fields.");
      return;
    }

    logIn(email, password)
      .then(() => {
        toast.success("Login successful!");
      })
      .catch((error) => {
        console.log(error);
        toast.error("Please check your credentials.");
      });
  };

  const handleGoogleLogIn = () => {
    googleLogIn()
      .then(() => {
        toast.success("Login with Google successful!");
      })
      .catch((error) => {
        console.log(error);
        toast.error("Google login failed. Please try again.");
      });
  };

  return (
    <div className="flex justify-center items-center min-h-screen p-2">
      <div className="card w-full max-w-sm shrink-0 py-5 border-2 border-secondary/30 rounded-xl">
        <h1 className="text-3xl font-bold text-center">
          Login to <span className=" text-secondary italic">APPZ</span>
        </h1>
        <form onSubmit={handleLogin} className="card-body">
          <fieldset className="fieldset">
            <label className="label font-semibold">Email</label>
            <input
              name="email"
              type="email"
              className="input w-full"
              placeholder="Enter your email address"
              required
            />

            <label className="label font-semibold">Password</label>
            <div className="relative z-50">
              <input
                name="password"
                type={ShowPassword ? "text" : "password"}
                className="input w-full"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!ShowPassword)}
                className="hover:bg-accent/20 rounded-full p-1.5 text-base text-secondary absolute right-3 top-1/2 -translate-y-1/2 transition-colors duration-300 ease-in-out"
              >
                {ShowPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>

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
              Login
            </button>

            <p className="text-center font-bold text-primary/60">Or</p>
            <button
              type="button"
              onClick={handleGoogleLogIn}
              className="btn bg-white text-black border-[#e5e5e5]"
            >
              <FcGoogle size={20} />
              Login with Google
            </button>
          </fieldset>

          <p className="font-medium text-center text-accent">
            Don't have an account?{" "}
            <Link
              state={location.state}
              to="/register"
              className="text-secondary"
            >
              Register
            </Link>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
