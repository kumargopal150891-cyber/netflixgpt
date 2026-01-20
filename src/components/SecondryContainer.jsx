import React from "react";
import MovieList from "./MovieList";
import { useSelector } from "react-redux";

const SecondryContainer = () => {
  const moviesList = useSelector((store) => store.movies);
  return (
    <div className=" bg-black">
      <div className="-mt-50 z-20 relative">
        <MovieList title="Now Playing" movies={moviesList.nowPlayingMovies} />
        <MovieList title="Popular" movies={moviesList.popularMovies} />
        <MovieList
          title="Top Rated Movies"
          movies={moviesList.topRatedMovies}
        />
        <MovieList title="Upcoming Movies" movies={moviesList.upcomingMovies} />
      </div>
    </div>
  );
};

export default SecondryContainer;
