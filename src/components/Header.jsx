import { onAuthStateChanged, signOut } from "firebase/auth";
import React, { useEffect, useState } from "react";
import { auth } from "../utils/firebase";
import { useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { addUser, removeUser } from "../utils/userSlice";
import { LOGO_URL, SUPPORTED_LANGUAGES } from "../utils/constant";
import MyAccount from "./MyAccount";
import { togggleGptSearchView } from "../utils/gptSlice";
import { addPreferedLang } from "../utils/configSlice";

const Header = () => {
  const gptSearch = useSelector((store) => store.gpt.showGptSearch);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handleLanguageChange = (event) => {
    dispatch(addPreferedLang(event.target.value));
  };
  const selectedLang = useSelector((store) => store.config?.preferedLang);
  const [accountVisibility, setAccountVisibility] = new useState(false);
  const handleOnHover = () => {
    setAccountVisibility(true);
  };
  const handleMouseOut = () => {
    setAccountVisibility(false);
  };
  const handleGPTSearchClick = () => {
    dispatch(togggleGptSearchView());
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
    <div className="absolute py-2 bg-linear-to-b from-black z-50 w-full flex flex-col md:flex-row justify-between">
      <img className="w-45 mx-auto md:mx-0" src={LOGO_URL} alt="logo" />
      {user && (
        <div className="flex p-2 relative align-bottom justify-center">
          {gptSearch && (
            <select
              className="bg-gray-500 p-2 text-sm  h-fit text-white"
              value={selectedLang}
              onChange={handleLanguageChange}
            >
              {SUPPORTED_LANGUAGES.map((lan) => (
                <option value={lan.value} key={lan.value}>
                  {lan.label}
                </option>
              ))}
            </select>
          )}
          <button
            className="mx-4 p-2 h-fit rounded-md bg-purple-800 text-white text-sm"
            onClick={handleGPTSearchClick}
          >
            {gptSearch ? "Home Page" : "GPT Search"}
          </button>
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
