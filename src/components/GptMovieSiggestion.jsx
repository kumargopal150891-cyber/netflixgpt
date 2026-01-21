import React from "react";
import { useSelector } from "react-redux";
import MovieList from "./MovieList";

export const GptMovieSiggestion = () => {
  const moviesNames = useSelector((store) => store.gpt?.moviesNames);
  const moviesList = useSelector((store) => store.gpt?.searchedMoviesList);
  console.log(moviesNames, moviesList);
  return (
    <div className="p-4 m-4 bg-black opacity-90 text-white">
      {moviesNames.map((movie, index) => {
        return (
          <div>
            <MovieList key={movie} title={movie} movies={moviesList?.[index]} />
          </div>
        );
      })}
    </div>
  );
};
