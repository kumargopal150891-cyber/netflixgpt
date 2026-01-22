import React from "react";
import { GptSearchBar } from "./GptSearchBar";
import { GptMovieSiggestion } from "./GptMovieSiggestion";
import { BACKGROUND_IMAGE_URL } from "../utils/constant";

const GPTSearch = () => {
  return (
    <>
      <div className="fixed -z-20">
        <img src={BACKGROUND_IMAGE_URL} className="h-screen object-cover" />
      </div>
      <div className="md:pt-0 pt-[30%]">
        <GptSearchBar />
        <GptMovieSiggestion />
      </div>
    </>
  );
};

export default GPTSearch;
