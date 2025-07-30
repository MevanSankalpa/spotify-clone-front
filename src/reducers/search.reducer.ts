import {
  ASYNC_SEARCH,
  SEARCH_SUCCESS,
  SEARCH_FAILURE,
} from "actionTypes/search.types";

const initialState = {
  loading: false,
  songs: [],
  error: null,
};

export default function searchReducer(state = initialState, action: any) {
  switch (action.type) {
    case ASYNC_SEARCH:
      return { ...state, loading: true, error: null };
    case SEARCH_SUCCESS:
      console.log("Song reducer: ", action.payload);
      return { ...state, loading: false, songs: action.payload };
    case SEARCH_FAILURE:
      return { ...state, loading: false, error: action.payload };
    default:
      return state;
  }
}
