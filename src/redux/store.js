import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./slice/counterSlice";
import modelReducer from "./slice/modelSlice"

export default configureStore({
  reducer: {
    counter: counterReducer,
    model:modelReducer
  },
});
