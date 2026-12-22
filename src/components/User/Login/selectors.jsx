import { createSelector } from 'reselect';

const getUserManager = ({ auth }) => {
    return {
        user: auth?.user,
        loading: auth?.loading,
    };
};

export const getModel = createSelector([getUserManager], (user) => {
    return {
        user,
    };
});
