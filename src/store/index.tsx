import { configureStore } from "@reduxjs/toolkit";
import authReducer from "features/auth/auth.slice";
import playlistsReducer from "features/playlists/playlists.slice";
import playlistReducer from "features/playlist/playlist.slice";
import searchReducer from "features/search/search.slice";

export const store = configureStore({
  reducer: {
    auth: authReducer,
    playlists: playlistsReducer,
    playlist: playlistReducer,
    search: searchReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
