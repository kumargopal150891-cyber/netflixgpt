import React from "react";

const VideoTitle = ({ title, overview }) => {
  return (
    <div className="pt-[20%]  px-24 absolute text-white bg-linear-to-r from-black w-screen aspect-video">
      <h1 className="md:text-4xl text-xl font-bold md:my-0 my-2">{title}</h1>
      <p className="py-4 w-1/4 hidden md:inline-block md:mb-2">{overview}</p>
      <div className="button-container">
        <button className="bg-white text-sm text-black text-center md:p-2 md:px-4 p-1 px-2  cursor-pointer rounded-lg hover:opacity-80 ">
          ▶️ Play
        </button>
        <button className="bg-gray-500 text-sm md:inline-block hidden  text-white text-center p-2  px-4 mx-2   cursor-pointer rounded-lg hover:opacity-80">
          More info
        </button>
      </div>
    </div>
  );
};

export default VideoTitle;
