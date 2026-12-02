import { createSlice } from "@reduxjs/toolkit";

interface InitialState {
  value: string;
}
const initialState: InitialState = {
  value: "",
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {
    actionValue(state, action) {
      state.value = action.payload;
    },
  },
});
export default searchSlice.reducer;
export const { actionValue } = searchSlice.actions;
