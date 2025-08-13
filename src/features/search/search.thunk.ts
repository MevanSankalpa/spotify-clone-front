// search.thunk.ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import { gql } from "@apollo/client";
import client from "service";
import { getCookie } from "shared/utils";

const SEARCH_SONGS = gql`
  query SearchSpotify($query: String!) {
    searchSpotify(searchSongInput: { query: $query }) {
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

export const searchSongs = createAsyncThunk(
  "search/fetchSongs",
  async (queryStr: string, { rejectWithValue }) => {
    try {
      const token = getCookie("access_token");
      const { data } = await client.query({
        query: SEARCH_SONGS,
        variables: { query: queryStr },
        context: {
          headers: { Authorization: `Bearer ${token}` },
        },
        fetchPolicy: "no-cache",
      });

      return data.searchSpotify;
    } catch (err: any) {
      return rejectWithValue(err.message || "Search failed");
    }
  }
);
