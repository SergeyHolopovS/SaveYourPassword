import axios from 'axios';
import type { AxiosResponse } from 'axios';

export const loginFn = async ({
	username,
	password,
}: {
	username: string;
	password: string;
}): Promise<AxiosResponse<string, string>> => {
	return axios.post('auth/signin', {
		username,
		password,
	});
};
