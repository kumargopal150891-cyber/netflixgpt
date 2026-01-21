import { createSlice } from "@reduxjs/toolkit";

const gptSlice = createSlice({
  name: "gpt",
  initialState: {
    showGptSearch: false,
    searchedMoviesList: [],
    moviesNames: [],
  },
  reducers: {
    togggleGptSearchView: (state) => {
      state.showGptSearch = !state.showGptSearch;
    },
    addMoviesList: (state, action) => {
      const { movieResults, movieNames } = action.payload;
      state.searchedMoviesList = movieResults;
      state.moviesNames = movieNames;
    },
  },
});

export const { togggleGptSearchView, addMoviesList } = gptSlice.actions;

export default gptSlice.reducer;
