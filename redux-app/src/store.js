import { configureStore } from "@reduxjs/toolkit";
import { counterSlice } from "./counterSlice";

//! STEP 1
export const myReduxStore = configureStore({
  reducer: {
    counter: counterSlice.reducer,
  },
});
