import { actionTypes } from './constants';

const initialAuthState = {
    loading: false,
    error: null,
    user: null,
    device: null,
    redirectTo: null,
};

const LoginReducer = (state = initialAuthState, action) => {
    switch (action.type) {
        case actionTypes.LOGIN_REQUESTED:
            return { ...state, loading: true, error: null, redirectTo: null };
        case actionTypes.LOGIN_SUCCEEDED:
            return {
                ...state,
                loading: false,
                error: null,
                user: action.user
            };
        case actionTypes.LOGIN_FAILED:
            return { ...state, loading: false, error: action.payload };
        case actionTypes.LOGIN_REDIRECT_HANDLED:
            return { ...state, redirectTo: null };
            /* need to add device */
        default:
            return state;
    }
};

export default LoginReducer;
