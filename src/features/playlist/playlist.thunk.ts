import { createAsyncThunk } from "@reduxjs/toolkit";
import { gql } from "@apollo/client";
import client from "service";
import { ISong } from "shared/types/playlist.dto";
import { getCookie, convertStrToValidStr } from "shared/utils";
import { logoutThunk } from "features/auth/auth.thunk";
import { AppDispatch } from "../../store";
import { fetchPlaylists } from "features/playlists/playlists.thunk";

const GET_PLAYLIST = gql`
  query GetPlaylist($id: String!) {
    findOnePlaylist(id: $id) {
      _id
      name
      description
      userId
      songs {
        id
        name
        position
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

const ADD_TRACK = gql`
  mutation AddTrack(
    $playlistId: String!
    $id: String!
    $name: String!
    $artist: String!
    $album: String!
    $duration: Float!
  ) {
    addTrackToPlaylist(
      id: $playlistId
      song: {
        id: $id
        name: $name
        artist: $artist
        album: $album
        duration: $duration
      }
    ) {
      _id
      name
      description
      songs {
        id
        name
        position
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

const REMOVE_TRACK = gql`
  mutation RemoveTrack($playlistId: String!, $songId: String!) {
    removeTrackFromPlaylist(id: $playlistId, songId: $songId) {
      _id
      name
      description
      songs {
        id
        name
        position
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

const CREATE_PLAYLIST = gql`
  mutation CreatePlaylist($name: String!, $description: String!) {
    createPlaylist(
      createPlaylistInput: { name: $name, description: $description }
    ) {
      _id
      name
      description
      songs {
        id
        name
        position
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

const REARRANGE_SONG = gql`
  mutation RearrangeSong(
    $playlistId: String!
    $songId: String!
    $position: Float!
  ) {
    reArrangeSongs(id: $playlistId, songId: $songId, position: $position) {
      _id
      name
      description
      songs {
        id
        name
        artist
        album
        duration
        position
        images {
          url
          width
          height
        }
      }
    }
  }
`;

export const getPlaylist = createAsyncThunk(
  "playlist/getPlaylist",
  async ({ playlistId, navigate }: { playlistId: string; navigate: (path: string) => void }, { rejectWithValue, dispatch }) => {
    const token = getCookie("access_token");
    try {
      const { data } = await client.query({
        query: GET_PLAYLIST,
        variables: { id: playlistId },
        context: { headers: { Authorization: `Bearer ${token}` } },
        fetchPolicy: "no-cache",
      });
      return data.findOnePlaylist;
    } 
    catch (error: any) {
      if (error.graphQLErrors?.length) {
        const unauthorizedError = error.graphQLErrors.find(
          (err: any) => err.extensions?.originalError?.statusCode === 401
        );
        if (unauthorizedError) {
          dispatch(logoutThunk(navigate));
          return rejectWithValue("Unauthorized");
        }
      }
      
      return rejectWithValue(error.message || "Error in fetching playlist");
    }
  }
);

export const addTrackToPlaylist = createAsyncThunk(
  "playlist/addTrack",
  async (
    {
      playlistId,
      song,
      currentListId,
    }: { playlistId: string; song: ISong; currentListId: string | null },
    { rejectWithValue }
  ) => {
    const token = getCookie("access_token");
    try {
      const { data } = await client.mutate({
        mutation: ADD_TRACK,
        variables: {
          playlistId,
          id: song.id,
          name: convertStrToValidStr(song.name),
          artist: convertStrToValidStr(song.artist),
          album: convertStrToValidStr(song.album),
          duration: song.duration,
        },
        context: { headers: { Authorization: `Bearer ${token}` } },
      });
      if (currentListId === playlistId) {
        return data.addTrackToPlaylist;
      }
      return null;
    } catch (error: any) {
      return rejectWithValue(error.message || "Failed to add track");
    }
  }
);

export const removeTrackFromPlaylist = createAsyncThunk(
  "playlist/removeTrack",
  async (
    { playlistId, songId, navigate }: { playlistId: string; songId: string; navigate: (path: string) => void },
    { dispatch, rejectWithValue }
  ) => {
    const token = getCookie("access_token");
    try {
      const { data } = await client.mutate({
        mutation: REMOVE_TRACK,
        variables: { playlistId, songId },
        context: { headers: { Authorization: `Bearer ${token}` } },
      });
      return data.removeTrackFromPlaylist;
    } catch (error: any) {
      if (error.graphQLErrors?.length) {
        const unauthorizedError = error.graphQLErrors.find(
          (err: any) => err.extensions?.originalError?.statusCode === 401
        );
        if (unauthorizedError) {
          dispatch(logoutThunk(navigate));
          return rejectWithValue("Unauthorized");
        }
      }

      return rejectWithValue(error.message || "Failed to remove track");
    }
  }
);

export const createPlaylist = createAsyncThunk(
  "playlist/createPlaylist",
  async (
    payload: { 
      playlist: { name: string; description: string }; 
      navigate: (path: string) => void 
    },
    { dispatch, rejectWithValue }
  ) => {
    const token = getCookie("access_token");
    try {
      const { data } = await client.mutate({
        mutation: CREATE_PLAYLIST,
        variables: payload.playlist,
        context: { headers: { Authorization: `Bearer ${token}` } },
      });
      
      dispatch(fetchPlaylists(payload.navigate) as unknown as AppDispatch);

      return data.createPlaylist;
    } catch (error: any) {
        dispatch(logoutThunk(payload.navigate));
        return rejectWithValue(error.message || "Failed to create playlist");
    }
  }
);

export const reArrangeSong = createAsyncThunk(
  "playlist/reArrangeSong",
  async (
    {
      playlistId,
      songId,
      position,
      navigate,
    }: { playlistId: string; songId: string; position: number, navigate: (path: string) => void },
    { rejectWithValue, dispatch }
  ) => {
    const token = getCookie("access_token");
    try {
      const { data } = await client.mutate({
        mutation: REARRANGE_SONG,
        variables: { playlistId, songId, position },
        context: { headers: { Authorization: `Bearer ${token}` } },
      });
      return data.reArrangeSongs;
    } catch (error: any) {
        dispatch(logoutThunk(navigate));
        return rejectWithValue(error.message || "Failed to move the song.");
    }
  }
);
