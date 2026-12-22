import includes from 'lodash/includes';

const basePathWithoutSlash = () => `${import.meta.env.VITE_API_URL?.replace(/^\/+/g, '')}`;

const isJson = (str) => {
    try {
        JSON.parse(str);
    } catch (e) {
        return false;
    }
    return true;
};

//Add SPABasePath without leading slash
const withPrefix = (key) => `${basePathWithoutSlash()}/${key}`;

const getLocalStorageItem = (itemKey) => {
    const item = localStorage.getItem(withPrefix(itemKey));
    return isJson(item) ? JSON.parse(item) : null;
};

const setLocalStorageItem = (itemKey, object) => {
    localStorage.setItem(withPrefix(itemKey), JSON.stringify(object));
};

const removeLocalStorageItem = (itemKey) => {
    localStorage.removeItem(withPrefix(itemKey));
};

const localStorageHelper = {
    searchObjectByKey: (obj, key) => {
        if (key in obj) {
            return obj[key];
        }
        for (const i of obj) {
            const newObj = obj[i];
            if (typeof newObj === 'object') {
                return localStorageHelper.searchObjectByKey(newObj, key);
            } else {
                return newObj;
            }
        }
    },

    setItemForUser: (key, value) => {
        const uid = localStorageHelper.getCurrentUserId();
        uid && setLocalStorageItem(`${key}_${uid}`, value);
    },

    getItemForUser: (key) => {
        const uid = localStorageHelper.getCurrentUserId();
        return getLocalStorageItem(`${key}_${uid}`);
    },

    removeItemForUser: (key) => {
        const uid = localStorageHelper.getCurrentUserId();
        return removeLocalStorageItem(`${key}_${uid}`);
    },

    getLocalStorageProperty: (storage, itemKey) => {
        return localStorageHelper.searchObjectByKey(JSON.parse(storage), itemKey);
    },

    clearLocalStorageItem: () => {
        localStorage.clear();
    },

    removeLocalStorageLogs: () => {
        const localStorageKeys = Object.keys(localStorage);
        localStorageKeys.forEach(key => {
            if (includes(key, 'loglevel')) {
                removeLocalStorageItem(key);
            }
        });
    },

    getActiveDataSources: () => {
        const authTokens = localStorageHelper.getItem('authTokens');

        return authTokens.map(authToken => {
            return authToken.dataSourceType;
        });
    },

    getCurrentUserId: () => {
        const user = localStorageHelper.getItem('user');

        return user ? user.userID : null;
    },

    userDataAvailable: () => {
        //check if the user info is in the local storage
        const userId = localStorageHelper.getCurrentUserId();
        if (!userId) {
            //no user data, clear local storage in case other data is present
            localStorageHelper.clearLocalStorageItem();
            return false;
        }

        return true;
    },

    getItem: (key) => {
        const encryptedKey = key && btoa(key);
        const res = getLocalStorageItem(encryptedKey);

        return res && JSON.parse(decodeURIComponent(atob(res)));
    },
    setItem: (key, data) => {
        const encryptedKey = key && btoa(key);
        const encryptedData = data && btoa(encodeURIComponent(JSON.stringify(data)));

        setLocalStorageItem(encryptedKey, encryptedData);
    },
    removeItem: (key) => {
        const encryptedKey = key && btoa(key);
        removeLocalStorageItem(encryptedKey);
    },

    nonEncrypted: {
        getItem: (key) => getLocalStorageItem(key),
        setItem: (key, data) => setLocalStorageItem(key, data),
        removeItem: (key) => removeLocalStorageItem(key)
    },
};

export default localStorageHelper;
