import React, { useRef, useState } from "react";
import Header from "./Header";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";

import { checkValidDataSignIn, checkValidDataSignUp } from "../utils/validate";
import { auth } from "../utils/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { addUser } from "../utils/userSlice";

const Login = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [isSignInForm, setIsSignInForm] = useState(true);
  const [errorMessage, setErrorMessage] = useState(null);
  // const [password, setPassword] = useState(null)
  const email = useRef(null);
  const password = useRef(null);
  const name = useRef(null);
  const toggleSignInForm = () => {
    setIsSignInForm(!isSignInForm);
    setErrorMessage(null);
  };
  const handleButtonClick = () => {
    // validate form
    if (isSignInForm) {
      const message = checkValidDataSignIn(
        email.current.value,
        password.current.value
      );
      setErrorMessage(message);
    } else {
      const message = checkValidDataSignUp(
        name.current.value,
        email.current.value,
        password.current.value
      );
      setErrorMessage(message);
    }
    if (errorMessage) return;
    // sign in sign up form
    if (!isSignInForm) {
      createUserWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed up
          const user = userCredential.user;
          console.log(user);
          updateProfile(user, {
            displayName: name.current.value,
            photoURL:
              "https://avatars.githubusercontent.com/u/251339540?v=4&size=64",
          })
            .then(() => {
              const { uid, email, displayName, photoURL } = auth.currentUser;
              dispatch(
                addUser({
                  uid: uid,
                  email: email,
                  displayName: displayName,
                  photoURL: photoURL,
                })
              );
              navigate("/browse");
            })
            .catch((error) => {
              console.log(error);
            });
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          setErrorMessage(errorCode + "-" + errorMessage);
          // ..
        });
    } else {
      signInWithEmailAndPassword(
        auth,
        email.current.value,
        password.current.value
      )
        .then((userCredential) => {
          // Signed in
          const user = userCredential;
          console.log(user);
          navigate("/browse");

          // ...
        })
        .catch((error) => {
          const errorCode = error.code;
          const errorMessage = error.message;
          console.log(errorCode + "-" + errorMessage);
          setErrorMessage(errorCode + "-" + errorMessage);
        });
    }
  };
  return (
    <div>
      <Header />
      <div className="absolute">
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/e393bb3f-261f-43d1-99bb-16a157885615/web/IN-en-20260105-TRIFECTA-perspective_2802b120-4b8c-44a5-8fb9-617a728f4ec6_large.jpg" />
      </div>
      <form
        className="w-4/12 relative m-auto bg-black/80 p-12 login-form  text-white rounded-xl"
        onSubmit={(e) => e.preventDefault()}
      >
        <h3 className="font-bold text-xl py-2">
          {isSignInForm ? "Sign In" : "Sign Up"}
        </h3>
        {!isSignInForm && (
          <input
            ref={name}
            type="text"
            className="p-2 my-4 w-full bg-gray-700"
            placeholder="Enter Your Name"
          />
        )}
        <input
          type="text"
          ref={email}
          placeholder="Email Address"
          className="p-2 my-4 w-full bg-gray-700"
        />

        <input
          ref={password}
          type="password"
          placeholder="Password"
          className="p-2 my-4  w-full bg-gray-700"
        />
        <p className="text-red-700 font-bold p-1">{errorMessage}</p>
        <button
          className="p-2 cursor-pointer my-6 rounded-xl bg-red-700 w-full"
          onClick={handleButtonClick}
        >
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
