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
  REARRANGE_TRACK_SUCCESS,
  REARRANGE_TRACK_FALIURE,
  ASYNC_TRACK_SUCCESS,
} from "actionTypes/playlist.types";
import { logout } from "actions/auth.actions";
import { ISong } from "shared/types/playlist.dto";
import { getPlaylists } from "./playlists.actions";
import { convertStrToValidStr, getCookie } from "shared/utils";

export const getPlaylist = (playlistId: string) => async (dispatch: any) => {
  dispatch({ type: ASYNC_PLAYLIST });

  const query = `
    query {
      findOnePlaylist(id: "${playlistId}") {
        _id
        name
        description
        userId
        songs {
          id
          name
          possition
          artist
          album
          duration
          images {
            url
            width
            height
          }
        }
      }
    }
  `;

  const token = getCookie("access_token");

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
    const newStr = convertStrToValidStr(song.name);
    console.log("New Str: ", newStr);

    const query = `
    mutation {
      addTrackToPlaylist(
        id: "${playlistId}",
        song: { id: "${song.id}", name: "${convertStrToValidStr(song.name)}", artist: "${convertStrToValidStr(song.artist)}", album: "${convertStrToValidStr(song.album)}", duration: ${song.duration}}
      ) {
        _id
        name
        description
        songs {
          id
          name
          possition
          artist
          album
          duration
          images {
            url
            width
            height
          }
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

      if (currentListId === playlistId) {
        dispatch({
          type: ADD_TRACK_SUCCESS,
          payload: res.data.data.addTrackToPlaylist,
        });
      } else {
        dispatch({
          type: ASYNC_TRACK_SUCCESS,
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
        description
        songs {
          id
          name
          possition
          artist
          album
          duration
          images {
            url
            width
            height
          }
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

export const createPlaylist =
  (playlist: { name: string; description: string }) =>
  async (dispatch: any) => {
    dispatch({ type: ASYNC_PLAYLIST });

    const query = `
    mutation {
      createPlaylist(createPlaylistInput: {
        name: "${playlist.name}",
        description: "${playlist.description}"
      }) {
        _id
        name
        description
        songs {
          id
          name
          possition
          artist
          album
          duration
          images {
            url
            width
            height
          }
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

export const reArrangeSong =
  (playlistId: string, songId: string, possition: number) =>
  async (dispatch: any) => {
    dispatch({ type: ASYNC_TRACK });

    const query = `
    mutation {
      reArrangeSongs(
        id: "${playlistId}",
        songId: "${songId}",
        possition: ${possition}
      ) {
        _id
        name
        description
        songs {
          id
          name
          artist
          album
          duration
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

      dispatch({
        type: REARRANGE_TRACK_SUCCESS,
        payload: res.data.data.reArrangeSongs,
      });

      dispatch(getPlaylists());
    } catch (error: any) {
      dispatch({
        type: REARRANGE_TRACK_FALIURE,
        payload:
          error.response?.data?.errors?.[0]?.message ||
          "Failed to move the song.",
      });
    }
  };
