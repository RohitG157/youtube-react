import { createSlice } from "@reduxjs/toolkit";

const appSlice = createSlice({
  name: "app",
  initialState: {
    isMenuOpen: true,
  },
  reducers: {
    toggleSideBar: (state) => {
      state.isMenuOpen = !state.isMenuOpen;
    },
    closeSideBar: (state) => {
      state.isMenuOpen = false;
    },
    openSideBar: (state) => {
      state.isMenuOpen = true;
    },
  },
});

export const { toggleSideBar, closeSideBar, openSideBar } = appSlice.actions;
export default appSlice.reducer;
