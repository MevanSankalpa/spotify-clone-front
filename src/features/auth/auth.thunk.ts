import { createAsyncThunk } from "@reduxjs/toolkit";
import { gql } from "@apollo/client";
import client from "service";
import { removeCookie, setCookie } from "shared/utils";

const SIGNUP_MUTATION = gql`
  mutation Signup($name: String!, $email: String!, $password: String!) {
    signup(signupInput: {
      name: $name,
      email: $email,
      password: $password
    }) {
      userId
      access_token
    }
  }
`;

export const signupThunk = createAsyncThunk(
  "auth/signup",
  async (
    { name, email, password }: { name: string; email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await client.mutate({
        mutation: SIGNUP_MUTATION,
        variables: { name, email, password },
      });

      const result = data.signup;
      setCookie("access_token", result.access_token);

      return {
        userId: result.userId,
        access_token: result.access_token,
      };
    } catch (error: any) {
      removeCookie("access_token");
      return rejectWithValue(
        error.response?.data?.errors?.[0]?.message || "Signup failed"
      );
    }
  }
);

const LOGIN_MUTATION = gql`
  mutation Login($email: String!, $password: String!) {
    signin(credentials: {
      email: $email,
      password: $password
    }) {
      userId
      access_token
    }
  }
`;

export const loginThunk = createAsyncThunk(
  "auth/login",
  async (
    { email, password }: { email: string; password: string },
    { rejectWithValue }
  ) => {
    try {
      const { data } = await client.mutate({
        mutation: LOGIN_MUTATION,
        variables: { email, password },
      });

      const result = data.signin;
      localStorage.setItem("access_token", result.access_token);
      setCookie("access_token", result.access_token);

      return {
        userId: result.userId,
        access_token: result.access_token,
      };
    } catch (error: any) {
      removeCookie("access_token");
      return rejectWithValue(
        error.response?.data?.errors?.[0]?.message || "Signin failed"
      );
    }
  }
);

export const logoutThunk = createAsyncThunk("auth/logout", async (navigate: (path: string) => void) => {
  removeCookie("access_token");
  localStorage.removeItem("access_token");
  navigate("/login");
  return true;
});
