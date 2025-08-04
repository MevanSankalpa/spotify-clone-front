import axios from "axios";
import {
  ASYN_LOGIN,
  AUTH_LOGIN,
  SIGNUP_FAILURE,
  AUTH_LOGOUT,
} from "actionTypes/auth.types";
import { removeCookie, setCookie } from "shared/utils";

export const signup =
  (name: string, email: string, password: string) => async (dispatch: any) => {
    dispatch({ type: ASYN_LOGIN });

    const mutation = `
      mutation {
        signup(signupInput: {
          name: "${name}",
          email: "${email}",
          password: "${password}"
        }) {
          userId
          access_token
        }
      }
    `;

    try {
      const response = await axios.post("http://localhost:3000/graphql", {
        query: mutation,
      });

      const data = response.data.data.signup;

      dispatch({
        type: AUTH_LOGIN,
        payload: {
          userId: data.userId,
          access_token: data.access_token,
        },
      });

      localStorage.setItem("access_token", data.access_token);
      setCookie("access_token", data.access_token);
    } catch (error: any) {
      dispatch({
        type: SIGNUP_FAILURE,
        payload: error.response?.data?.errors?.[0]?.message || "Signup failed",
      });
      removeCookie("access_token");
    }
  };

export const login =
  (email: string, password: string) => async (dispatch: any) => {
    dispatch({ type: ASYN_LOGIN });

    const mutation = `
      mutation {
        signin(credentials: {
          email: "${email}",
          password: "${password}"
        }) {
          userId
          access_token
        }
      }
    `;

    try {
      const response = await axios.post("http://localhost:3000/graphql", {
        query: mutation,
      });

      const data = response.data.data.signin;

      dispatch({
        type: AUTH_LOGIN,
        payload: {
          userId: data.userId,
          access_token: data.access_token,
        },
      });

      localStorage.setItem("access_token", data.access_token);
      setCookie("access_token", data.access_token);
    } catch (error: any) {
      dispatch({
        type: SIGNUP_FAILURE,
        payload: error.response?.data?.errors?.[0]?.message || "Signin failed",
      });
      console.log("Error", error);
      removeCookie("access_token");
    }
  };

export const logout = () => async (dispatch: any) => {
  removeCookie("access_token");
  dispatch({ type: AUTH_LOGOUT });
};
