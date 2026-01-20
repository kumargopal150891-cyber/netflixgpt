import { signOut } from "firebase/auth";
import React, { useState } from "react";
import { useSelector } from "react-redux";
import { auth } from "../utils/firebase";

const MyAccount = ({ mouseOut }) => {
  const [panelIn, setPanelIn] = useState(false);
  const setPanelOpen = () => {
    setPanelIn(true);
    console.log("in");
  };
  const handleMouseOutPanel = () => {
    console.log("out");
    mouseOut();
    setPanelIn(false);
  };
  const handleSignout = () => {
    signOut(auth)
      .then(() => {})
      .catch((error) => {
        console.log(error);
      });
  };

  const user = useSelector((store) => store.user);
  return (
    <div
      className="border text-white text-sm border-solid border-black  p-4 bg-linear-60 bg-gray-700 absolute right-0 top-15 w-56 "
      onMouseEnter={setPanelOpen}
      onMouseLeave={handleMouseOutPanel}
    >
      <ul className="p-2">
        <li className="p-1">{user.displayName}</li>
        <li className="p-1">Manage Profile</li>
        <li className="p-1">Account</li>
        <li className="p-1">Help Center</li>
      </ul>
      <div className="cursor-pointer underline" onClick={handleSignout}>
        signOut from NetFlix
      </div>
    </div>
  );
};

export default MyAccount;
