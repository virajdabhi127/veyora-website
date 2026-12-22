import { formatText } from 'utils/formatters';

const endpoints = {
    authentication: {
        loginWithToken: { url: '/auth/login', version: null },
        refreshToken: { url: '/auth/refresh', version: null },
    },
};

/**
 * Formats endpoint objects url to include query parameter.
 * @param {{url:string, version?: string }} endpoint
 * @param {object} placeholders
 * @returns {{url:string, version?: string }}
 */
export const formatEndpoint = (endpoint, placeholders) => {
    return {
        ...endpoint,
        url: formatText(endpoint.url, placeholders)
    };
};

export default endpoints;
