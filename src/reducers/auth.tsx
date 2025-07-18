import {
    AUTH_LOGIN,
    AUTH_LOGOUT
} from "actionTypes/auth"

interface User {
    id: string;
    name: string;
    email: string;
}

interface AuthState {
    isAuthenticated: boolean;
    user: null | User;
}

interface AuthAction {
    type: typeof AUTH_LOGIN | typeof AUTH_LOGOUT;
    payload?: {
        user?: User;
    };
}

const initialState: AuthState = {
    isAuthenticated: false,
    user: null
};

const AuthReducer = (state: AuthState = initialState, action: AuthAction) => {
    switch (action.type) {
        case AUTH_LOGIN:
            return {
                ...state,
                isAuthenticated: true,
                user: action.payload?.user
            }
        default:
            return {...state}
    }
}

export default AuthReducer;