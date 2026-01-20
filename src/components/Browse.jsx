import { useNowPlayingMovies } from "../utils/customhooks/useNowPlayingMovies";
import usePopularMovies from "../utils/customhooks/usePopularMovies";
import useTopRatedMovies from "../utils/customhooks/useTopRatedMovies";
import useUpcomingMovies from "../utils/customhooks/useUpcomingMovies";
import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondryContainer from "./SecondryContainer";

const Browse = () => {
  useNowPlayingMovies();
  usePopularMovies();
  useTopRatedMovies();
  useUpcomingMovies();
  return (
    <div>
      <Header />
      <MainContainer />
      <SecondryContainer />
      {/*
          Main container
          - video background
          - video title
          Secondry container
          - Movie list *n
             - cards*n

       */}
    </div>
  );
};

export default Browse;
