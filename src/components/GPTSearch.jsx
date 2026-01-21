import React from "react";
import { GptSearchBar } from "./GptSearchBar";
import { GptMovieSiggestion } from "./GptMovieSiggestion";
import { BACKGROUND_IMAGE_URL } from "../utils/constant";

const GPTSearch = () => {
  return (
    <div>
      <div className="absolute -z-20">
        <img src={BACKGROUND_IMAGE_URL} />
      </div>
      <GptSearchBar />
      <GptMovieSiggestion />
    </div>
  );
};

export default GPTSearch;
