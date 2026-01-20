import { useEffect } from "react";
import { API_OPTIONS } from "../constant";
import { useDispatch } from "react-redux";
import { addPopularMovies } from "../moviesSlice";

const usePopularMovies = () => {
  const dispatch = useDispatch();
  const getPopularMovies = async () => {
    fetch(
      "https://api.themoviedb.org/3/movie/popular?language=en-US&page=1",
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((res) => {
        console.log(res, "Popular movies");
        dispatch(addPopularMovies(res.results));
      })
      .catch((err) => console.error(err));
  };
  useEffect(() => {
    getPopularMovies();
  }, []);
};

export default usePopularMovies;
