import { createSlice } from "@reduxjs/toolkit";

const searchSlice = createSlice({
  name: "search",
  initialState: {
    searchTerm: "",
    isSearchSuggestionOpen: false,
    searchResults: [],
  },
  reducers: {
    toggleSearchSuggestion: (state, action) => {
      state.isSearchSuggestionOpen = action.payload;
    },
    addSearchTerm: (state, action) => {
      state.searchTerm = action.payload;
    },
    addSearchResults: (state, action) => {
      state.searchResults = action.payload;
    },
  },
});

export const { addSearchTerm, addSearchResults, toggleSearchSuggestion } =
  searchSlice.actions;
export default searchSlice.reducer;
