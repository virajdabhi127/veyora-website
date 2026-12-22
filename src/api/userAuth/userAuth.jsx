import endpoints, { formatEndpoint } from '../endpoints';
import { RestManager } from '../RestManager';

class UserAuth {
    userLogin({ userid, password }) {
        const endpoint = formatEndpoint(
            endpoints.authentication.loginWithToken,
            {
                userid,
                password,
            },
        );
        return RestManager.post(endpoint, { userid, password });
    }
}

export default new UserAuth();
