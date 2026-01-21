import { useSelector } from "react-redux";
import { useNowPlayingMovies } from "../utils/customhooks/useNowPlayingMovies";
import usePopularMovies from "../utils/customhooks/usePopularMovies";
import useTopRatedMovies from "../utils/customhooks/useTopRatedMovies";
import useUpcomingMovies from "../utils/customhooks/useUpcomingMovies";
import GPTSearch from "./GPTSearch";
import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondryContainer from "./SecondryContainer";

const Browse = () => {
  const showGptPage = useSelector((state) => state.gpt?.showGptSearch);
  useNowPlayingMovies();
  usePopularMovies();
  useTopRatedMovies();
  useUpcomingMovies();
  return (
    <div>
      <Header />
      {showGptPage ? (
        <GPTSearch />
      ) : (
        <>
          <MainContainer />
          <SecondryContainer />{" "}
        </>
      )}
    </div>
  );
};

export default Browse;
