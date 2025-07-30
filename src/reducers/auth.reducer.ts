import {
  AUTH_LOGIN,
  ASYN_LOGIN,
  SIGNUP_FAILURE,
  AUTH_LOGOUT,
} from "actionTypes/auth.types";

const initialState = {
  loading: false,
  userId: null,
  access_token: null,
  error: null,
  isAuthUser: false,
};

export default function authReducer(state = initialState, action: any) {
  switch (action.type) {
    case ASYN_LOGIN:
      return { ...state, loading: true, error: null };
    case AUTH_LOGIN:
      return {
        ...state,
        loading: false,
        userId: action.payload.userId,
        access_token: action.payload.access_token,
        isAuthUser: true,
      };
    case SIGNUP_FAILURE:
      return {
        ...state,
        loading: false,
        error: action.payload,
        isAuthUser: false,
      };
    case AUTH_LOGOUT:
      return {
        ...initialState,
      };
    default:
      return state;
  }
}
