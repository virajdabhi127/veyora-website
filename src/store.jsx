
import { applyMiddleware, legacy_createStore } from 'redux';
import createSagaMiddleware from 'redux-saga';
import { createBrowserHistory } from 'history';
import { createReduxHistoryContext } from 'redux-first-history';

import { rootSaga } from './utils/rootSaga';
import rootReducer from './utils/rootReducer';

const sagaMiddleware = createSagaMiddleware();

const { createReduxHistory, routerMiddleware, routerReducer } =
    createReduxHistoryContext({
        history: createBrowserHistory(),
    });

const store = legacy_createStore(
    rootReducer,
    applyMiddleware(sagaMiddleware, routerMiddleware),
);

sagaMiddleware.run(rootSaga);

export { createReduxHistory };
export default store;
