import { createSlice } from "@reduxjs/toolkit";

//! STEP 2
export const counterSlice = createSlice({
  name: "counterSlice",
  initialState: 0,
  reducers: {
    incre: (prevState, action) => {
      console.log(action); // {type: 'counterSlice/incre', payload: 10}
      return prevState + 1;
    },
    decre: (prevState, action) => {
      return prevState - 1;
    },
  },
});
export const { incre, decre } = counterSlice.actions;
