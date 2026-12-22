import React from 'react';
import { legacy_connect as connect } from 'react-redux';
import { bindActionCreators } from 'redux';

import { getModel } from './selectors';
import LoginComponent from './LoginComponent';
import * as actions from './actions';

function LoginContainer(props) {
    return <LoginComponent {...props} />;
}

const mapStateToProps = (state) => {
    const model = getModel(state);
    return {
        model,
    };
};

const mapDispatchToProps = (dispatch) => {
    return {
        actions: bindActionCreators({ ...actions }, dispatch)
    };
};


const LoginContainerConn = connect(mapStateToProps, mapDispatchToProps)(LoginContainer);

export default LoginContainerConn;
