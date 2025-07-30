import axios from "axios";
import {
  ASYNC_PLAYLISTS,
  GET_PLAYLISTS_FAILURE,
  GET_PLAYLISTS_SUCCESS,
} from "actionTypes/playlists.types";
import { logout } from "actions/auth.actions";

export const getPlaylists = () => async (dispatch: any) => {
  dispatch({ type: ASYNC_PLAYLISTS });

  const query = `
    query {
      playlists {
        _id
        name
        userId
        songs {
          id
          name
          images {
            url
            width
            height
          }
        }
      }
    }
  `;

  const token = localStorage.getItem("access_token");

  try {
    const response = await axios.post(
      "http://localhost:3000/graphql",
      { query },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    const playlists = response.data.data.playlists;

    dispatch({
      type: GET_PLAYLISTS_SUCCESS,
      payload: {
        playlists,
      },
    });
  } catch (error: any) {
    const status = error?.response?.status;

    if (status === 401) {
      dispatch(logout());
    }
    dispatch({
      type: GET_PLAYLISTS_FAILURE,
      payload:
        error.response?.data?.errors?.[0]?.message ||
        "Error in fetching playlists",
    });
    localStorage.removeItem("access_token");
  }
};
