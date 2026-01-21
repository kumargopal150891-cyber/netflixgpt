import { useDispatch, useSelector } from "react-redux";
import { API_OPTIONS } from "../constant";
import { useEffect } from "react";
import { addNowPlayingMovies } from "../moviesSlice";

export const useNowPlayingMovies = () => {
  const dispatch = useDispatch();
  // fetching now playing movie from tmtb
  // memoziation
  const nowplayingMovie = useSelector(
    (store) => store?.movies?.nowPlayingMovies
  );

  const nowPlayingMovies = async () => {
    fetch(
      "https://api.themoviedb.org/3/movie/now_playing?language=en-US&page=1",
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((res) => {
        dispatch(addNowPlayingMovies(res.results));
      })
      .catch((err) => console.error(err));
  };
  useEffect(() => {
    nowPlayingMovies && nowPlayingMovies();
  }, []);
};
