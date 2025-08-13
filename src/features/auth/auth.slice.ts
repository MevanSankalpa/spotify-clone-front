import { createSlice, PayloadAction } from "@reduxjs/toolkit";
import { loginThunk, signupThunk, logoutThunk } from "./auth.thunk";

interface AuthState {
  loading: boolean;
  userId: string | null;
  access_token: string | null;
  error: string | null;
  isAuthUser: boolean;
}

const initialState: AuthState = {
  loading: false,
  userId: null,
  access_token: null,
  error: null,
  isAuthUser: false,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    authLogout(state) {
      state.loading = false;
      state.userId = null;
      state.access_token = null;
      state.error = null;
      state.isAuthUser = false;
    },
  },
  extraReducers: (builder) => {
    builder
      // Signup
      .addCase(signupThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        signupThunk.fulfilled,
        (state, action: PayloadAction<{ userId: string; access_token: string }>) => {
          state.loading = false;
          state.userId = action.payload.userId;
          state.access_token = action.payload.access_token;
          state.isAuthUser = true;
        }
      )
      .addCase(signupThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuthUser = false;
      })

      // Login
      .addCase(loginThunk.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(
        loginThunk.fulfilled,
        (state, action: PayloadAction<{ userId: string; access_token: string }>) => {
          state.loading = false;
          state.userId = action.payload.userId;
          state.access_token = action.payload.access_token;
          state.isAuthUser = true;
        }
      )
      .addCase(loginThunk.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
        state.isAuthUser = false;
      })

      // Logout
      .addCase(logoutThunk.fulfilled, (state) => {
        return initialState;
      });
  },
});

export const { authLogout } = authSlice.actions;
export default authSlice.reducer;
