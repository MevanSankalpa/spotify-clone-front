import { configureStore } from "@reduxjs/toolkit";
import rootReducer from "./reducers";
import { ThunkDispatch } from "redux-thunk";
import { Action } from "redux";

const store = configureStore({
  reducer: rootReducer,
});

export type RootState = ReturnType<typeof store.getState>;
// export type AppDispatch = typeof store.dispatch;
export type AppDispatch = ThunkDispatch<RootState, unknown, Action>;
export default store;
