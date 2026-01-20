import { onAuthStateChanged, signOut } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { LOGO_URL } from "../utils/constant";
import MyAccount from "./MyAccount";

const Header = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [accountVisibility, setAccountVisibility] = new useState(false);
  const handleOnHover = () => {
    setAccountVisibility(true);
  };
  const handleMouseOut = () => {
    setAccountVisibility(false);
  };

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(
      auth,
      (user) => {
        if (user) {
          const { uid, email, displayName, photoURL } = user;
          dispatch(
            addUser({
              uid: uid,
              email: email,
              displayName: displayName,
              photoURL: photoURL,
            })
          );
          navigate("/browse");
        } else {
          dispatch(removeUser());
          navigate("/");
        }
      },
      (error) => console.log(error)
    );
    // unsubscribe when component onmount
    return () => unsubscribe();
  }, []);

  const user = useSelector((store) => store.user);
  const handleSignout = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        console.log(error);
      });
  };
  return (
    <div className="absolute py-2 bg-gradient-to-b from-black z-50 w-full flex justify-between">
      <img className="w-45" src={LOGO_URL} alt="logo" />
      {user && (
        <div className="flex p-2 relative align-middle">
          <img
            className="w-12 h-12 cursor-pointer"
            alt="user-image"
            src={user?.photoURL}
            onMouseOver={handleOnHover}
          />
          {!accountVisibility && <div className="h-fit mt-2">🔽</div>}
          {accountVisibility && <div className="h-fit mt-2">🔼</div>}

          {/* <button
            className="font-bold text-white cursor-pointer"
            onClick={handleSignout}
          >
            (Sign Out)
          </button> */}
          {accountVisibility && <MyAccount mouseOut={handleMouseOut} />}
        </div>
      )}
    </div>
  );
};

export default Header;
