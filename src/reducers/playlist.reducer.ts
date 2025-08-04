import {
  ASYNC_PLAYLIST,
  ASYNC_TRACK,
  GET_PLAYLIST_FAILURE,
  GET_PLAYLIST_SUCCESS,
  ADD_TRACK_FAILURE,
  ADD_TRACK_SUCCESS,
  REMOVE_TRACK_FAILURE,
  REMOVE_TRACK_SUCCESS,
  ADD_PLAYLIST_FAILURE,
  ADD_PLAYLIST_SUCCESS,
  REARRANGE_TRACK_FALIURE,
  REARRANGE_TRACK_SUCCESS,
  ASYNC_TRACK_SUCCESS,
} from "actionTypes/playlist.types";

const initialState = {
  loading: false,
  loadingSongs: false,
  playlist: {
    _id: "",
    name: "",
    description: "",
    songs: [],
  },
  error: null,
};

export default function playlistReducer(state = initialState, action: any) {
  switch (action.type) {
    case ASYNC_PLAYLIST:
      return { ...state, loading: true, error: null };
    case ASYNC_TRACK_SUCCESS:
      return { ...state, loadingSongs: false, error: null };
    case GET_PLAYLIST_SUCCESS:
      return {
        ...state,
        loading: false,
        loadingSongs: false,
        playlist: action.payload.playlist,
      };
    case GET_PLAYLIST_FAILURE:
      return {
        ...state,
        loading: false,
        loadingSongs: false,
        error: action.payload,
      };

    case ASYNC_TRACK:
      return { ...state, loadingSongs: true, loading: false, error: null };
    case ADD_TRACK_SUCCESS:
      return {
        ...state,
        loadingSongs: false,
        loading: false,
        playlist: action.payload,
      };
    case ADD_TRACK_FAILURE:
      return {
        ...state,
        loadingSongs: false,
        loading: false,
        error: action.payload,
      };

    case REARRANGE_TRACK_SUCCESS:
      return {
        ...state,
        loadingSongs: false,
        loading: false,
        playlist: action.payload,
      };
    case REARRANGE_TRACK_FALIURE:
      return {
        ...state,
        loadingSongs: false,
        loading: false,
        error: action.payload,
      };

    case REMOVE_TRACK_SUCCESS || ADD_PLAYLIST_SUCCESS:
      return {
        ...state,
        loadingSongs: false,
        loading: false,
        playlist: action.payload,
      };
    case REMOVE_TRACK_FAILURE || ADD_PLAYLIST_FAILURE:
      return {
        ...state,
        loadingSongs: false,
        loading: false,
        error: action.payload,
      };

    default:
      return state;
  }
}
