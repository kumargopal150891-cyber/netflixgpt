import React from "react";
import { IMG_CDN } from "../utils/constant";

const MovieCard = ({ posterPath }) => {
  {
    if (!posterPath) return;
  }
  return (
    <div className="md:w-48 w-30 pr-4 cursor-pointer">
      <img alt="movie name" src={IMG_CDN + posterPath} />
    </div>
  );
};

export default MovieCard;
