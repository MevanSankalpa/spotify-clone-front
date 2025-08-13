// search.slice.ts
import { createSlice } from "@reduxjs/toolkit";
import { searchSongs } from "./search.thunk";

interface Song {
  id: string;
  name: string;
  artist: string;
  duration: number;
  album: string;
  images: { url: string; width: number; height: number }[];
}

interface SearchState {
  loading: boolean;
  songs: Song[];
  error: string | null;
}

const initialState: SearchState = {
  loading: false,
  songs: [],
  error: null,
};

const searchSlice = createSlice({
  name: "search",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(searchSongs.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(searchSongs.fulfilled, (state, action) => {
        state.loading = false;
        state.songs = action.payload;
      })
      .addCase(searchSongs.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default searchSlice.reducer;
