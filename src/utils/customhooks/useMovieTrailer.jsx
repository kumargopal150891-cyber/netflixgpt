import { useDispatch } from "react-redux";
import { API_OPTIONS } from "../constant";
import { addTraillerVideo } from "../moviesSlice";
import { useEffect } from "react";

const useMovieTrailer = (movieId) => {
  const dispatch = useDispatch();

  const getMoviesVideo = async () => {
    fetch(
      `https://api.themoviedb.org/3/movie/${movieId}/videos?language=en-US`,
      API_OPTIONS
    )
      .then((res) => res.json())
      .then((res) => {
        const filterData = res.results.filter((ele) => ele.type === "Trailer");
        const trailer = filterData.length ? filterData[0] : res.results[0];
        dispatch(addTraillerVideo(trailer));
      })
      .catch((err) => console.error(err));
  };
  useEffect(() => {
    getMoviesVideo();
  }, []);
};

export default useMovieTrailer;
