import axios from 'axios';

export const registerFn = async ({
	username,
	password,
}: {
	username: string;
	password: string;
}) => {
	return axios.post('auth/signup', {
		username,
		password,
	});
};
