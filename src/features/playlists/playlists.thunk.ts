// src/store/playlists/thunk.ts
import { createAsyncThunk } from "@reduxjs/toolkit";
import { gql } from "@apollo/client";
import client from "service";
import { getCookie } from "shared/utils";
import { logoutThunk } from "features/auth/auth.thunk";

const GET_PLAYLISTS = gql`
  query GetPlaylists {
    playlists {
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

export const fetchPlaylists = createAsyncThunk(
  "playlists/fetchPlaylists",
  async (navigate: (path: string) => void, { dispatch, rejectWithValue }) => {
    const token = getCookie("access_token");

    try {
      const { data } = await client.query({
        query: GET_PLAYLISTS,
        context: {
          headers: { Authorization: `Bearer ${token}` },
        },
        fetchPolicy: "no-cache",
      });

      return data.playlists;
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

      return rejectWithValue(error.message || "Error fetching playlists");
    }
  }
);
