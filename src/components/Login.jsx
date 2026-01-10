import React, { useState } from "react";
import Header from "./Header";

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true);
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/e393bb3f-261f-43d1-99bb-16a157885615/web/IN-en-20260105-TRIFECTA-perspective_2802b120-4b8c-44a5-8fb9-617a728f4ec6_large.jpg" />
      </div>
      <form className="w-4/12 relative m-auto bg-black/80 p-12 login-form  text-white rounded-xl">
        <h3 className="font-bold text-xl py-2">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h3>
        {!isSignInForm && (
          <input
            type="text"
            className="p-2 my-4 w-full bg-gray-700"
            placeholder="Enter Your Name"
          />
        )}
        <input
          type="text"
          placeholder="Email Address"
          className="p-2 my-4 w-full bg-gray-700"
        />

        <input
          type="password"
          placeholder="Password"
          className="p-2 my-4  w-full bg-gray-700"
        />
        <button className="p-2 cursor-pointer my-6 rounded-xl bg-red-700 w-full">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </button>
        <p className="py-4">
          {" "}
          {isSignInForm ? " New to Netflix ?" : "Already registered"}
          <span className="font-bold cursor-pointer" onClick={toggleSignInForm}>
            {" "}
            {isSignInForm ? "Sign Up now" : "Sign in now"}
          </span>{" "}
        </p>
      </form>
    </div>
  );
};

export default Login;
