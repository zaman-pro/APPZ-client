import React, { use, useEffect, useState } from "react";
import { FcGoogle } from "react-icons/fc";
import { Link, useLocation, useNavigate } from "react-router";
import { AuthContext } from "../provider/AuthProvider";
import useTitle from "../utils/useTitle";
import { FaEye, FaEyeSlash, FaRegEye, FaRegEyeSlash } from "react-icons/fa6";

const Login = () => {
  const { user, logIn } = use(AuthContext);
  const location = useLocation();
  const navigate = useNavigate();
  useTitle("Login - APPZ");

  const [ShowPassword, setShowPassword] = useState(false);

  // console.log(location);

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

    // console.log(email, password);

    logIn(email, password)
      .then((result) => {
        const user = result.user;
        console.log(user);
        navigate(`${location.state ? location.state : "/"}`);
      })
      .catch((error) => {
        const errorCode = error.code;
        const errorMessage = error.message;
        console.log(errorCode, errorMessage);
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
            <div className="relative z-50">
              <input
                name="password"
                type={ShowPassword ? "test" : "password"}
                className="input w-full"
                placeholder="Enter your password"
                required
              />
              <button
                type="button"
                onClick={() => {
                  setShowPassword(!ShowPassword);
                }}
                className="hover:bg-accent/20 rounded-full p-1.5 text-base text-secondary absolute right-3 top-1/2 -translate-y-1/2 transition-colors duration-300 ease-in-out"
              >
                {ShowPassword ? <FaEyeSlash /> : <FaEye />}
              </button>
            </div>
            <div>
              <a className="link link-hover text-secondary">Forgot password?</a>
            </div>

            {/* {error && <p className="text-secondary text-sm">{error}</p>} */}

            <button
              type="submit"
              className="btn mt-4 bg-secondary/90 text-white"
            >
              Login
            </button>
            <p className="text-center font-bold text-primary/60">Or</p>
            {/* Google */}
            <button className="btn bg-white text-black border-[#e5e5e5]">
              <FcGoogle size={20} />
              Login with Google
            </button>
          </fieldset>
          <p className="font-medium text-center text-accent">
            Dont't Have An Account ?{" "}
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
