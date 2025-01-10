import axios from 'axios';

interface IPassword {
	id: number;
	site: string;
	password: string;
}

export const getPasswords = async (): Promise<IPassword[]> => {
	return axios.get('passwords/getAll', {
		headers: {
			Authorization: `Bearer ${localStorage.getItem('jwt')}`,
		},
	});
};
