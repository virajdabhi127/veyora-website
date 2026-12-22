import { actionTypes } from "./constants";

export const loginRequested_action = (credentials) => ({
    type: actionTypes.LOGIN_REQUESTED,
    payload: credentials,
});

export const loginRedirectHandled_action = () => ({
    type: actionTypes.LOGIN_REDIRECT_HANDLED,
});

export const loginSucceeded_action = (user) => ({
    type: actionTypes.LOGIN_SUCCEEDED,
    user,
});