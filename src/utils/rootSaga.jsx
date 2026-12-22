import { all, spawn, call } from 'redux-saga/effects';

import LoginSaga from '../components/User/Login/LoginSaga';

export function* rootSaga() {
    const sagas = [
        LoginSaga,
        // Add other component-specific Sagas here if needed
    ];
    yield all(sagas.map(saga =>
        spawn(function* () {
            while (true) {
                try {
                    yield call(saga);
                    break;
                } catch (e) {
                    console.error(e);
                }
            }
        })
    ));
}
