import { combineReducers } from 'redux';

import LoginReducer from '../components/User/Login/LoginReducer';

const rootReducer = combineReducers({
    auth: LoginReducer,
});

export default rootReducer;
