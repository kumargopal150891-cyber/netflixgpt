import { useNowPlayingMovies } from "../utils/customhooks/useNowPlayingMovies";
import Header from "./Header";
import MainContainer from "./MainContainer";
import SecondryContainer from "./SecondryContainer";

const Browse = () => {
  useNowPlayingMovies();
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
