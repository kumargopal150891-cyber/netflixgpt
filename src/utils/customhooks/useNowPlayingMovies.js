import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../constant";
import { addNowPlayingMovies } from "../moviesSlice";
import { useEffect } from "react";

export const useNowPlayingMovies = () => {
  const dispatch = useDispatch();
  // fetching now playing movie from tmtb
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
    nowPlayingMovies();
  }, []);
};
