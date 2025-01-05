interface IPassword {
	id: number;
	site: string;
	password: string;
}

export const getPasswords = async (): Promise<IPassword[]> => {
    // return []
	return [
		{
			id: 1,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 2,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 3,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 4,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 5,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 6,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 7,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 8,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
		{
			id: 9,
			site: 'dufhlsadghoasdbhgasdbgodsgasdgab.com',
			password: '128fesdbfsdhcvxlczvfxcvzkdfjghvxncv',
		},
	];
};
