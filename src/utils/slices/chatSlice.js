import { createSlice } from "@reduxjs/toolkit";
import { SIZE_LIVE_MESSAGES } from "../constant";

const chatSlice = createSlice({
  name: "chat",
  initialState: {
    messages: [],
  },
  reducers: {
    addMessage: (state, action) => {
      state.messages.splice(SIZE_LIVE_MESSAGES, 1);
      state.messages.push(action.payload);
    },
  },
});

export const { addMessage } = chatSlice.actions;
export default chatSlice.reducer;
