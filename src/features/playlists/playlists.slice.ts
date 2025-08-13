// playlists.slice.ts
import { createSlice } from "@reduxjs/toolkit";
import { fetchPlaylists } from "./playlists.thunk";

interface PlaylistState {
  loading: boolean;
  playlists: any[];
  error: string | null;
}

const initialState: PlaylistState = {
  loading: false,
  playlists: [],
  error: null,
};

const playlistsSlice = createSlice({
  name: "playlists",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchPlaylists.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchPlaylists.fulfilled, (state, action) => {
        state.loading = false;
        state.playlists = action.payload;
      })
      .addCase(fetchPlaylists.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default playlistsSlice.reducer;
