import find from 'lodash/find';

import storageHelper from './localStorageHelper';
import { history, store } from '../boot-client';
import cookieHelper from './cookieHelper';


/**
 * Autentication related helper functions
 */
const authHelper = {
    /**
     * Get auth tokens form local storage
     */
    getAuthToken: () => {
        let autTokens;
        const tokens = storageHelper.getItem('authTokens');
        if (tokens && tokens.length > 0) {
            const SSPToken = find(tokens, function (obj) { return obj.dataSourceType === 1; }); // eslint-disable-line
            autTokens = {
                SSPToken: SSPToken ? SSPToken.authenticationToken : null
            };
        }
        return autTokens;
    },

    getAccessToken: () => {
        const { 'openIDIssuer': openIdIssuer, openIDClientID } = storageHelper.nonEncrypted.getItem('environmentProperties') || {};
        const { 'access_token': accessToken } = storageHelper.nonEncrypted.getItem(`authenticated_user:${openIdIssuer}:${openIDClientID}`) || {};
        return accessToken;
    },
    
    /**
     * Update tokens in user object, stored in local storage.
     * @return New user object with updated Auth Token
     */
    getUserWithUpdatedToken: (tokens) => {
        const authTokens = storageHelper.getItem('authTokens');
        if (authTokens) {
            for (const i in tokens) {
                for (const j in authTokens) {
                    if (tokens[i].authenticationToken && tokens[i].dataSourceType === authTokens[j].dataSourceType) {
                        authTokens[j] = tokens[i];
                        break;
                    }
                }
            }
            return authTokens;
        }
        else {
            console.error('Update tokens failed!');
        }
    },

    /**
     * Get token expiration dates
     */
    getTokensData: () => {
        const authTokens = storageHelper.getItem('authTokens');
        return authTokens?.length ? authTokens : null;
    },

    //Need to perform cleanup also if local storage user is present, but userManager is not
    //Otherwise you will always get notification on the login page about being force logged out.
    forceLogoutUser: () => {
        const userManager = store.getState().portal.userManager;
        const user = storageHelper.getItem('user');
        const performCleanup = !!userManager || !!user;

        if (userManager) {
            userManager.removeUser();
        }
        if (user) {
            storageHelper.removeItemForUser('broadcastedMessage');
            storageHelper.removeItem('user');
            storageHelper.removeItem('authTokens');
            storageHelper.removeItem('loginTimestamp');
            storageHelper.removeItem('measurementUnitGroups');
            storageHelper.nonEncrypted.removeItem('environmentProperties');
        }

        return performCleanup;
    },

    redirectToLogin: (pathname) => {
        history.push('/Login?returnUrl=' + pathname + history?.location?.search);
    },

    logout: () => {
        const userManager = store.getState().portal.userManager;
        const currentRoute = history?.location?.pathname + history?.location?.search;

        cookieHelper.removeCookie('userLanguage');
        storageHelper.removeItem('user');
        storageHelper.removeItem('authTokens');
        storageHelper.removeItem('loginTimestamp');
        storageHelper.removeItem('measurementUnitGroups');
        storageHelper.setItem('returnUrl', currentRoute);

        userManager?.signoutRedirect();
    }
};

export default authHelper;
