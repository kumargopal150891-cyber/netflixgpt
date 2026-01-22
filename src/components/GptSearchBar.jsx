import React, { useRef } from "react";
import lang from "../utils/languageConstants";
import { useDispatch, useSelector } from "react-redux";
import openai from "../utils/openai";
import { API_OPTIONS } from "../utils/constant";
import { addMoviesList } from "../utils/gptSlice";

export const GptSearchBar = () => {
  // search movie in TMDB
  const dispatch = useDispatch();
  const searchMovieTmtb = async (movieName) => {
    const data = await fetch(
      `https://api.themoviedb.org/3/search/movie?query=${movieName}&include_adult=false&language=en-US&page=1`,
      API_OPTIONS
    );

    const resData = await data.json();
    return resData.results;
  };

  const searchText = useRef(null);
  const handleGptSearchClick = async () => {
    const gptQuesry =
      "Act as a movie recomendation system and suggest some movies for the query" +
      searchText.current.value +
      ". only give me names of 5 movie, comma seperated like the example result given ahead. Example result: Dilwale, gadar, shole, don, DDLG";
    // make api call to open api to get the  movie result
    // commenting out gpt api call key rquired
    // const gptResults = await openai.chat.completions.create({
    //   model: "gpt-3.5-turbo",
    //   messages: [{ role: "developer", content: gptQuesry }],
    // });
    // lets suppose it returned movies
    const gptMovies = [
      "Andaz Apna Apna",
      "Padosan",
      "Chupke Chupke",
      "Gol Maal",
      "angoor",
      "Jaane Bhi Do Yaaro",
    ];
    // For each movie we will call TMTB database
    const moviesPromiseArray = gptMovies.map((movie) => searchMovieTmtb(movie));
    // [promise, promise, promise, promise, promise]
    const tmtbResults = await Promise.all(moviesPromiseArray);
    dispatch(
      addMoviesList({ movieResults: tmtbResults, movieNames: gptMovies })
    );
  };
  const selectedLang = useSelector((store) => store.config?.preferedLang);
  return (
    <div className="  pt-[30%] md:pt-[10%] flex justify-center">
      <form
        className="bg-black md:w-1/2  grid grid-cols-12"
        onSubmit={(e) => e.preventDefault()}
      >
        <input
          type="text"
          ref={searchText}
          className="p-4 py-2 m-4 bg-white col-span-9"
          placeholder={lang?.[selectedLang]?.gptSearchPlaceHolder}
        />
        <button
          type="button"
          className="py-2 m-4 px-4 bg-red-700 text-white rounded-lg col-span-3 cursor-pointer"
          onClick={handleGptSearchClick}
        >
          {lang?.[selectedLang]?.search}
        </button>
      </form>
    </div>
  );
};
