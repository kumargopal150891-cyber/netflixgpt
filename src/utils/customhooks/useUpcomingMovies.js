import { useEffect } from "react";
import { API_OPTIONS } from "../constant";
import { useDispatch } from "react-redux";
import { addUpcomingMovies } from "../moviesSlice";

const useUpcomingMovies = () => {
  const dispatch = useDispatch();
  const getUpcomingMovies = async () => {
    fetch(
      "https://api.themoviedb.org/3/movie/upcoming?language=en-US&page=1",
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((res) => {
        dispatch(addUpcomingMovies(res.results));
      })
      .catch((err) => console.error(err));
  };
  useEffect(() => {
    getUpcomingMovies();
  }, []);
};

export default useUpcomingMovies;
