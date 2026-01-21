import { createSlice } from "@reduxjs/toolkit";

const configSlice = createSlice({
  name: "config",
  initialState: {
    preferedLang: "en-US",
  },
  reducers: {
    addPreferedLang: (state, action) => {
      state.preferedLang = action.payload;
    },
  },
});

export const { addPreferedLang } = configSlice.actions;

export default configSlice.reducer;
