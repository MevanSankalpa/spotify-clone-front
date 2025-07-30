import { combineReducers } from "redux";

import authReducer from "reducers/auth.reducer";
import playlistsReducer from "reducers/playlists.reducer";
import playlistReducer from "reducers/playlist.reducer";
import searchReducer from "reducers/search.reducer";

const rootReducer = combineReducers({
  auth: authReducer,
  playlists: playlistsReducer,
  playlist: playlistReducer,
  search: searchReducer,
});

export type RootState = ReturnType<typeof rootReducer>;
export default rootReducer;
