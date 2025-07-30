import axios from "axios";
import {
  ASYNC_PLAYLIST,
  GET_PLAYLIST_FAILURE,
  GET_PLAYLIST_SUCCESS,
  ASYNC_TRACK,
  ADD_TRACK_FAILURE,
  ADD_TRACK_SUCCESS,
  REMOVE_TRACK_SUCCESS,
  REMOVE_TRACK_FAILURE,
  ADD_PLAYLIST_SUCCESS,
  ADD_PLAYLIST_FAILURE,
} from "actionTypes/playlist.types";
import { logout } from "actions/auth.actions";
import { ISong } from "shared/types/playlist.dto";
import { getPlaylists } from "./playlists.actions";

export const getPlaylist = (playlistId: string) => async (dispatch: any) => {
  dispatch({ type: ASYNC_PLAYLIST });

  const query = `
    query {
      findOnePlaylist(id: "${playlistId}") {
        _id
        name
        userId
        songs {
          id
          name
          possition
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

    const playlist = response.data.data.findOnePlaylist;
    dispatch({
      type: GET_PLAYLIST_SUCCESS,
      payload: {
        playlist,
      },
    });
  } catch (error: any) {
    const status = error?.response?.status;

    if (status === 401) {
      dispatch(logout());
    }
    dispatch({
      type: GET_PLAYLIST_FAILURE,
      payload:
        error.response?.data?.errors?.[0]?.message ||
        "Error in fetching playlist",
    });
  }
};

export const addTrackToPlaylist =
  (playlistId: string, song: ISong, currentListId: string | null) =>
  async (dispatch: any) => {
    dispatch({ type: ASYNC_TRACK });

    const query = `
    mutation {
      addTrackToPlaylist(
        id: "${playlistId}",
        song: { id: "${song.id}", name: "${song.name}" }
      ) {
        _id
        name
        songs {
          id
          name
          possition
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
      const res = await axios.post(
        "http://localhost:3000/graphql",
        { query },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );
      console.log("ADD SONG: ", res.data.data);

      if (currentListId === playlistId) {
        dispatch({
          type: ADD_TRACK_SUCCESS,
          payload: res.data.data.addTrackToPlaylist,
        });
      }
    } catch (error: any) {
      dispatch({
        type: ADD_TRACK_FAILURE,
        payload:
          error.response?.data?.errors?.[0]?.message || "Failed to add track",
      });
    }
  };

export const removeTrackFromPlaylist =
  (playlistId: string, songId: string) => async (dispatch: any) => {
    dispatch({ type: ASYNC_TRACK });

    const query = `
    mutation {
      removeTrackFromPlaylist(
        id: "${playlistId}",
        songId: "${songId}"
      ) {
        _id
        name
        possition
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
      const res = await axios.post(
        "http://localhost:3000/graphql",
        { query },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        },
      );

      dispatch({
        type: REMOVE_TRACK_SUCCESS,
        payload: res.data.data.removeTrackFromPlaylist,
      });
    } catch (error: any) {
      dispatch({
        type: REMOVE_TRACK_FAILURE,
        payload:
          error.response?.data?.errors?.[0]?.message ||
          "Failed to remove track",
      });
    }
  };

export const createPlaylist = (name: string) => async (dispatch: any) => {
  dispatch({ type: ASYNC_PLAYLIST });

  const query = `
    mutation {
      createPlaylist(createPlaylistInput: {
        name: "${name}"
      }) {
        _id
        name
        songs {
          id
          name
          possition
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
    const res = await axios.post(
      "http://localhost:3000/graphql",
      { query },
      {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      },
    );

    dispatch({
      type: ADD_PLAYLIST_SUCCESS,
      payload: res.data.data.createPlaylist,
    });

    dispatch(getPlaylists());
  } catch (error: any) {
    dispatch({
      type: ADD_PLAYLIST_FAILURE,
      payload:
        error.response?.data?.errors?.[0]?.message ||
        "Failed to create playlist",
    });
  }
};
