import {
  ASYNC_PLAYLISTS,
  GET_PLAYLISTS_FAILURE,
  GET_PLAYLISTS_SUCCESS,
} from "actionTypes/playlists.types";

const initialState = {
  loading: false,
  playlists: [],
};

export default function playlistReducer(state = initialState, action: any) {
  switch (action.type) {
    case ASYNC_PLAYLISTS:
      return { ...state, loading: true, error: null };
    case GET_PLAYLISTS_SUCCESS:
      return { ...state, loading: false, playlists: action.payload.playlists };
    case GET_PLAYLISTS_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
