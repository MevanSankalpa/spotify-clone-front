import axios from "axios";
import {
  ASYNC_SEARCH,
  SEARCH_SUCCESS,
  SEARCH_FAILURE,
} from "actionTypes/search.types";
import { getCookie } from "shared/utils";

export const searchSongs = (queryStr: string) => async (dispatch: any) => {
  dispatch({ type: ASYNC_SEARCH });

  const query = `
    query {
      searchSpotify(searchSongInput: { query: "${queryStr}" }) {
        id
        name
        artist
        duration
        album
        images {
          url
          width
          height
        }
      }
    }
  `;

  const token = getCookie("access_token");

  try {
    const res = await axios.post(
      "http://localhost:3000/graphql",
      { query },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );
    console.log("Action search: ", res.data.data, res.data.data.searchSpotify);
    dispatch({
      type: SEARCH_SUCCESS,
      payload: res.data.data.searchSpotify,
    });
  } catch (error: any) {
    dispatch({
      type: SEARCH_FAILURE,
      payload: error.response?.data?.errors?.[0]?.message || "Search failed",
    });
  }
};
