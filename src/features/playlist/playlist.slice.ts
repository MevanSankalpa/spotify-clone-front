// features/playlist/playlist.slice.ts
import { createSlice } from "@reduxjs/toolkit";
import { ISong } from "shared/types/playlist.dto";
import {
  getPlaylist,
  addTrackToPlaylist,
  removeTrackFromPlaylist,
  createPlaylist,
  reArrangeSong,
} from "./playlist.thunk";

interface PlaylistState {
  loading: boolean;
  loadingSongs: boolean;
  playlist: {
    _id: string;
    name: string;
    description: string;
    songs: ISong[];
  };
  error: string | null;
}

const initialState: PlaylistState = {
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

export const playlistSlice = createSlice({
  name: "playlist",
  initialState,
  reducers: {
    clearPlaylistError(state) {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    // getPlaylist
    builder
      .addCase(getPlaylist.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(getPlaylist.fulfilled, (state, action) => {
        state.loading = false;
        state.playlist = action.payload;
      })
      .addCase(getPlaylist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // addTrackToPlaylist
    builder
      .addCase(addTrackToPlaylist.pending, (state) => {
        state.loadingSongs = true;
      })
      .addCase(addTrackToPlaylist.fulfilled, (state, action) => {
        state.loadingSongs = false;
        if (action.payload) {
          state.playlist = action.payload;
        }
      })
      .addCase(addTrackToPlaylist.rejected, (state, action) => {
        state.loadingSongs = false;
        state.error = action.payload as string;
      });

    // removeTrackFromPlaylist
    builder
      .addCase(removeTrackFromPlaylist.pending, (state) => {
        state.loadingSongs = true;
      })
      .addCase(removeTrackFromPlaylist.fulfilled, (state, action) => {
        state.loadingSongs = false;
        state.playlist = action.payload;
      })
      .addCase(removeTrackFromPlaylist.rejected, (state, action) => {
        state.loadingSongs = false;
        state.error = action.payload as string;
      });

    // createPlaylist
    builder
      .addCase(createPlaylist.pending, (state) => {
        state.loading = true;
      })
      .addCase(createPlaylist.fulfilled, (state, action) => {
        state.loading = false;
        state.playlist = action.payload;
      })
      .addCase(createPlaylist.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });

    // reArrangeSong
    builder
      .addCase(reArrangeSong.pending, (state) => {
        state.loadingSongs = true;
      })
      .addCase(reArrangeSong.fulfilled, (state, action) => {
        state.loadingSongs = false;
        state.playlist = action.payload;
      })
      .addCase(reArrangeSong.rejected, (state, action) => {
        state.loadingSongs = false;
        state.error = action.payload as string;
      });
  },
});

export const { clearPlaylistError } = playlistSlice.actions;
export default playlistSlice.reducer;
