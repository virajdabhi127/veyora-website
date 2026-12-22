import { call, put, takeLatest } from 'redux-saga/effects';
import { actionTypes } from './constants';
import userAuth from '../../../api/userAuth/userAuth';

function* handleLogin({ payload: credentials }) {
    try {
        const userid = credentials.userid.trim();
        const password = credentials.password.trim();

        if (!userid || !password) {
            throw new Error('Enter both user ID and password.');
        }

        const response = yield call(userAuth.userLogin, { userid, password });

        if (!response) {
            throw new Error('Unable to connect to the server.');
        }

        const data = yield call([response, response.json]);

        if (!response.ok) {
            throw new Error(data.message || 'Unable to sign in.');
        }

        if (data.user?.role === 'admin') {
            yield put({
                type: actionTypes.LOGIN_SUCCEEDED,
                payload: {
                    user: data.user,
                    device: null,
                    redirectTo: '/admin',
                },
            });
            return;
        }

        // const deviceResponse = yield call(apiFetch, '/devices')
        // if (!deviceResponse) {
        //   throw new Error('Unable to load assigned devices.')
        // }

        // const deviceData = yield call([deviceResponse, deviceResponse.json])
        // if (!deviceResponse.ok) {
        //   throw new Error(deviceData.message || 'Unable to load assigned devices.')
        // }

        // const device = deviceData.devices?.[0]
        // if (!device) {
        //   throw new Error('No device assigned.')
        // }

        // if (device.productCode !== 'EM') {
        //   throw new Error('No valid product assigned.')
        // }

        yield put({
            type: actionTypes.LOGIN_SUCCEEDED,
            user: data.user,
        });
    } catch (error) {
        yield put({
            type: actionTypes.LOGIN_FAILED,
            payload: error instanceof Error ? error.message : 'Server error',
        });
    }
}

export default function* LoginSaga() {
    yield takeLatest(actionTypes.LOGIN_REQUESTED, handleLogin);
}
